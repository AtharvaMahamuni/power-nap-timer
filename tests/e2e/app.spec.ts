import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test.describe('PowerNapTimer E2E & Accessibility', () => {
  test('home page renders above-the-fold timer, switches modes, and runs/pauses cleanly', async ({
    page,
  }) => {
    await page.goto('/');
    await expect(page.locator('h1')).toContainText('Power Nap Timer');
    await expect(page.locator('[data-clock]')).toHaveText('20:00');

    // Switch to 26m NASA preset
    await page.getByRole('button', { name: '26m NASA' }).click();
    await expect(page.locator('[data-clock]')).toHaveText('26:00');

    // Switch to Guided NSDR mode
    await page.getByRole('tab', { name: 'Guided NSDR' }).click();
    await expect(page.locator('[data-nsdr-box]')).toBeVisible();
    await expect(page.locator('[data-clock]')).toHaveText('20:00');

    // Start and pause session
    await page.locator('[data-start]').click();
    await expect(page.locator('#nap-instrument')).toHaveAttribute('data-state', 'running');
    await page.locator('[data-pause]').click();
    await expect(page.locator('#nap-instrument')).toHaveAttribute('data-state', 'paused');

    // Dim screen curtain & Esc exit
    await page.locator('[data-dim]').click();
    await expect(page.locator('#rest-curtain')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.locator('#rest-curtain')).toBeHidden();
  });

  test('sleep inertia guardrail warns for 45-minute custom nap and offers 26m switch', async ({
    page,
  }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Custom' }).click();
    await page.locator('#custom-minutes-input').fill('45');
    await page.locator('#apply-custom-btn').click();
    await expect(page.locator('[data-inertia-banner]')).toBeVisible();
    await page.locator('[data-switch-26]').click();
    await expect(page.locator('[data-inertia-banner]')).toBeHidden();
    await expect(page.locator('[data-clock]')).toHaveText('26:00');
  });

  test('mobile viewport (375x812) has zero horizontal overflow and fits CTA above the fold', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto('/20-minute-power-nap-timer/');

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    expect(overflow).toBe(false);

    const startBox = await page.locator('[data-start]').boundingBox();
    expect(startBox).not.toBeNull();
    expect(startBox!.y + startBox!.height).toBeLessThanOrEqual(812);
    expect(startBox!.height).toBeGreaterThanOrEqual(44);
  });

  test('spoke pages and calculator pass axe-core WCAG AA checks', async ({ page }) => {
    for (const route of [
      '/',
      '/26-minute-nasa-nap-timer/',
      '/nsdr/20-minute-nsdr/',
      '/nap-calculator/',
      '/guides/what-is-nsdr-non-sleep-deep-rest/',
      '/faq/',
    ]) {
      await page.goto(route);
      const results = await new AxeBuilder({
        page: page as unknown as ConstructorParameters<typeof AxeBuilder>[0]['page'],
      }).analyze();
      expect(results.violations, `Axe violations on ${route}`).toEqual([]);
    }
  });
});

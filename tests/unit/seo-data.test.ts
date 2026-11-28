import { describe, expect, it } from 'vitest';
import { TOOL_PAGES } from '../../src/data/pages';
import { GUIDES } from '../../src/data/guides';
import { NSDR_PROTOCOLS } from '../../src/data/presets';

describe('SEO & protocol registry integrity', () => {
  it('has unique slugs, titles, and at least 3 FAQs on every tool page', () => {
    const slugs = new Set<string>();
    for (const page of TOOL_PAGES) {
      expect(slugs.has(page.slug)).toBe(false);
      slugs.add(page.slug);
      expect(page.title.length).toBeGreaterThan(20);
      expect(page.metaDescription.length).toBeGreaterThan(60);
      expect(page.faqs.length).toBeGreaterThanOrEqual(3);
      expect(page.scienceParagraphs.length).toBeGreaterThanOrEqual(2);
    }
  });

  it('has valid monotonic stage ratios for every NSDR protocol', () => {
    for (const protocol of NSDR_PROTOCOLS) {
      let prev = -1;
      for (const stage of protocol.stages) {
        expect(stage.startRatio).toBeGreaterThan(prev);
        expect(stage.startRatio).toBeLessThan(1);
        prev = stage.startRatio;
      }
    }
  });

  it('has unique guide slugs, quick answers, references, and CTAs', () => {
    const slugs = new Set(GUIDES.map((g) => g.slug));
    expect(slugs.size).toBe(GUIDES.length);
    expect(GUIDES.length).toBeGreaterThanOrEqual(10);
    for (const guide of GUIDES) {
      expect(guide.sections.length).toBeGreaterThanOrEqual(2);
      expect(guide.quickAnswer.length).toBeGreaterThan(60);
      expect(guide.references.length).toBeGreaterThanOrEqual(1);
      expect(guide.faqs.length).toBeGreaterThanOrEqual(2);
    }
  });
});

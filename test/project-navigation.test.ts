import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { FeaturedWorkSection } from '../src/components/FeaturedWorkSection.tsx';
import { MoreBuildsSection } from '../src/components/MoreBuildsSection.tsx';
import { COMPACT_BUILDS, FEATURED_PROJECTS } from '../src/data/portfolioData.ts';

test('every featured project has a native, named button for its dossier', () => {
  const markup = renderToStaticMarkup(createElement(FeaturedWorkSection, {
    onSelectProject: () => {},
  }));
  for (const { title } of FEATURED_PROJECTS) {
    const label = `View specs for ${title}`.replaceAll('&', '&amp;');
    assert.ok(
      markup.includes(`aria-label="${label}"`),
      `Missing keyboard-accessible dossier button: ${title}`,
    );
  }
  assert.equal(
    Array.from(markup.matchAll(/<button[^>]*aria-label="View specs for /g)).length,
    FEATURED_PROJECTS.length,
  );
});

test('compact dossier buttons and repository links are independent native controls', () => {
  const markup = renderToStaticMarkup(createElement(MoreBuildsSection, {
    onSelectBuild: () => {},
  }));
  assert.doesNotMatch(markup, /role="button"/);
  assert.equal(
    Array.from(markup.matchAll(/<button[^>]*aria-label="View specs for /g)).length,
    COMPACT_BUILDS.length,
  );
  assert.doesNotMatch(markup, /<button[^>]*>(?:(?!<\/button>)[\s\S])*<a\b/);
  for (const { href } of COMPACT_BUILDS) {
    if (href) assert.ok(markup.includes(`href="${href}"`));
  }
});

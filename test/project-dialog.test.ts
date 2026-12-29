import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { ProjectModal } from '../src/components/ProjectModal.tsx';
import { COMPACT_BUILDS, FEATURED_PROJECTS } from '../src/data/portfolioData.ts';

test('project dossiers render a named native modal dialog with a close button', () => {
  const markup = renderToStaticMarkup(createElement(ProjectModal, {
    item: { kind: 'project', data: FEATURED_PROJECTS[0] },
    onClose: () => {},
  }));
  assert.match(markup, /^<dialog\b[^>]*aria-labelledby="project-modal-title"/);
  assert.match(markup, /<h3 id="project-modal-title"[^>]*>/);
  assert.match(markup, /<button[^>]*aria-label="Close technical dossier"/);
  assert.match(markup, /<\/dialog>$/);
});

test('compact build dossiers also use the native dialog', () => {
  const markup = renderToStaticMarkup(createElement(ProjectModal, {
    item: { kind: 'build', data: COMPACT_BUILDS[0] },
    onClose: () => {},
  }));
  assert.match(markup, /^<dialog\b/);
  assert.match(markup, /<\/dialog>$/);
});

test('closed dossiers do not render an interactive dialog', () => {
  assert.equal(renderToStaticMarkup(createElement(ProjectModal, {
    item: null, onClose: () => {},
  })), '');
});

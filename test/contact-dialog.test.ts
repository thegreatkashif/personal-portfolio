import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { ContactSection } from '../src/components/ContactSection.tsx';

const props = { onOpenModal() {}, onCloseModal() {} };

test('contact form uses a named native dialog rather than a focusable background overlay', () => {
  const markup = renderToStaticMarkup(createElement(ContactSection, { ...props, modalOpen: true }));
  assert.match(markup, /<dialog\b[^>]*aria-labelledby="contact-terminal-title"/);
  assert.match(markup, /<button[^>]*aria-label="Close contact terminal"/);
  assert.match(markup, /<\/dialog>/);
  assert.match(markup, /overflow-y-auto/);
});

test('closed contact form has no interactive modal fields', () => {
  const markup = renderToStaticMarkup(createElement(ContactSection, { ...props, modalOpen: false }));
  assert.doesNotMatch(markup, /<dialog\b|id="contact-name"/);
});

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { OpenSource } from '../src/components/OpenSource.tsx';

test('open source section distinguishes merged upstream contributions from personal projects', () => {
  const markup = renderToStaticMarkup(createElement(OpenSource));
  assert.match(markup, /Merged upstream contributions/);
  assert.match(markup, /Personal open-source projects/);
  const links = [
    'https://github.com/python/typeshed/pull/17303',
    'https://github.com/repowise-dev/repowise/pull/7561',
    'https://github.com/repowise-dev/repowise/pull/7516',
    'https://github.com/avneetbansal-aws/kwait/pull/53',
  ];
  for (const href of links) {
    assert.equal(markup.split(href).length - 1, 1, `Expected exactly one link to ${href}`);
  }
  assert.equal((markup.match(/>Merged<\/span>/g) ?? []).length, links.length);
});

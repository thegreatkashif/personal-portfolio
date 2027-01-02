import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { HeroSection } from '../src/components/HeroSection.tsx';
import { startRoleTypewriter } from '../src/components/roleTypewriter.ts';
import { TYPEWRITER_ROLES } from '../src/data/portfolioData.ts';

function setup(reduced: boolean) {
  const preference = Object.assign(new EventTarget(), { matches: reduced });
  let id = 0;
  let displayed = '';
  const tasks = new Map<number, () => void>();
  const view = {
    matchMedia: () => preference,
    setTimeout(callback: () => void) {
      tasks.set(++id, callback);
      return id;
    },
    clearTimeout(handle: number) { tasks.delete(handle); },
  };
  const cleanup = startRoleTypewriter((value) => { displayed = value; }, view as unknown as Window);
  const advance = () => {
    const task = tasks.entries().next().value;
    assert.ok(task, 'expected an animation timeout');
    tasks.delete(task[0]);
    task[1]();
  };
  const changeMotion = (matches: boolean) => {
    preference.matches = matches;
    preference.dispatchEvent(new Event('change'));
  };
  return { displayed: () => displayed, tasks, advance, changeMotion, cleanup };
}

test('reduced motion starts with complete role and no pending timer', () => {
  const h = setup(true);
  assert.equal(h.displayed(), TYPEWRITER_ROLES[0]);
  assert.equal(h.tasks.size, 0);
  h.changeMotion(false);
  assert.equal(h.tasks.size, 1);
  h.cleanup();
});

test('preference changes immediately restore a whole role and clean up timers', () => {
  const h = setup(false);
  h.advance(); // initial dwell
  h.advance(); // delete first character
  assert.equal(h.displayed(), TYPEWRITER_ROLES[0].slice(0, -1));
  h.changeMotion(true);
  assert.equal(h.displayed(), TYPEWRITER_ROLES[0]);
  assert.equal(h.tasks.size, 0);
  h.changeMotion(false);
  assert.equal(h.tasks.size, 1);
  h.changeMotion(false);
  assert.equal(h.tasks.size, 1);
  h.cleanup();
  h.changeMotion(false);
  assert.equal(h.tasks.size, 0);
});

test('hero offers complete persistent role descriptions to assistive technology', () => {
  const markup = renderToStaticMarkup(createElement(HeroSection, { onOpenContactModal() {} }));
  const escapeHtml = (value: string) => value.replaceAll('&', '&amp;');
  assert.ok(markup.includes(`class="sr-only">${escapeHtml(TYPEWRITER_ROLES.join(' · '))}</span>`));
  assert.match(markup, /<span[^>]+aria-hidden="true">Python Developer<\/span>/);
});

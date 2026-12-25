import assert from 'node:assert/strict';
import { test } from 'node:test';
import { COMPACT_BUILDS, FEATURED_PROJECTS } from '../src/data/portfolioData.ts';

test('repository links identify the public project rather than GitHub home', () => {
  const expected = {
    'textclinic': 'textclinic',
    'eye-osint': 'eye-osint',
    'wajeeha-ai': 'wajeeha-ai',
    'pulse': 'Pulse',
    'deauthguard': 'deauthguard',
    'stegocrypt': 'stegocrypt',
    'netprobe': 'Netprobe',
  };
  const links = [
    ...FEATURED_PROJECTS.map(project => [project.id, project.linkHref] as const),
    ...COMPACT_BUILDS.map(build => [build.id, build.href] as const),
  ].filter(([, href]) => href !== undefined);
  assert.deepEqual(
    Object.fromEntries(links),
    Object.fromEntries(
      Object.entries(expected).map(([id, repo]) => [id, `https://github.com/thegreatkashif/${repo}`]),
    ),
  );
});

test('unpublished project dossiers do not advertise a public source link', () => {
  for (const id of ['aegisnet', 'jioairfiber-openwrt', 'jio-stb-armbian']) {
    const project = FEATURED_PROJECTS.find(project => project.id === id);
    assert.ok(project);
    assert.equal(project.linkHref, undefined);
  }
  const tracker = COMPACT_BUILDS.find(build => build.id === 'gps-tracker');
  assert.ok(tracker);
  assert.equal(tracker.href, undefined);
});

test('TextClinic is featured with its package release and public demo', () => {
  const textclinic = FEATURED_PROJECTS[0];
  assert.equal(textclinic.id, 'textclinic');
  assert.equal(textclinic.demoHref, 'https://thegreatkashif.github.io/textclinic/');
  assert.match(textclinic.badge, /v0\.2\.0/);
  assert.ok(textclinic.details.specs.some(spec => spec.value === 'pip install textclinic'));
});

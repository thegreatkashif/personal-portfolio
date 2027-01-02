import assert from 'node:assert/strict';
import { test } from 'node:test';
import { startTopologyCanvas } from '../src/components/TopologyCanvas.tsx';

function setup(reduced: boolean) {
  const preference = Object.assign(new EventTarget(), { matches: reduced });
  const parent = { clientWidth: 200, clientHeight: 200 };
  let fills = 0;
  const context = {
    clearRect() { fills = 0; },
    setTransform() {},
    beginPath() {},
    moveTo() {},
    lineTo() {},
    stroke() {},
    arc() {},
    fill() { fills++; },
  };
  let width = 0;
  let height = 0;
  const canvas = Object.assign(new EventTarget(), { parentElement: parent, getContext: () => context });
  Object.defineProperties(canvas, {
    width: { get: () => width, set: (value: number) => { width = value; fills = 0; } },
    height: { get: () => height, set: (value: number) => { height = value; fills = 0; } },
  });
  let nextId = 0;
  const pending = new Map<number, FrameRequestCallback>();
  const view = Object.assign(new EventTarget(), {
    devicePixelRatio: 2,
    matchMedia: () => preference,
    requestAnimationFrame(callback: FrameRequestCallback) {
      const id = nextId++;
      pending.set(id, callback);
      return id;
    },
    cancelAnimationFrame(id: number) { pending.delete(id); },
  });
  const cleanup = startTopologyCanvas(canvas as unknown as HTMLCanvasElement, view as unknown as Window)!;
  const resize = (size: number) => {
    parent.clientWidth = parent.clientHeight = size;
    view.dispatchEvent(new Event('resize'));
  };
  const changeMotion = (matches: boolean) => {
    preference.matches = matches;
    preference.dispatchEvent(new Event('change'));
  };
  return { fills: () => fills, dimensions: () => [width, height], pending, resize, changeMotion, cleanup };
}

test('reduced-motion topology is repainted after resize without requesting animation', () => {
  const h = setup(true);
  assert.equal(h.fills(), 28);
  assert.equal(h.pending.size, 0);
  h.resize(300);
  assert.deepEqual(h.dimensions(), [600, 600]);
  assert.equal(h.fills(), 28);
  assert.equal(h.pending.size, 0);
  h.cleanup();
});

test('changing motion preference cancels or restarts a single frame loop; cleanup detaches listeners', () => {
  const h = setup(false);
  assert.equal(h.pending.size, 1);
  h.resize(300);
  assert.equal(h.pending.size, 1);
  h.changeMotion(true);
  assert.equal(h.pending.size, 0);
  assert.equal(h.fills(), 28);
  h.changeMotion(false);
  assert.equal(h.pending.size, 1);
  h.cleanup();
  assert.equal(h.pending.size, 0);
  h.changeMotion(false);
  h.resize(350);
  assert.deepEqual(h.dimensions(), [600, 600]);
  assert.equal(h.pending.size, 0);
});

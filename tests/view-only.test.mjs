import test from 'node:test';
import assert from 'node:assert/strict';
import { parseViewOnlyParam } from '../web/api.js';
import { installInput } from '../web/input.js';
import { setLocale, t } from '../web/i18n.js';

function createMockTarget() {
  const listeners = new Map();
  return {
    classList: {
      add() {},
      remove() {},
      toggle() {},
      contains() { return false; },
    },
    style: {},
    value: '',
    hidden: false,
    clientHeight: 800,
    append() {},
    contains(node) { return node === this; },
    focus() {},
    blur() {},
    setAttribute() {},
    setSelectionRange() {},
    addEventListener(type, fn) {
      if (!listeners.has(type)) listeners.set(type, []);
      listeners.get(type).push(fn);
    },
    removeEventListener(type, fn) {
      const list = listeners.get(type);
      if (!list) return;
      const idx = list.indexOf(fn);
      if (idx >= 0) list.splice(idx, 1);
    },
    dispatch(type, event = {}) {
      const ev = {
        type,
        target: this,
        defaultPrevented: false,
        cancelable: true,
        preventDefault() { this.defaultPrevented = true; },
        getModifierState() { return false; },
        ...event,
      };
      for (const fn of listeners.get(type) || []) fn(ev);
      return ev;
    },
  };
}

function withMockEnv({ touchViewer = false, isZoomed = false } = {}, run) {
  const prevWindow = globalThis.window;
  const prevDocument = globalThis.document;
  const prevRAF = globalThis.requestAnimationFrame;
  const prevCAF = globalThis.cancelAnimationFrame;

  const mockWindow = createMockTarget();
  const mockDocument = createMockTarget();
  const stage = createMockTarget();
  const softKeyboard = createMockTarget();
  const touchCursor = createMockTarget();
  mockDocument.hidden = false;
  mockDocument.activeElement = stage;
  mockDocument.documentElement = {};
  mockDocument.body = {};
  mockDocument.getElementById = () => null;
  mockDocument.createElement = () => createMockTarget();

  globalThis.window = mockWindow;
  globalThis.document = mockDocument;
  globalThis.requestAnimationFrame = () => 1;
  globalThis.cancelAnimationFrame = () => {};

  const zoomCalls = [];
  const zoom = {
    frame: { left: 0, top: 0, width: 1000, height: 600 },
    viewport: { left: 0, top: 0, width: 1000, height: 600, right: 1000, bottom: 600 },
    scale: isZoomed ? 2 : 1,
    isZoomed,
    keyboardInset: 0,
    zoomAt(...args) { zoomCalls.push(['zoomAt', ...args]); },
    panBy(...args) { zoomCalls.push(['panBy', ...args]); },
    settle(...args) { zoomCalls.push(['settle', ...args]); },
    stopSettle() {},
    isOutOfBounds() { return false; },
  };

  try {
    return run({ mockWindow, mockDocument, stage, softKeyboard, touchCursor, zoom, zoomCalls, touchViewer });
  } finally {
    globalThis.window = prevWindow;
    globalThis.document = prevDocument;
    globalThis.requestAnimationFrame = prevRAF;
    globalThis.cancelAnimationFrame = prevCAF;
  }
}

test('parseViewOnlyParam handles truthy, falsy, missing, and mixed query strings', () => {
  for (const s of ['', '?', '?foo=bar', '?viewOnly=0', '?viewOnly=false', '?viewOnly=NO', '?viewOnly=%20off%20']) {
    assert.equal(parseViewOnlyParam(s), false, `expected false for ${s}`);
  }
  for (const s of ['?viewOnly', '?viewOnly=', '?viewOnly=1', '?viewOnly=true', '?VIEWONLY=yes', '?a=1&viewOnly=1']) {
    assert.equal(parseViewOnlyParam(s), true, `expected true for ${s}`);
  }
});

test('installInput blocks all remote inputs in view-only mode and restores on exit', () => {
  withMockEnv({ touchViewer: false }, ({ mockWindow, mockDocument, stage, softKeyboard, touchCursor, zoom }) => {
    let viewOnly = false;
    const sent = [];
    const send = (ev) => { sent.push(ev); return true; };
    send.cancelPending = () => {};

    const input = installInput({
      stage,
      zoom,
      touchViewer: false,
      touchCursor,
      softKeyboard,
      send,
      cancelPending: () => {},
      mode: () => 'mouse',
      getHost: () => ({ platform: 'windows' }),
      getSwapCtrlCmd: () => false,
      onBeforePaste: () => true,
      onRemoteClipboardAction: () => {},
      isViewOnly: () => viewOnly,
    });

    // 正常态按住键鼠，切入仅查看前调用 releaseAll() 应能正常发 up 释放。
    stage.dispatch('mousedown', { button: 0, clientX: 100, clientY: 100, detail: 1 });
    stage.dispatch('keydown', { key: 'a', code: 'KeyA' });
    assert.ok(sent.some((e) => e.type === 'pointer' && e.action === 'down'));
    assert.ok(sent.some((e) => e.type === 'key' && e.action === 'down' && e.code === 'KeyA'));

    input.releaseAll();
    const afterReleaseCount = sent.length;
    assert.ok(sent.some((e) => e.type === 'pointer' && e.action === 'up'));
    assert.ok(sent.some((e) => e.type === 'key' && e.action === 'up' && e.code === 'KeyA'));

    // 切入仅查看态后，所有输入与快捷方法均阻断，且不阻止本地滚轮与键盘默认行为。
    viewOnly = true;
    stage.dispatch('mousedown', { button: 0, clientX: 200, clientY: 200, detail: 1 });
    mockWindow.dispatch('mousemove', { clientX: 250, clientY: 250, buttons: 1 });
    mockWindow.dispatch('mouseup', { button: 0, clientX: 250, clientY: 250, detail: 1 });
    const wheelEv = stage.dispatch('wheel', { clientX: 200, clientY: 200, deltaX: 0, deltaY: 120, deltaMode: 0, ctrlKey: false });
    const keyEv = stage.dispatch('keydown', { key: 'b', code: 'KeyB' });
    mockDocument.activeElement = mockDocument.body;
    mockWindow.dispatch('keydown', { key: 'c', code: 'KeyC' });
    stage.dispatch('gesturestart', { clientX: 200, clientY: 200 });
    mockWindow.dispatch('paste', { clipboardData: { types: [] } });

    assert.equal(wheelEv.defaultPrevented, false);
    assert.equal(keyEv.defaultPrevented, false);
    assert.equal(input.sendSas(), false);
    input.keyTap('Enter');
    input.keyCombo('ControlLeft', 'KeyC');
    input.toggleModifier('ShiftLeft');
    input.mouseButtonDown(0);
    input.mouseButtonUp(0);
    input.dragMouse(10, 10);
    input.scroll(0, 50);
    assert.equal(sent.length, afterReleaseCount);

    // 退出仅查看态后恢复远程输入。
    viewOnly = false;
    stage.dispatch('keydown', { key: 'd', code: 'KeyD' });
    assert.ok(sent.slice(afterReleaseCount).some((e) => e.type === 'key' && e.action === 'down' && e.code === 'KeyD'));
  });
});

test('touch view-only mode allows local pinch-zoom and pan without emitting remote events', () => {
  withMockEnv({ touchViewer: true, isZoomed: true }, ({ stage, softKeyboard, touchCursor, zoom, zoomCalls }) => {
    const sent = [];
    const send = (ev) => { sent.push(ev); return true; };
    send.cancelPending = () => {};

    installInput({
      stage,
      zoom,
      touchViewer: true,
      touchCursor,
      softKeyboard,
      send,
      cancelPending: () => {},
      mode: () => 'direct',
      getHost: () => ({ platform: 'macos' }),
      getSwapCtrlCmd: () => false,
      onBeforePaste: () => true,
      onRemoteClipboardAction: () => {},
      isViewOnly: () => true,
    });

    // 双指捏合缩放
    stage.dispatch('touchstart', { targetTouches: [{ clientX: 100, clientY: 200 }, { clientX: 200, clientY: 200 }] });
    stage.dispatch('touchmove', { targetTouches: [{ clientX: 80, clientY: 200 }, { clientX: 260, clientY: 200 }] });
    stage.dispatch('touchend', { targetTouches: [] });

    // 单指平移
    stage.dispatch('touchstart', { targetTouches: [{ clientX: 150, clientY: 150 }] });
    stage.dispatch('touchmove', { targetTouches: [{ clientX: 190, clientY: 170 }] });
    stage.dispatch('touchend', { targetTouches: [] });

    // 单指轻触
    stage.dispatch('touchstart', { targetTouches: [{ clientX: 200, clientY: 200 }] });
    stage.dispatch('touchend', { targetTouches: [] });

    assert.equal(sent.length, 0);
    assert.ok(zoomCalls.some((c) => c[0] === 'zoomAt'));
    assert.ok(zoomCalls.some((c) => c[0] === 'panBy'));
    assert.ok(zoomCalls.some((c) => c[0] === 'settle'));
  });
});

test('i18n falls back to bundled Chinese view-only strings without CDN packs', async () => {
  const prevFetch = globalThis.fetch;
  globalThis.fetch = async () => { throw new Error('offline'); };
  try {
    await setLocale('zh-Hans');
    assert.equal(t('toolbar.viewOnly'), '仅查看');
    assert.equal(t('viewOnly.displayNotice'), '仅查看模式下不可修改分辨率或虚拟显示器。');
    await setLocale('en');
    assert.equal(t('toolbar.viewOnly'), 'View only');
  } finally {
    globalThis.fetch = prevFetch;
  }
});

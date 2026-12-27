import {createTimelineAxis,clamp,onsetTicks,physicalKeyNotes,eventLanes,createIntervalIndex,own} from './score.js';

/**
 * Native vertical range controller. Values are elapsed milliseconds at the
 * current playback speed; conversion to musical ticks belongs to the player.
 *
 * Pointer geometry stays native, including when the host rotates the range.
 * Vertical arrow keys advance/rewind its effective clock; Home/End reach exact
 * bounds. Other keys retain native defaults. Pointer Events cover mouse, pen,
 * and touch; input/change also cover accessibility actions.
 */
function createSeekControl({
  input, currentLabel, totalLabel, getState, timeToTick, seek, pause, play,
  onCommit, orientation='vertical', window: ownerWindow = globalThis.window,
  document: ownerDocument = globalThis.document,
} = {}) {
  const maxSeconds = Number.MAX_SAFE_INTEGER / 1000;
  const seekKeys = new Set(['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'PageUp', 'PageDown', 'Home', 'End']);
  const listeners = [];
  const nativeStep = input?.step || '1';
  let active = null, pendingPlay = null, disposed = false, blocked = false, interactionSerial = 0;
  let displayedMilliseconds = 0;
  const clamp = (value, maximum) => Math.max(0, Math.min(maximum, value));
  const finite = value => typeof value === 'number' && Number.isFinite(value);
  const hidden = () => ownerDocument?.hidden === true || ownerDocument?.visibilityState === 'hidden';
  const state = () => {
    let value;
    try { value = getState?.() || {}; } catch { value = {}; }
    const usable = finite(value.totalTicks) && value.totalTicks > 0 &&
      finite(value.totalSeconds) && value.totalSeconds > 0 && value.totalSeconds <= maxSeconds;
    const totalTicks = usable ? value.totalTicks : 0;
    const totalSeconds = usable ? value.totalSeconds : 0;
    return {
      status: value.status, scoreIdentity: value.scoreIdentity,
      totalTicks, totalSeconds,
      tick: finite(value.tick) ? clamp(value.tick, totalTicks) : 0,
      elapsedSeconds: finite(value.elapsedSeconds) ? clamp(value.elapsedSeconds, totalSeconds) : 0,
      available: usable && !!input && [getState, timeToTick, seek, pause, play].every(fn => typeof fn === 'function'),
    };
  };
  // Arithmetic avoids Date wrapping after an hour/day and bitwise overflow.
  const clock = seconds => {
    const whole = Math.floor(Math.max(0, seconds));
    return `${String(Math.floor(whole / 60)).padStart(2, '0')}:${String(whole % 60).padStart(2, '0')}`;
  };
  const property=(node,key,value)=>{if(node[key]!==value)node[key]=value;};
  const attribute=(key,value)=>{if(input?.getAttribute?.(key)!==value)input?.setAttribute?.(key,value);};
  const render = snapshot => {
    const current = clock(snapshot.elapsedSeconds), total = clock(snapshot.totalSeconds);
    if (currentLabel) property(currentLabel,'textContent',current);
    if (totalLabel) property(totalLabel,'textContent',total);
    if (!input) return;
    property(input,'min','0');
    property(input,'max',String(snapshot.totalSeconds * 1000));
    // Keep the host's native step, except when an entire very short score is
    // smaller than one step. It still needs a usable pointer travel range.
    const step = Number(nativeStep);
    property(input,'step',snapshot.totalSeconds > 0 && snapshot.totalSeconds * 1000 < step ? 'any' : nativeStep);
    displayedMilliseconds = snapshot.elapsedSeconds * 1000;
    property(input,'value',String(displayedMilliseconds));
    // Real range elements may snap assignments to their native step. Compare
    // against that rendered value when deduplicating a later change event.
    if (Number.isFinite(Number(input.value))) displayedMilliseconds = Number(input.value);
    property(input,'disabled',!snapshot.available);
    attribute('aria-orientation', orientation);
    if(orientation==='horizontal') {
      const progress = snapshot.totalSeconds ? Math.round(displayedMilliseconds / (snapshot.totalSeconds * 10) * 1000) / 1000 : 0;
      input.style?.setProperty('--elapsed',progress+'%');
    }
    attribute('aria-valuetext', `${current} / ${total}`);
    attribute('aria-valuemin', '0');
    attribute('aria-valuemax', String(snapshot.totalSeconds * 1000));
    attribute('aria-valuenow', String(displayedMilliseconds));
  };
  const matches = (session, snapshot) => snapshot.available &&
    Object.is(session.scoreIdentity, snapshot.scoreIdentity) &&
    session.totalTicks === snapshot.totalTicks && session.totalSeconds === snapshot.totalSeconds;
  const releaseCapture = session => {
    if (session?.kind !== 'pointer') return;
    try {
      if (!input.hasPointerCapture || input.hasPointerCapture(session.pointerId)) input.releasePointerCapture?.(session.pointerId);
    } catch { /* The browser can already have released native capture. */ }
  };
  const cancel = () => {
    if (disposed) return;
    interactionSerial++;
    const previous = active, needsPause = !!active || !!pendingPlay;
    active = null;
    pendingPlay = null;
    // Ignore a cancelled gesture's trailing native input/change events until a
    // fresh pointer, keyboard press, or focus explicitly starts a new action.
    blocked = true;
    if (needsPause) { try { pause(); } catch {} }
    releaseCapture(previous);
    render(state());
  };
  const update = () => {
    if (disposed) return;
    const snapshot = state();
    if ((active && !matches(active, snapshot)) || (pendingPlay && !matches(pendingPlay, snapshot))) {
      cancel();
      return;
    }
    render(snapshot);
  };
  const begin = (kind, detail = {}) => {
    if (disposed || hidden() || active) return null;
    const snapshot = state();
    if (!snapshot.available || input.disabled) return null;
    const session = {
      kind, ...detail, serial: ++interactionSerial, scoreIdentity: snapshot.scoreIdentity,
      totalTicks: snapshot.totalTicks, totalSeconds: snapshot.totalSeconds,
      wasPlaying: snapshot.status === 'playing', changed: false,
      lastTick: snapshot.tick, keys: new Set(),
    };
    active = session;
    pendingPlay = null;
    blocked = false;
    // Also cancels a player's pending "starting" attempt. Only fully playing
    // sessions are eligible for automatic resume.
    try { pause(); } catch { cancel(); return null; }
    if (active !== session) return null;
    if (!matches(session, state())) { cancel(); return null; }
    update();
    return session;
  };
  const apply = (session, milliseconds) => {
    if (active !== session || !finite(milliseconds)) return;
    const snapshot = state();
    if (!matches(session, snapshot) || hidden()) { cancel(); return; }
    let seconds = clamp(milliseconds / 1000, snapshot.totalSeconds);
    const step = Number(input.step), maximum = snapshot.totalSeconds * 1000;
    if (Number.isFinite(step) && step > 0) {
      // A native range's bottom stop may be the last aligned step just below
      // a fractional-millisecond maximum. Snap only that final stop, never
      // more than 1 ms; an exact maximum's preceding step stays untouched.
      const lastStep = Math.floor(maximum / step) * step;
      const epsilon = Math.min(1e-7, Number.EPSILON * Math.max(1, maximum) * 4);
      const remaining = maximum - milliseconds;
      if (milliseconds + epsilon >= lastStep && remaining > 0 && remaining <= Math.min(1, step) + epsilon) seconds = snapshot.totalSeconds;
    }
    let tick;
    try { tick = timeToTick(seconds); } catch { cancel(); return; }
    if (!finite(tick)) { cancel(); return; }
    tick = seconds === 0 ? 0 : seconds === snapshot.totalSeconds ? snapshot.totalTicks : clamp(tick, snapshot.totalTicks);
    if (tick === snapshot.tick) { update(); return; }
    session.changed = true;
    session.lastTick = tick;
    try { seek(tick); } catch { cancel(); return; }
    // seek/pause may synchronously notify the host, replace the score, or cancel.
    if (active !== session) return;
    if (!matches(session, state())) { cancel(); return; }
    update();
  };
  const finish = session => {
    if (!session || active !== session) return;
    const snapshot = state();
    if (!matches(session, snapshot) || hidden()) { cancel(); return; }
    active = null;
    releaseCapture(session);
    // Releasing capture may synchronously run a host listener which cancels,
    // disposes, replaces the score or begins another interaction. It cannot
    // grant this old completion a new playback intent or commit.
    if (disposed || interactionSerial !== session.serial) return;
    if (!matches(session, state()) || hidden()) { cancel(); return; }
    let resumed = false;
    if (session.wasPlaying) {
      const token = { ...session };
      pendingPlay = token;
      try {
        // Call synchronously inside pointerup/keyup/change, preserving the
        // browser's user activation. The engine owns async playback generations.
        const result = play();
        resumed = pendingPlay === token;
        Promise.resolve(result).then(
          () => { if (pendingPlay === token) pendingPlay = null; },
          () => { if (pendingPlay === token) pendingPlay = null; },
        );
      } catch { pendingPlay = null; }
    }
    update();
    if (!disposed && interactionSerial === session.serial && session.changed && matches(session, state())) {
      const committed = state();
      // resumed means requested synchronously, not confirmation that audio ran.
      try { onCommit?.({ tick: committed.tick, seconds: committed.elapsedSeconds, resumed }); } catch {}
    }
  };
  const listen = (target, type, listener) => {
    if (!target?.addEventListener) return;
    target.addEventListener(type, listener);
    listeners.push(() => target.removeEventListener?.(type, listener));
  };
  const onValue = () => {
    if (disposed) return;
    // Capture before pause() notifications can render the previous position.
    const milliseconds = String(input.value).trim() ? Number(input.value) : NaN;
    if (!finite(milliseconds)) { if (active) cancel(); else update(); return; }
    if (milliseconds === displayedMilliseconds) { update(); return; }
    if (active) { apply(active, milliseconds); return; }
    if (blocked) { update(); return; }
    // Standalone input/change from an assistive action is a single transaction.
    // Its trailing change sees the rendered value and cannot resume twice.
    const session = begin('assistive');
    if (session) { apply(session, milliseconds); finish(session); }
  };
  const pointerId = event => event.pointerId ?? 'mouse';
  const samePointer = event => active?.kind === 'pointer' && active.pointerId === pointerId(event);
  listen(input, 'pointerdown', event => {
    if (event.isPrimary === false || (event.button !== undefined && event.button !== 0) || active?.kind === 'pointer') return;
    if (active) cancel();
    const session = begin('pointer', { pointerId: pointerId(event) });
    if (session) { try { input.setPointerCapture?.(session.pointerId); } catch {} }
  });
  const pointerUp = event => { if (samePointer(event)) finish(active); };
  const pointerCancel = event => { if (samePointer(event)) cancel(); };
  listen(input, 'pointerup', pointerUp);
  listen(ownerWindow, 'pointerup', pointerUp);
  listen(input, 'pointercancel', pointerCancel);
  listen(ownerWindow, 'pointercancel', pointerCancel);
  listen(input, 'lostpointercapture', pointerCancel);
  listen(input, 'keydown', event => {
    if (!seekKeys.has(event.key) || event.altKey || event.ctrlKey || event.metaKey || event.isComposing || active?.kind === 'pointer') return;
    if (blocked && event.repeat) return;
    const session = active || begin('keyboard');
    session?.keys.add(event.key);
    if (session && orientation==='horizontal' && event.key.startsWith('Arrow')) {
      event.preventDefault?.();
      const direction = event.key==='ArrowRight' || event.key==='ArrowUp' ? 1 : -1;
      apply(session,(state().elapsedSeconds + direction*(event.shiftKey?5:1))*1000);
    } else if (session && (event.key === 'ArrowUp' || event.key === 'ArrowDown')) {
      // A CSS-rotated horizontal range otherwise gives vertical arrow keys the
      // opposite meaning. Use musical time, independent of pixel geometry.
      event.preventDefault?.();
      const delta = Math.max(1, session.totalSeconds / 100);
      const seconds = state().elapsedSeconds + (event.key === 'ArrowDown' ? delta : -delta);
      apply(session, seconds * 1000);
    } else if (session && (event.key === 'Home' || event.key === 'End')) {
      // End must reach a fractional-millisecond maximum even when the native
      // step grid stops just before it. These keys do not synthesize input.
      event.preventDefault?.();
      apply(session, event.key === 'Home' ? 0 : session.totalSeconds * 1000);
    }
  });
  const keyUp = event => {
    if (active?.kind !== 'keyboard' || !active.keys.has(event.key)) return;
    const session = active;
    session.keys.delete(event.key);
    if (!session.keys.size) finish(session);
  };
  listen(input, 'keyup', keyUp);
  listen(ownerWindow, 'keyup', keyUp);
  listen(input, 'input', onValue);
  listen(input, 'change', onValue);
  listen(input, 'focus', () => { if (!active) blocked = false; });
  listen(input, 'blur', cancel);
  listen(ownerWindow, 'blur', cancel);
  listen(ownerWindow, 'pagehide', cancel);
  listen(ownerDocument, 'visibilitychange', () => { if (hidden()) cancel(); });
  update();
  return {
    update, cancel,
    dispose() {
      if (disposed) return;
      cancel();
      disposed = true;
      for (const remove of listeners) remove();
    },
  };
}

/**
 * Independently draggable native button. No score data or storage is touched.
 *
 * The host supplies an absolutely/fixed positioned native <button type="button">
 * in an untransformed overlay and safe-area-aware getBounds() in the SAME CSS
 * left/top coordinate system. Remove right/bottom/translate centering rules and
 * any separate activation handler. The button must fit inside those bounds.
 * onTap(event, position) runs from native click, never from pointerup. Therefore
 * native Enter/Space and assistive/programmatic click remain native activations.
 *
 * Alt+Arrow moves 10 CSS px; Shift+Alt+Arrow moves 1 px. Other keys are untouched.
 * onMove(position, {source, event}) reports changed geometry; onCommit has the
 * same signature and fires once after a completed drag or a keyboard movement.
 * source is 'pointer', 'keyboard', 'programmatic', or 'refresh'. Cancellation
 * keeps the last clamped position without committing or activating. The host
 * should store placement separately from imported/source score content.
 *
 * Call refresh() after host-only bounds changes. Window, visual viewport, and
 * available ResizeObserver changes also refresh automatically. dispose() removes
 * listeners/observers and restores owned interaction styles/shortcut metadata;
 * it deliberately preserves the last left/top placement.
 */
function createDraggableControl({
  element, getBounds, onTap, onMove, onCommit, initialPosition, threshold = 8,
  window: ownerWindow = element?.ownerDocument?.defaultView ?? globalThis.window,
  document: ownerDocument = element?.ownerDocument ?? globalThis.document,
} = {}) {
  if (!element?.addEventListener || !element.style) throw new TypeError('A button element is required.');
  if (typeof getBounds !== 'function') throw new TypeError('getBounds must be a function.');
  if (typeof onTap !== 'function') throw new TypeError('onTap must be a function.');
  if (!Number.isFinite(threshold) || threshold < 0) throw new RangeError('threshold must be a non-negative finite number.');

  const listeners = [], sequences = new Map(), activationKeys = new Set();
  const finite = value => typeof value === 'number' && Number.isFinite(value);
  const arrows = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
  const originalTouchAction = element.style.touchAction;
  const originalUserSelect = element.style.userSelect;
  const originalShortcuts = element.getAttribute?.('aria-keyshortcuts') ?? null;
  const shortcuts = `${originalShortcuts ? originalShortcuts + ' ' : ''}Alt+ArrowLeft Alt+ArrowRight Alt+ArrowUp Alt+ArrowDown`;
  let position, lastBounds, active = null, lastSequence = null, disposed = false, interactionSerial = 0;
  let pageInactive = false, windowInactive = false, keyboardBlocked = false, keyboardPending = false, ambiguousLegacyClick = false;
  let observer = null;

  const snapshot = () => ({ left: position.left, top: position.top });
  const hidden = () => ownerDocument?.hidden === true || ownerDocument?.visibilityState === 'hidden';
  const unavailable = () => disposed || hidden() || pageInactive || windowInactive || element.disabled === true ||
    element.getAttribute?.('aria-disabled') === 'true' || !!element.closest?.('[inert]');
  const bounds = () => {
    let value;
    try { value = getBounds(); } catch { value = null; }
    if (value && ['left', 'top', 'right', 'bottom'].every(key => finite(value[key])) &&
        value.right >= value.left && value.bottom >= value.top) {
      lastBounds = { left: value.left, top: value.top, right: value.right, bottom: value.bottom };
    }
    if (!lastBounds) throw new RangeError('getBounds must return finite ordered left/top/right/bottom bounds.');
    return lastBounds;
  };
  const size = () => {
    const rect = element.getBoundingClientRect?.();
    return {
      width: Math.max(0, finite(rect?.width) ? rect.width : Number(element.offsetWidth) || 0),
      height: Math.max(0, finite(rect?.height) ? rect.height : Number(element.offsetHeight) || 0),
    };
  };
  const clamped = requested => {
    const box = bounds(), measured = size();
    // An oversized control cannot fit mathematically; pin its leading edge. The
    // host must keep controls smaller than the available safe rectangle.
    const maxLeft = Math.max(box.left, box.right - measured.width);
    const maxTop = Math.max(box.top, box.bottom - measured.height);
    return {
      left: Math.max(box.left, Math.min(maxLeft, finite(requested?.left) ? requested.left : position?.left ?? box.left)),
      top: Math.max(box.top, Math.min(maxTop, finite(requested?.top) ? requested.top : position?.top ?? box.top)),
    };
  };
  const apply = (requested, source, event, notify = true) => {
    if (disposed) return false;
    const next = clamped(requested);
    const changed = !position || next.left !== position.left || next.top !== position.top;
    position = next;
    element.style.left = `${next.left}px`;
    element.style.top = `${next.top}px`;
    if (changed && notify) onMove?.(snapshot(), { source, event });
    return changed;
  };
  const listen = (target, type, callback, options) => {
    if (!target?.addEventListener) return;
    target.addEventListener(type, callback, options);
    listeners.push(() => target.removeEventListener(type, callback, options));
  };
  const idFor = event => finite(event.pointerId) ? event.pointerId : 'legacy';
  const remember = record => {
    sequences.delete(record.id);
    sequences.set(record.id, record);
    // Bounded memory; an unrecognized pointer click is always rejected.
    if (sequences.size > 32) sequences.delete(sequences.keys().next().value);
    return record;
  };
  const release = session => {
    if (!session) return;
    try {
      if (element.hasPointerCapture?.(session.id) || session.captured) element.releasePointerCapture?.(session.id);
    } catch { /* Capture may already have been released by the browser. */ }
  };
  const cancel = () => {
    if (disposed) return;
    interactionSerial++;
    const previous = active;
    active = null;
    for (const record of sequences.values()) if (!record.consumed) record.outcome = 'blocked';
    if (activationKeys.size || keyboardPending) keyboardBlocked = true;
    keyboardPending = false;
    activationKeys.clear();
    release(previous);
  };
  const refresh = () => {
    if (disposed) return snapshot();
    cancel();
    apply(position, 'refresh');
    return snapshot();
  };
  const inside = event => {
    if (!finite(event.clientX) || !finite(event.clientY)) return false;
    const rect = element.getBoundingClientRect?.();
    return !!rect && event.clientX >= rect.left && event.clientX <= rect.right &&
      event.clientY >= rect.top && event.clientY <= rect.bottom;
  };
  const samePointer = event => active && active.id === idFor(event);
  const advance = (event, mayCapture) => {
    const session = active;
    if (!session || !samePointer(event)) return;
    if (unavailable() || !finite(event.clientX) || !finite(event.clientY)) { cancel(); return; }
    const dx = event.clientX - session.clientX, dy = event.clientY - session.clientY;
    // A zero threshold still needs actual motion; a stationary pointer is a tap.
    if (!session.dragging && Math.hypot(dx, dy) >= threshold && (dx !== 0 || dy !== 0)) {
      session.dragging = true;
      session.record.outcome = 'blocked';
      if (mayCapture) {
        try { element.setPointerCapture?.(session.id); session.captured = !!element.setPointerCapture; }
        catch { /* Window-level tracking remains usable without capture. */ }
      }
    }
    if (!session.dragging) return;
    event.preventDefault?.();
    apply({ left: session.start.left + dx, top: session.start.top + dy }, 'pointer', event);
  };
  const finish = event => {
    if (!samePointer(event)) return;
    const session = active;
    advance(event, false);
    if (active !== session) return;
    active = null;
    session.record.outcome = !session.dragging && inside(event) ? 'tap' : 'blocked';
    lastSequence = session.record;
    release(session);
    if (!disposed && interactionSerial === session.serial && session.dragging && (position.left !== session.start.left || position.top !== session.start.top)) {
      onCommit?.(snapshot(), { source: 'pointer', event });
    }
  };
  const suppress = event => {
    event.preventDefault?.();
    event.stopImmediatePropagation?.();
  };

  // Validate initial geometry before changing styles or installing listeners.
  apply(initialPosition ?? {
    left: finite(element.offsetLeft) ? element.offsetLeft : Number.parseFloat(element.style.left),
    top: finite(element.offsetTop) ? element.offsetTop : Number.parseFloat(element.style.top),
  }, 'programmatic', undefined, false);
  element.style.touchAction = 'none';
  element.style.userSelect = 'none';
  element.setAttribute?.('aria-keyshortcuts', shortcuts);

  listen(element, 'pointerdown', event => {
    const id = idFor(event);
    if (unavailable() || event.isPrimary === false || (event.button !== undefined && event.button !== 0) ||
        active || !finite(event.clientX) || !finite(event.clientY)) {
      // Do not replace the owner's record if a malformed duplicate down arrives.
      if (active?.id !== id) remember({ id, outcome: 'blocked', consumed: false });
      ambiguousLegacyClick = true;
      return;
    }
    // A fresh primary start re-arms only its own sequence.
    ambiguousLegacyClick = false;
    const record = remember({ id, outcome: 'pending', consumed: false });
    lastSequence = record;
    active = { id, record, serial: ++interactionSerial, clientX: event.clientX, clientY: event.clientY,
      start: snapshot(), dragging: false, captured: false };
  });
  const move = event => {
    if (!samePointer(event)) return;
    if (event.pointerType === 'mouse' && finite(event.buttons) && !(event.buttons & 1)) { cancel(); return; }
    advance(event, true);
  };
  const pointerCancel = event => { if (samePointer(event)) cancel(); };
  // Local listeners also cover detached/synthetic DOM dispatch; shared state
  // makes the corresponding window-level event harmless when it is seen twice.
  listen(element, 'pointermove', move, { passive: false });
  listen(ownerWindow, 'pointermove', move, { capture: true, passive: false });
  listen(element, 'pointerup', finish);
  listen(ownerWindow, 'pointerup', finish, true);
  listen(element, 'pointercancel', pointerCancel);
  listen(ownerWindow, 'pointercancel', pointerCancel, true);
  listen(element, 'lostpointercapture', pointerCancel);
  // A fast drag can start a native fling even with touch-action:none.
  // Cancel only a recognized drag so the next independent tap keeps its
  // native click. Never synthesize taps or delay activation of audio.
  listen(element, 'touchmove', event => {
    if (active?.dragging && event.cancelable) event.preventDefault();
  }, { passive:false });
  listen(element, 'dragstart', event => event.preventDefault?.());
  listen(element, 'click', event => {
    if (unavailable()) { suppress(event); return; }
    // Native keyboard, assistive technology, and button.click() use detail=0.
    // PointerEvent click has a pointerType, including when detail is absent.
    const pointerLike = !!event.pointerType || event.detail > 0;
    if (!pointerLike) {
      if (keyboardBlocked || active) { suppress(event); return; }
      keyboardPending = false;
      // Enter's native click precedes keyup. This accepted activation is already
      // consumed before host onTap can cancel other interactions; leaving its
      // key pending would make that cancellation block later independent AT
      // clicks and ordinary native Enter repeats. Pre-click cancellation still
      // reaches the keyboardBlocked guard above, including the keyup/click gap.
      activationKeys.clear();
      return onTap(event, snapshot());
    }
    const hasId = finite(event.pointerId) && event.pointerId >= 0;
    const record = hasId ? sequences.get(event.pointerId) : lastSequence;
    if (active || !record || record.outcome !== 'tap' || record.consumed || (!hasId && ambiguousLegacyClick)) {
      suppress(event); return;
    }
    record.consumed = true;
    return onTap(event, snapshot());
  }, true);
  listen(element, 'keydown', event => {
    if (unavailable() || event.isComposing) return;
    if ((event.key === 'Enter' || event.key === ' ') && !event.altKey && !event.ctrlKey && !event.metaKey) {
      if (!event.repeat) keyboardBlocked = false;
      keyboardPending = true;
      activationKeys.add(event.key);
      return; // Do not prevent or synthesize native button activation.
    }
    if (event.key === 'Escape' && active) { event.preventDefault?.(); event.stopPropagation?.(); cancel(); return; }
    if (!event.altKey || event.ctrlKey || event.metaKey || !arrows[event.key]) return;
    event.preventDefault?.();
    event.stopPropagation?.();
    cancel();
    const serial = interactionSerial;
    const [dx, dy] = arrows[event.key], step = event.shiftKey ? 1 : 10;
    const changed = apply({ left: position.left + dx * step, top: position.top + dy * step }, 'keyboard', event);
    if (changed && !disposed && serial === interactionSerial) onCommit?.(snapshot(), { source: 'keyboard', event });
  });
  const keyUp = event => { activationKeys.delete(event.key); };
  listen(element, 'keyup', keyUp);
  listen(ownerWindow, 'keyup', keyUp);
  listen(element, 'blur', cancel);
  listen(ownerWindow, 'blur', () => { windowInactive = true; cancel(); });
  listen(ownerWindow, 'focus', () => { windowInactive = false; });
  listen(ownerWindow, 'pagehide', () => { pageInactive = true; cancel(); });
  listen(ownerWindow, 'pageshow', () => { pageInactive = false; windowInactive = false; refresh(); });
  listen(ownerDocument, 'visibilitychange', () => {
    if (hidden()) cancel();
    else { if(ownerDocument.hasFocus?.())windowInactive=false; refresh(); }
  });
  listen(ownerWindow, 'resize', refresh);
  listen(ownerWindow, 'orientationchange', refresh);
  listen(ownerWindow?.visualViewport, 'resize', refresh);
  listen(ownerWindow?.visualViewport, 'scroll', refresh);
  if (ownerWindow?.ResizeObserver) {
    try {
      observer = new ownerWindow.ResizeObserver(refresh);
      observer.observe(element);
      if (element.offsetParent) observer.observe(element.offsetParent);
    } catch { observer?.disconnect(); observer = null; }
  }

  return {
    setPosition(next) {
      if (!disposed) { cancel(); apply(next, 'programmatic'); }
      return snapshot();
    },
    getPosition: snapshot,
    refresh,
    cancel,
    dispose() {
      if (disposed) return;
      cancel();
      disposed = true;
      for (const remove of listeners) remove();
      observer?.disconnect();
      sequences.clear();
      if (element.style.touchAction === 'none') element.style.touchAction = originalTouchAction;
      if (element.style.userSelect === 'none') element.style.userSelect = originalUserSelect;
      if (element.getAttribute?.('aria-keyshortcuts') === shortcuts) {
        if (originalShortcuts === null) element.removeAttribute?.('aria-keyshortcuts');
        else element.setAttribute?.('aria-keyshortcuts', originalShortcuts);
      }
    },
  };
}

/**
 * Musical-tick checkpoint marker for an upward-looking piano roll.
 *
 * The container is the roll-only viewport, never the fixed keyboard. line and
 * handle are absolutely positioned sibling children. Clip the container with
 * overflow:hidden. The host owns score/audio data, Play alignment, persistence,
 * and layout. This controller changes only its checkpoint state and calls
 * onScroll(nextViewTick) for drag/keyboard viewport movement. onScroll must
 * synchronously commit the host's viewTick before returning.
 *
 * getViewport(): {scoreIdentity,totalTicks,viewTick,pixelsPerTick,width,height,
 *   handleInsetLeft?,handleInsetRight?,tickToPosition?,positionToTick?}.
 * Optional inverse mappings use the host's time-scaled axis for all geometry;
 * marker state and onScroll retain musical ticks. Insets reserve horizontal handle space
 * only; the marker line and pointer coordinates still use the full viewport.
 * State: {enabled,tick,handleX}; handleX is 0..1 across usable handle travel.
 * onChange(state, reason); onDragStart({kind, state}) lets the host pause audio.
 * Call update() after ordinary pan/playback/zoom/resize. It never changes tick
 * for those operations. A score identity/duration change cancels any gesture
 * and initializes tick from that score's current viewTick; restore(savedState)
 * explicitly applies a persisted checkpoint after loading a score.
 *
 * ArrowUp/Down move later/earlier in musical time. Left/Right move the handle.
 * Shift increases either step tenfold. Home/End select exact score boundaries.
 * Keyboard changes may scroll just enough to keep the marker visible.
 */
function createCheckpointControl({
  container, line, handle, getViewport, onScroll, onChange, onDragStart,
  window: ownerWindow = globalThis.window,
  document: ownerDocument = globalThis.document,
  requestFrame = ownerWindow?.requestAnimationFrame?.bind(ownerWindow),
  cancelFrame = ownerWindow?.cancelAnimationFrame?.bind(ownerWindow),
} = {}) {
  const finite = value => typeof value === 'number' && Number.isFinite(value);
  const identity = value => value;
  const clamp = (value, minimum, maximum) => Math.max(minimum, Math.min(maximum, value));
  const hidden = () => ownerDocument?.hidden === true || ownerDocument?.visibilityState === 'hidden';
  const listeners = [];
  const marker = { enabled: false, tick: 0, handleX: 0.5 };
  let disposed = false, active = null, pendingFrame = null, frameSerial = 0;
  let initialized = false, scoreIdentity, scoreTotal = 0;
  const viewport = () => {
    let value;
    try { value = getViewport?.() || {}; } catch { value = {}; }
    const totalTicks = finite(value.totalTicks) ? Math.max(0, value.totalTicks) : 0;
    return {
      scoreIdentity: value.scoreIdentity, totalTicks,
      tickToPosition: typeof value.tickToPosition === 'function' && typeof value.positionToTick === 'function' ? value.tickToPosition : identity,
      positionToTick: typeof value.tickToPosition === 'function' && typeof value.positionToTick === 'function' ? value.positionToTick : identity,
      viewTick: finite(value.viewTick) ? clamp(value.viewTick, 0, totalTicks) : 0,
      pixelsPerTick: finite(value.pixelsPerTick) && value.pixelsPerTick > 0 ? value.pixelsPerTick : 0,
      width: finite(value.width) ? Math.max(0, value.width) : 0,
      height: finite(value.height) ? Math.max(0, value.height) : 0,
      anchorY: finite(value.anchorY) ? clamp(value.anchorY,0,value.height) : value.height,
      handleInsetLeft: finite(value.handleInsetLeft) ? Math.max(0, value.handleInsetLeft) : 0,
      handleInsetRight: finite(value.handleInsetRight) ? Math.max(0, value.handleInsetRight) : 0,
      available: !!container && !!line && !!handle && typeof getViewport === 'function' &&
        totalTicks > 0 && finite(value.width) && value.width > 0 && finite(value.height) && value.height > 0 &&
        finite(value.pixelsPerTick) && value.pixelsPerTick > 0,
    };
  };
  const getState = () => ({ ...marker });
  const notify = reason => { try { onChange?.(getState(), reason); } catch { /* Host notifications cannot strand capture. */ } };
  const matchingScore = value => initialized && Object.is(scoreIdentity, value.scoreIdentity) && scoreTotal === value.totalTicks;
  const releaseCapture = session => {
    if (!session || session.kind !== 'pointer') return;
    try {
      if (!handle.hasPointerCapture || handle.hasPointerCapture(session.pointerId)) handle.releasePointerCapture?.(session.pointerId);
    } catch { /* Browsers may release capture before pointercancel. */ }
  };
  const stopFrame = () => {
    const pending = pendingFrame;
    pendingFrame = null;
    frameSerial++;
    if (pending) { try { cancelFrame?.(pending.id); } catch {} }
  };
  const stopGesture = () => {
    const previous = active;
    active = null;
    stopFrame();
    releaseCapture(previous);
  };
  const syncScore = value => {
    if (matchingScore(value)) return false;
    const changed = initialized;
    stopGesture();
    initialized = true;
    scoreIdentity = value.scoreIdentity;
    scoreTotal = value.totalTicks;
    marker.tick = value.viewTick;
    if (changed) notify('score-change');
    return true;
  };
  const handleSize = value => {
    // The actual CSS box can be larger than 44 px. Avoid transformed client
    // rectangles here; width/height and all positioning are in local CSS px.
    const width = finite(handle?.offsetWidth) && handle.offsetWidth > 0 ? handle.offsetWidth : 44;
    const height = finite(handle?.offsetHeight) && handle.offsetHeight > 0 ? handle.offsetHeight : 44;
    const left = clamp(value.handleInsetLeft, 0, value.width);
    const right = clamp(value.width - value.handleInsetRight, 0, value.width);
    // If reservations overlap on a tiny viewport, collapse travel safely to
    // their midpoint. Preserve normalized X for when usable width returns.
    const usableLeft = left <= right ? left : left / 2 + right / 2;
    const usableWidth = Math.max(0, right - left);
    return { usableLeft, usableWidth, halfWidth: Math.min(usableWidth / 2, Math.max(44, width) / 2), halfHeight: Math.min(value.height / 2, Math.max(44, height) / 2) };
  };
  const geometry = value => {
    const size = handleSize(value);
    const travel = Math.max(0, size.usableWidth - size.halfWidth * 2);
    const y = value.anchorY - (value.tickToPosition(marker.tick) - value.tickToPosition(value.viewTick)) * value.pixelsPerTick;
    return { ...size, travel, y, x: size.usableLeft + size.halfWidth + marker.handleX * travel };
  };
  const isVisible = value => {
    const y = geometry(value).y;
    // Tiny round-off at an exact score boundary must not hide the handle.
    return !disposed && marker.enabled && value.available && !hidden() && y >= -1e-7 && y <= value.height + 1e-7;
  };
  const property = (target, key, value) => { if (target[key] !== value) target[key] = value; };
  const attribute = (target, key, value) => { if (target.getAttribute?.(key) !== value) target.setAttribute?.(key, value); };
  const render = value => {
    // Keyboard marker+viewport changes are one visual transaction. In
    // particular, End must not briefly hide/disable its focused handle before
    // the host's synchronous scroll (including reentrant update callbacks).
    // Real invalidation still stops the session and renders immediately.
    if (active?.kind === 'keyboard' && active.deferRender && marker.enabled &&
        value.available && !hidden() && matchingScore(value)) return;
    const visible = isVisible(value), position = geometry(value);
    if (line) {
      property(line, 'hidden', !visible);
      property(line.style, 'display', visible ? '' : 'none');
      property(line.style, 'top', `${clamp(position.y, 0, value.height)}px`);
      // Keep the 2 px stroke on the roll side of the keyboard boundary.
      property(line.style, 'transform', position.y <= 0 ? 'none' : 'translateY(-100%)');
      attribute(line, 'aria-hidden', 'true');
    }
    if (handle) {
      property(handle, 'hidden', !visible);
      property(handle, 'disabled', !visible);
      property(handle.style, 'display', visible ? '' : 'none');
      property(handle.style, 'left', `${position.x}px`);
      property(handle.style, 'top', `${clamp(position.y, position.halfHeight, value.height - position.halfHeight)}px`);
      property(handle, 'tabIndex', visible ? 0 : -1);
      attribute(handle, 'aria-valuemin', '0');
      attribute(handle, 'aria-valuemax', String(value.totalTicks));
      attribute(handle, 'aria-valuenow', String(marker.tick));
      attribute(handle, 'aria-valuetext', `Tick ${Number(marker.tick.toFixed(3))}; horizontal position ${Math.round(marker.handleX * 100)}%`);
      attribute(handle, 'aria-disabled', String(!visible));
    }
  };
  const update = () => {
    if (disposed) return getState();
    let value = viewport();
    if (syncScore(value)) value = viewport();
    if (!matchingScore(value)) { stopGesture(); return getState(); }
    if (active && (!marker.enabled || !value.available || hidden() || active.tickToPosition !== value.tickToPosition || active.positionToTick !== value.positionToTick ||
        (active.kind !== 'keyboard' && !isVisible(value)))) stopGesture();
    render(value);
    return getState();
  };
  const cancel = () => {
    if (disposed) return getState();
    stopGesture();
    return update();
  };
  const localPoint = (clientX, clientY, value) => {
    if (!finite(clientX) || !finite(clientY)) return null;
    let rect;
    try { rect = container.getBoundingClientRect(); } catch { return null; }
    if (!rect || !finite(rect.left) || !finite(rect.top) || !finite(rect.width) || rect.width <= 0 || !finite(rect.height) || rect.height <= 0) return null;
    // Account for browser/CSS scaling of the container without using page scroll.
    return { x: (clientX - rect.left) * value.width / rect.width, y: (clientY - rect.top) * value.height / rect.height };
  };
  const validSession = (session, value) => active === session && !disposed && marker.enabled && !hidden() &&
    value.available && matchingScore(value) && Object.is(session.scoreIdentity, value.scoreIdentity) && session.totalTicks === value.totalTicks &&
    session.tickToPosition === value.tickToPosition && session.positionToTick === value.positionToTick;
  const setMarker = (tick, handleX, reason, value) => {
    const nextTick = clamp(tick, 0, value.totalTicks), nextX = clamp(handleX, 0, 1);
    if (marker.tick === nextTick && marker.handleX === nextX) { render(value); return false; }
    marker.tick = nextTick;
    marker.handleX = nextX;
    render(value);
    notify(reason);
    return true;
  };
  const applyPointer = (session, value = viewport()) => {
    if (!validSession(session, value)) { update(); if (active === session) cancel(); return false; }
    const point = localPoint(session.clientX, session.clientY, value);
    if (!point) { cancel(); return false; }
    const position = geometry(value);
    const pointerY = clamp(point.y - session.offsetY, 0, value.height);
    const tick = session.verticalIntent ? value.positionToTick(value.tickToPosition(value.viewTick) + (value.anchorY - pointerY) / value.pixelsPerTick) : session.startTick;
    const handleX = position.travel > 0 ? (point.x - session.offsetX - position.usableLeft - position.halfWidth) / position.travel : marker.handleX;
    setMarker(tick, handleX, 'drag', value);
    // A host callback may synchronously replace the score or cancel this gesture.
    const current = viewport();
    if (!validSession(session, current)) { update(); return false; }
    return true;
  };
  const edgeVelocity = (session, value) => {
    if (!session.verticalIntent || typeof onScroll !== 'function') return 0;
    const point = localPoint(session.clientX, session.clientY, value);
    if (!point) return 0;
    const zone = Math.min(value.height / 2, clamp(value.height * 0.15, 48, 120));
    if (zone <= 0) return 0;
    // Positive axis positions look farther ahead/upward. The physical bottom is earlier.
    if (point.y < zone && value.viewTick < value.totalTicks) return 0.8 * value.height * clamp((zone - point.y) / zone, 0, 1) ** 2 / value.pixelsPerTick;
    if (point.y > value.height - zone && value.viewTick > 0) return -0.8 * value.height * clamp((point.y - (value.height - zone)) / zone, 0, 1) ** 2 / value.pixelsPerTick;
    return 0;
  };
  const queueFrame = session => {
    if (pendingFrame || typeof requestFrame !== 'function') return;
    const value = viewport();
    if (!validSession(session, value) || !edgeVelocity(session, value)) { session.lastTime = null; return; }
    const pending = { token: ++frameSerial, id: null };
    pendingFrame = pending;
    try {
      pending.id = requestFrame(timestamp => {
        if (pendingFrame !== pending || pending.token !== frameSerial || active !== session) return;
        pendingFrame = null;
        const before = viewport();
        if (!validSession(session, before)) { update(); if (active === session) cancel(); return; }
        const velocity = edgeVelocity(session, before);
        if (!velocity) { session.lastTime = null; return; }
        const dt = finite(timestamp) && session.lastTime !== null ? clamp((timestamp - session.lastTime) / 1000, 0, 0.05) : 0;
        session.lastTime = finite(timestamp) ? timestamp : null;
        if (dt > 0) {
          const nextViewTick = clamp(before.positionToTick(before.tickToPosition(before.viewTick) + velocity * dt), 0, before.totalTicks);
          try { onScroll(nextViewTick); } catch { cancel(); return; }
          const after = viewport();
          if (!validSession(session, after)) { update(); return; }
          if (!applyPointer(session, after)) return;
          // A rejected/non-synchronous scroll must not create an idle RAF loop.
          if (after.viewTick === before.viewTick) { session.lastTime = null; return; }
        }
        queueFrame(session);
      });
    } catch { pendingFrame = null; session.lastTime = null; }
  };
  const refreshFrame = session => {
    const value = viewport();
    if (!validSession(session, value) || !edgeVelocity(session, value)) { stopFrame(); session.lastTime = null; return; }
    queueFrame(session);
  };
  const listen = (target, type, fn) => {
    if (!target?.addEventListener) return;
    target.addEventListener(type, fn);
    listeners.push(() => target.removeEventListener?.(type, fn));
  };
  const consume = event => { event.preventDefault?.(); event.stopPropagation?.(); };
  const samePointer = event => active?.kind === 'pointer' && active.pointerId === event.pointerId;
  listen(handle, 'pointerdown', event => {
    if (disposed || active || event.isPrimary === false || (event.button !== undefined && event.button !== 0)) return;
    update();
    let value = viewport();
    if (!isVisible(value)) return;
    const point = localPoint(event.clientX, event.clientY, value);
    if (!point) return;
    const session = { kind: 'pointer', pointerId: event.pointerId, scoreIdentity: value.scoreIdentity, totalTicks: value.totalTicks,
      tickToPosition: value.tickToPosition, positionToTick: value.positionToTick,
      clientX: event.clientX, clientY: event.clientY, startX: event.clientX, startY: event.clientY,
      offsetX: 0, offsetY: 0, startTick: marker.tick, moved: false, verticalIntent: false, lastTime: null };
    active = session;
    consume(event);
    try { onDragStart?.({ kind: 'pointer', state: getState() }); } catch { cancel(); return; }
    value = viewport();
    if (!validSession(session, value)) { update(); return; }
    const currentPoint = localPoint(event.clientX, event.clientY, value), position = geometry(value);
    if (!currentPoint) { cancel(); return; }
    // Preserve grab offsets, including an inset handle at the keyboard boundary.
    session.startTick = marker.tick;
    session.offsetX = currentPoint.x - position.x;
    session.offsetY = currentPoint.y - position.y;
    try { handle.setPointerCapture?.(session.pointerId); } catch { /* Window listeners still terminate the gesture. */ }
    try { handle.focus?.({ preventScroll: true }); } catch {}
  });
  const recordPointer = (session, event) => {
    session.clientX = event.clientX;
    session.clientY = event.clientY;
    if (event.clientX !== session.startX || event.clientY !== session.startY) session.moved = true;
    // A horizontal reposition at the bottom must not start edge scrolling or
    // alter musical time because of a little touch jitter. Measure the 4 px
    // intent threshold in local CSS pixels, including scaled containers.
    const value = viewport();
    const now = localPoint(event.clientX, event.clientY, value);
    const start = localPoint(event.clientX, session.startY, value);
    if (now && start && Math.abs(now.y - start.y) >= 4) session.verticalIntent = true;
  };
  const pointerMove = event => {
    if (!samePointer(event)) return;
    const session = active;
    consume(event);
    if (!finite(event.clientX) || !finite(event.clientY) ||
        (event.pointerType === 'mouse' && finite(event.buttons) && !(event.buttons & 1))) { cancel(); return; }
    recordPointer(session, event);
    if (session.moved && applyPointer(session)) refreshFrame(session);
  };
  const pointerUp = event => {
    if (!samePointer(event)) return;
    const session = active;
    consume(event);
    if (finite(event.clientX) && finite(event.clientY)) {
      recordPointer(session, event);
      if (session.moved) applyPointer(session);
    }
    if (active === session) cancel();
  };
  const pointerCancel = event => { if (samePointer(event)) cancel(); };
  for (const target of [handle, ownerWindow]) {
    listen(target, 'pointermove', pointerMove);
    listen(target, 'pointerup', pointerUp);
    listen(target, 'pointercancel', pointerCancel);
  }
  listen(handle, 'touchmove', event => {
    if (active?.moved && event.cancelable) event.preventDefault();
  });
  listen(handle, 'lostpointercapture', pointerCancel);
  listen(handle, 'keydown', event => {
    const keys = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Home', 'End'];
    if (disposed || active || !keys.includes(event.key) || event.altKey || event.ctrlKey || event.metaKey || event.isComposing) return;
    update();
    let value = viewport();
    if (!isVisible(value)) return;
    consume(event);
    const session = { kind: 'keyboard', deferRender: true, scoreIdentity: value.scoreIdentity, totalTicks: value.totalTicks,
      tickToPosition: value.tickToPosition, positionToTick: value.positionToTick };
    active = session;
    try { onDragStart?.({ kind: 'keyboard', state: getState() }); } catch { cancel(); return; }
    value = viewport();
    if (!validSession(session, value)) { update(); return; }
    const multiplier = event.shiftKey ? 10 : 1;
    const step = Math.max(Math.min(1, value.totalTicks), value.height / value.pixelsPerTick / 100) * multiplier;
    let tick = marker.tick, x = marker.handleX;
    if (event.key === 'ArrowUp') tick = value.positionToTick(value.tickToPosition(tick) + step);
    if (event.key === 'ArrowDown') tick = value.positionToTick(value.tickToPosition(tick) - step);
    if (event.key === 'ArrowLeft') x -= 0.02 * multiplier;
    if (event.key === 'ArrowRight') x += 0.02 * multiplier;
    if (event.key === 'Home') tick = 0;
    if (event.key === 'End') tick = value.totalTicks;
    setMarker(tick, x, 'keyboard', value);
    value = viewport();
    if (!validSession(session, value)) { update(); return; }
    const span = value.anchorY / value.pixelsPerTick;
    const history = (value.height-value.anchorY)/value.pixelsPerTick;
    const markerPosition = value.tickToPosition(marker.tick), viewPosition = value.tickToPosition(value.viewTick);
    const nextViewTick = markerPosition < viewPosition-history ? marker.tick : markerPosition > viewPosition + span ? value.positionToTick(markerPosition - span) : value.viewTick;
    if (nextViewTick !== value.viewTick && typeof onScroll === 'function') {
      try { onScroll(clamp(nextViewTick, 0, value.totalTicks)); } catch { cancel(); return; }
    }
    if (active === session) { active = null; update(); }
  });
  listen(handle, 'blur', cancel);
  listen(ownerWindow, 'blur', cancel);
  listen(ownerWindow, 'pagehide', cancel);
  listen(ownerDocument, 'visibilitychange', () => { if (hidden()) cancel(); else update(); });
  if (line?.style) Object.assign(line.style, { position: 'absolute', left: '0', right: '0', height: '2px', background: '#fff', pointerEvents: 'none' });
  if (handle?.style) Object.assign(handle.style, { position: 'absolute', minWidth: '44px', minHeight: '44px', transform: 'translate(-50%, -50%)', touchAction: 'none', userSelect: 'none' });
  if (handle) {
    handle.setAttribute?.('role', 'slider');
    handle.setAttribute?.('aria-orientation', 'vertical');
    if (!handle.getAttribute?.('aria-label')) handle.setAttribute?.('aria-label', 'Checkpoint playback start; up or down changes time, left or right moves the handle');
  }
  update();
  return {
    getState, update, cancel,
    setEnabled(enabled) {
      if (disposed) return getState();
      update();
      const next = !!enabled;
      if (next === marker.enabled) return getState();
      stopGesture();
      marker.enabled = next;
      if (next) marker.tick = viewport().viewTick;
      render(viewport());
      notify(next ? 'enable' : 'disable');
      return update();
    },
    restore(saved = {}) {
      if (disposed) return getState();
      stopGesture();
      update();
      const value = viewport();
      marker.enabled = saved?.enabled === true;
      marker.tick = finite(saved?.tick) ? clamp(saved.tick, 0, value.totalTicks) : value.viewTick;
      marker.handleX = finite(saved?.handleX) ? clamp(saved.handleX, 0, 1) : 0.5;
      render(value);
      notify('restore');
      return update();
    },
    dispose() {
      if (disposed) return;
      stopGesture();
      disposed = true;
      for (const remove of listeners) remove();
      render(viewport());
    },
  };
}

/**
 * Pointer panning and note-click arbitration for the musical roll.
 * getState(): {scoreIdentity,totalTicks,tick,pixelsPerTick,
 *   tickToPosition?,positionToTick?}; optional inverse mappings place gestures
 * on the host's time-scaled axis. onSeek always commits musical ticks to the
 * host's tick synchronously. The host owns clamping/rounding, audio and storage.
 * A >5px movement chooses horizontal/native panning or vertical seeking once.
 * Only vertical seeking captures the pointer. cancel() keeps the last accepted
 * position and blocks a cancelled gesture's trailing click for 200ms.
 * Call cancel() before modal/score replacement, and update() after host state
 * changes. No keyboard or wheel behavior is installed by this controller.
 */
function createRollControl({
  element, getState, onSeek, onNoteTap, onDragChange,
  window: ownerWindow = element?.ownerDocument?.defaultView ?? globalThis.window,
  document: ownerDocument = element?.ownerDocument ?? globalThis.document,
  now = () => Date.now(),
} = {}) {
  if (!element?.addEventListener || typeof getState !== 'function' || typeof onSeek !== 'function') {
    throw new TypeError('Roll element, getState and onSeek are required.');
  }
  const listeners = [];
  const finite = value => typeof value === 'number' && Number.isFinite(value);
  const identity = value => value;
  const hidden = () => ownerDocument?.hidden === true || ownerDocument?.visibilityState === 'hidden';
  let active = null, disposed = false, suppressUntil = -Infinity;
  const clock = () => { const value = now(); return finite(value) ? value : Date.now(); };
  const state = () => {
    let value;
    try { value = getState() || {}; } catch { value = {}; }
    return {
      ...value,
      tickToPosition: typeof value.tickToPosition === 'function' && typeof value.positionToTick === 'function' ? value.tickToPosition : identity,
      positionToTick: typeof value.tickToPosition === 'function' && typeof value.positionToTick === 'function' ? value.positionToTick : identity,
      available: finite(value.totalTicks) && value.totalTicks > 0 && finite(value.tick) &&
        finite(value.pixelsPerTick) && value.pixelsPerTick > 0 && !element.disabled &&
        element.getAttribute?.('aria-disabled') !== 'true' && !element.closest?.('[inert]'),
    };
  };
  const matches = (session, value) => value.available && !hidden() &&
    Object.is(session.scoreIdentity, value.scoreIdentity) && session.totalTicks === value.totalTicks &&
    session.pixelsPerTick === value.pixelsPerTick && session.tickToPosition === value.tickToPosition && session.positionToTick === value.positionToTick;
  const end = (session, cancelled) => {
    if (!session || active !== session) return;
    // Invalidate before release/callbacks: lostpointercapture and host callbacks
    // may synchronously reenter this controller or begin another operation.
    active = null;
    if (cancelled || session.moved) suppressUntil = clock() + 200;
    try {
      if (session.captured || element.hasPointerCapture?.(session.pointerId)) element.releasePointerCapture?.(session.pointerId);
    } catch { /* The browser may already have released capture. */ }
    if (session.vertical) { try { onDragChange?.(false); } catch {} }
  };
  const cancel = () => { if (!disposed) end(active, true); };
  const update = () => { if (active && !matches(active, state())) cancel(); };
  const listen = (target, type, callback, options) => {
    if (!target?.addEventListener) return;
    target.addEventListener(type, callback, options);
    listeners.push(() => target.removeEventListener?.(type, callback, options));
  };
  const samePointer = event => active && active.pointerId === event.pointerId;
  listen(element, 'pointerdown', event => {
    if (disposed || active || hidden() || event.isPrimary === false || event.button !== 0 ||
        !finite(event.clientX) || !finite(event.clientY)) return;
    const value = state();
    if (!value.available) return;
    active = { pointerId: event.pointerId, scoreIdentity: value.scoreIdentity, totalTicks: value.totalTicks,
      tickToPosition: value.tickToPosition, positionToTick: value.positionToTick,
      pixelsPerTick: value.pixelsPerTick, tick: value.tick, x: event.clientX, y: event.clientY,
      lastX: event.clientX, lastY: event.clientY, moved: false, vertical: false, captured: false };
  });
  const move = event => {
    if (!samePointer(event)) return;
    const session = active;
    if (!matches(session, state()) || !finite(event.clientX) || !finite(event.clientY) ||
        (event.pointerType === 'mouse' && finite(event.buttons) && !(event.buttons & 1))) { cancel(); return; }
    // Window capture and local listeners may see the same DOM event.
    if (session.lastX === event.clientX && session.lastY === event.clientY) return;
    session.lastX = event.clientX; session.lastY = event.clientY;
    const dx = event.clientX - session.x, dy = event.clientY - session.y;
    if (!session.moved && (Math.abs(dx) > 5 || Math.abs(dy) > 5)) {
      session.moved = true;
      session.vertical = Math.abs(dy) > Math.abs(dx);
      if (session.vertical) {
        try { element.setPointerCapture?.(session.pointerId); session.captured = !!element.setPointerCapture; } catch {}
        try { onDragChange?.(true); } catch { cancel(); return; }
      }
    }
    if (!session.vertical || active !== session) return;
    event.preventDefault?.();
    try { onSeek(session.positionToTick(session.tickToPosition(session.tick) + dy / session.pixelsPerTick)); } catch { cancel(); }
    if (active === session) update();
  };
  listen(element, 'touchmove', event => {
    if (active?.vertical && event.cancelable) event.preventDefault();
  }, { passive:false });
  const finish = event => { if (samePointer(event)) end(active, !matches(active, state())); };
  const pointerCancel = event => { if (samePointer(event)) cancel(); };
  listen(element, 'pointermove', move, { passive: false });
  listen(ownerWindow, 'pointermove', move, { capture: true, passive: false });
  listen(element, 'pointerup', finish);
  listen(ownerWindow, 'pointerup', finish, true);
  listen(element, 'pointercancel', pointerCancel);
  listen(ownerWindow, 'pointercancel', pointerCancel, true);
  listen(element, 'lostpointercapture', pointerCancel);
  listen(element, 'blur', cancel);
  listen(ownerWindow, 'blur', cancel);
  listen(ownerWindow, 'pagehide', cancel);
  listen(ownerDocument, 'visibilitychange', () => { if (hidden()) cancel(); });
  listen(ownerWindow, 'keydown', event => {
    if (event.key === 'Escape' && active) { cancel(); event.preventDefault?.(); event.stopPropagation?.(); }
  }, true);
  listen(element, 'click', event => {
    if (disposed || hidden() || !state().available || active || clock() < suppressUntil) return;
    onNoteTap?.(event);
  });
  return {
    update, cancel,
    dispose() {
      if (disposed) return;
      cancel(); disposed = true;
      for (const remove of listeners) remove();
    },
  };
}

// Give all the scrolling layers one linear document-timeline trajectory.
// Fractional iterations hold the last audio-safe position if JS stops renewing it.
function createRollMotion(layers, timeline) {
  const duration = 8000;
  const transform = offset => 'translateY(' + offset + 'px)';
  let available = !!timeline && layers.every(node => typeof node?.animate === 'function');
  let run, staticOffset;

  function hold(offset) {
    if (offset !== staticOffset) {
      for (const node of layers) node.style.transform = transform(offset);
      staticOffset = offset;
    }
    if (run) {
      for (const animation of run.animations) animation.cancel();
      run = undefined;
    }
  }

  function paint(offset, endOffset, window, origin) {
    const now = timeline?.currentTime;
    if (!available || !Number.isFinite(now) || !window || !window.durationMs || endOffset <= offset) {
      hold(offset);
      return;
    }
    const speed = (endOffset - offset) / window.durationMs;
    const start = now + window.delayMs;
    const projected = run && run.offset + Math.max(0, start - run.start) * run.speed;
    // An actual transport change or clock divergence gets a new exact anchor.
    // Ordinary audio-clock quantization never changes the velocity of an active line.
    const restart = !run || run.origin !== origin || run.generation !== window.generation ||
      run.recoveredGaps !== window.recoveredGaps || Math.abs(run.speed - speed) > speed * 0.0001 ||
      Math.abs(projected - offset) > speed * 30 || endOffset > run.offset + duration * run.speed;
    try {
      if (restart) {
        hold(offset);
        run = { offset, start, speed, origin, generation: window.generation,
          recoveredGaps: window.recoveredGaps, endOffset, animations: [] };
        const frames = [{ transform: transform(offset) }, { transform: transform(offset + speed * duration) }];
        for (const node of layers) {
          const animation = node.animate(frames, { duration, iterations: window.durationMs / duration, fill: 'both', easing: 'linear' });
          run.animations.push(animation);
          animation.startTime = start;
        }
      } else if (endOffset < run.endOffset - 0.01 || (endOffset > run.endOffset + 0.01 && run.endOffset - offset < speed * 160)) {
        const iterations = Math.max(0, (endOffset - run.offset) / (duration * run.speed));
        for (const animation of run.animations) animation.effect.updateTiming({ iterations });
        run.endOffset = endOffset;
      }
    } catch {
      available = false;
      hold(offset);
    }
  }
  return { paint, hold, get available() { return available; }, get moving() { return !!run; } };
}

// Timeline events are chronologically ordered. Leave every surviving sibling in place
// when the visible interval advances at either edge.
function reconcileRollChildren(parent, previous, next) {
  if (previous.length === next.length && next.every((node, i) => node === previous[i])) return;
  if (!previous.length || !next.length || typeof parent.insertBefore !== 'function') {
    parent.replaceChildren(...next);
    return;
  }
  const keep = new Set(next);
  for (const node of previous) if (!keep.has(node)) parent.removeChild(node);
  let cursor = parent.firstElementChild;
  for (const node of next) {
    if (node === cursor) cursor = cursor.nextElementSibling;
    else parent.insertBefore(node, cursor);
  }
}


/** Build score-derived state before the host replaces its current session.
 * Source records are read-only inputs. DOM, persistence and audio are host work.
 */
function compileScoreView(score) {
  const displayNotes=physicalKeyNotes(score);
  const sourceIndex=createIntervalIndex(score.notes);
  const displayIndex=createIntervalIndex(displayNotes);
  const measureIndex=createIntervalIndex(score.measures);
  const pedalIndex=createIntervalIndex(score.pedal);
  const measureById=new Map(score.measures.map(m=>[m.id,m]));
  const measureOrder=new Map(score.measures.map((m,i)=>[m.id,i]));
  const sourceMeasureById=new Map(score.sourceMeasures.map(m=>[m.id,m]));
  const sourceNoteById=new Map(score.notes.map(n=>[n.id,n]));
  const sourceNoteOrder=new Map(score.notes.map((n,i)=>[n.id,i]));
  const displayById=new Map(displayNotes.map(n=>[n.id,n]));
  const blockingSources=new Set();
  let allBlocked=false;
  if(score.review.state==='draft')for(const issue of score.issues){
    if(issue.severity!=='blocking')continue;
    if(!issue.sourceRefs.length)allBlocked=true;
    for(const ref of issue.sourceRefs)blockingSources.add(ref.sourceMeasureId);
  }
  const regionIndex=createIntervalIndex(score.measures.filter(m=>allBlocked||blockingSources.has(m.sourceMeasureId)));
  const beatIndex=createVisibleBeatIndex(score.measures,measureIndex,measureOrder,score.totalTicks);
  return {timelineAxis:createTimelineAxis(score),displayNotes,onsets:onsetTicks(score),lanes:eventLanes({notes:displayNotes}),sourceIndex,displayIndex,
    measureIndex,pedalIndex,beatIndex,regionIndex,measureById,measureOrder,sourceMeasureById,sourceNoteById,sourceNoteOrder,displayById};
}

/** Cache beat records only for measures touched by the latest viewport query.
 * The musical positions and labels match the former full-score beat index.
 */
function createVisibleBeatIndex(measures,measureIndex,measureOrder,totalTicks) {
  const cache=new Map();
  const end={id:'end',startTick:totalTicks,durationTick:0,bar:true,label:'终点'};
  let peakCachedBeats=0;
  const query=(low,high)=>{
    if(!Number.isFinite(low)||!Number.isFinite(high)||high<low)return [];
    const visible=measureIndex.query(low,high),keep=new Set(),result=[];
    for(const measure of visible){
      keep.add(measure.id);
      let beats=cache.get(measure.id);
      if(!beats){
        const step=3840/measure.timeSignature.denominator;
        if(!Number.isFinite(step)||step<=0)throw new RangeError('Invalid measure beat interval.');
        beats=[];
        const count=Math.ceil(measure.durationTick/step);
        for(let i=0;i<count;i++){
          const startTick=measure.startTick+i*step;
          beats.push({id:'beat:'+startTick,startTick,durationTick:0,bar:i===0,
            label:i===0?`${measureOrder.get(measure.id)+1} 小节 · ${measure.timeSignature.numerator}/${measure.timeSignature.denominator}`:String(i+1)});
        }
        cache.set(measure.id,beats);
      }
      for(const beat of beats)if(beat.startTick>=low&&beat.startTick<=high)result.push(beat);
    }
    for(const id of cache.keys())if(!keep.has(id))cache.delete(id);
    let count=0;for(const beats of cache.values())count+=beats.length;
    peakCachedBeats=Math.max(peakCachedBeats,count);
    if(low<=totalTicks&&high>=totalTicks)result.push(end);
    return result;
  };
  return {query,getStats:()=>({measures:measures.length,cachedMeasures:cache.size,
    cachedBeats:[...cache.values()].reduce((n,beats)=>n+beats.length,0),peakCachedBeats})};
}

/** Per-score visual divisions. Only visible markers have controls or DOM nodes. */
function createSectionMarkers({container,getViewport,onScroll,onDragStart,onChange,
  document:ownerDocument=globalThis.document,window:ownerWindow=globalThis.window,
  requestFrame,cancelFrame}={}){
  const controls=new Map();
  let markers=[],index=createIntervalIndex([]),dirty=false,activeId=null,serial=0,view;
  const viewport=()=>view??getViewport();
  const snapshot=()=>markers.map(marker=>({...marker}));
  const notify=()=>onChange?.(snapshot());
  const normalize=(value,id)=>({
    id,
    tick:Number.isFinite(value?.tick)?Math.max(0,Math.min(getViewport().totalTicks,value.tick)):getViewport().viewTick,
    handleX:Number.isFinite(value?.handleX)?Math.max(0,Math.min(1,value.handleX)):.5,
    name:typeof value?.name==='string'&&value.name.trim()?value.name.trim().slice(0,80):'分段标记',
    color:typeof value?.color==='string'&&/^#[0-9a-f]{6}$/i.test(value.color)?value.color.toLowerCase():'#ffffff',
  });
  function refreshIndex(){
    if(!dirty)return;
    index=createIntervalIndex(markers,marker=>marker.tick,marker=>marker.tick);
    dirty=false;
  }
  function removeControl(id){
    const entry=controls.get(id);
    if(!entry)return;
    entry.control.dispose();entry.line.remove();entry.handle.remove();controls.delete(id);
    if(activeId===id)activeId=null;
  }
  function appearance(entry,marker){
    entry.handle.textContent=marker.name;
    entry.handle.title=marker.name+' · 拖动调整位置，可在分段标记面板编辑';
    entry.handle.setAttribute('aria-label',marker.name+'，分段标记，上下调整时间，左右移动手柄');
    entry.line.style.background=marker.color;
    entry.handle.style.setProperty('--marker-color',marker.color);
  }
  function createControl(marker){
    const line=ownerDocument.createElement('div'),handle=ownerDocument.createElement('button');
    line.className='checkpoint-line section-marker-line';
    handle.className='checkpoint-handle section-marker-handle';
    handle.type='button';handle.dataset.markerId=marker.id;
    container.append(line,handle);
    const entry={line,handle};
    entry.control=createCheckpointControl({container,line,handle,getViewport:viewport,onScroll,
      onDragStart:event=>{activeId=marker.id;onDragStart?.(event);},
      onChange:(state,reason)=>{
        if(reason==='restore'||reason==='score-change')return;
        dirty ||= marker.tick!==state.tick;
        marker.tick=state.tick;marker.handleX=state.handleX;
        notify();
      },window:ownerWindow,document:ownerDocument,requestFrame,cancelFrame});
    const finish=()=>{if(activeId===marker.id)activeId=null;};
    for(const event of ['pointerup','pointercancel','lostpointercapture','keyup','blur'])handle.addEventListener(event,finish);
    entry.control.restore({enabled:true,tick:marker.tick,handleX:marker.handleX});
    appearance(entry,marker);
    controls.set(marker.id,entry);
    return entry;
  }
  function update(){
    if(!markers.length&&!controls.size)return;
    view=getViewport();
    try{
      refreshIndex();
      const position=view.tickToPosition??(tick=>tick),inverse=view.positionToTick??(tick=>tick);
      const anchor=view.anchorY??view.height;
      const low=view.pixelsPerTick>0?inverse(position(view.viewTick)-(view.height-anchor)/view.pixelsPerTick):view.viewTick;
      const high=view.pixelsPerTick>0?inverse(position(view.viewTick)+anchor/view.pixelsPerTick):view.viewTick;
      const visible=index.query(low,high),keep=new Set(visible.map(marker=>marker.id));
      if(activeId)keep.add(activeId);
      for(const [id,entry]of controls){
        if(ownerDocument.activeElement===entry.handle)keep.add(id);
        if(!keep.has(id))removeControl(id);
      }
      for(const marker of visible)(controls.get(marker.id)??createControl(marker)).control.update();
      if(activeId&&!visible.some(marker=>marker.id===activeId))controls.get(activeId)?.control.update();
    }finally{view=undefined;}
  }
  function cancel(){for(const entry of controls.values())entry.control.cancel();activeId=null;}
  return {
    getState:snapshot,update,cancel,
    restore(saved){
      cancel();for(const id of controls.keys())removeControl(id);
      const ids=new Set();
      markers=Array.isArray(saved)?saved.filter(item=>{
        if(!item||typeof item.id!=='string'||!item.id||item.id.length>128||ids.has(item.id))return false;
        ids.add(item.id);return true;
      }).map(item=>normalize(item,item.id)):[];
      dirty=true;update();return snapshot();
    },
    add(){
      let id;do{id='section-'+Date.now().toString(36)+'-'+(++serial);}while(markers.some(marker=>marker.id===id));
      const v=getViewport(),position=v.tickToPosition??(t=>t);
      const close=markers.filter(m=>Math.abs(position(m.tick)-position(v.viewTick))*v.pixelsPerTick<48);
      // Offset only the handle. Musical position stays exactly at the strike line.
      const choices=[.8,.2,.98,.02,.65,.35,.5],distance=x=>Math.min(...close.map(m=>Math.abs(x-m.handleX)));
      const handleX=choices.find(x=>distance(x)*Math.max(1,v.width-90)>110)??
        choices.reduce((a,b)=>distance(b)>distance(a)?b:a);
      const names=new Set(markers.map(m=>m.name));
      let count=markers.length+1;
      while(names.has('分段 '+count))count++;
      const marker=normalize({tick:v.viewTick,handleX,name:'分段 '+count},id);
      markers.push(marker);dirty=true;update();notify();return {...marker};
    },
    edit(id,changes){
      const marker=markers.find(item=>item.id===id);if(!marker)return;
      const next=normalize({...marker,...changes},id);
      dirty ||= next.tick!==marker.tick;
      Object.assign(marker,next);
      const entry=controls.get(id);
      if(entry){entry.control.restore({enabled:true,tick:marker.tick,handleX:marker.handleX});appearance(entry,marker);}
      update();notify();return {...marker};
    },
    remove(id){
      const at=markers.findIndex(marker=>marker.id===id);if(at<0)return;
      removeControl(id);markers.splice(at,1);dirty=true;update();notify();
    },
    getDiagnostics:()=>({markers:markers.length,visibleControls:controls.size,index:index.getStats()}),
  };
}

// An interval query only tells us what is down *now*. A short strike may
// begin and end between frames. Read the sorted physical notes exactly once
// per play, independently of the held keys, keyboard DOM and effect theme.
export function createStrikeCursor(){
  const hits=Array(109).fill(null);
  let notes=[],next=0;
  function begin(sorted,from){
    hits.fill(null);
    notes=sorted;
    let lo=0,hi=notes.length;
    while(lo<hi){
      const i=(lo+hi)>>>1;
      if(notes[i].startTick<from)lo=i+1;else hi=i;
    }
    next=lo;
  }
  function read(to,oldest){
    hits.fill(null);
    if(next>=notes.length||notes[next].startTick>to)return hits;
    const limit=oldest();
    // One key can show one attack in a frame. Prefer its latest onset and
    // never play a backlog of old flashes after a long event-loop stall.
    while(next<notes.length&&notes[next].startTick<=to){
      const n=notes[next++];
      if(n.startTick>=limit||n.startTick+n.durationTick>to)hits[n.pitch]=n;
    }
    return hits;
  }
  return {begin,read,clear:()=>begin([],0)};
}

export {createSeekControl,createDraggableControl,createCheckpointControl,createRollControl,createRollMotion,reconcileRollChildren,compileScoreView,createSectionMarkers};

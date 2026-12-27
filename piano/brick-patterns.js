// Each hand is analysed independently. All ranges are half-open; a sustained
// note belongs to the block in which it starts and is never cloned or retimed.
(function (root) {
  'use strict';

  function lowerBound(list, tick, value) {
    let lo = 0, hi = list.length;
    while (lo < hi) {
      const mid = (lo + hi) >>> 1;
      if (value(list[mid]) < tick) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  }

  function analyze({notes = [], bars = [], end, ppq = 960, hand = 'R', cuts = [], boxes = []}) {
    if (!(Number.isFinite(end) && end > 0)) return [];
    if (!(Number.isFinite(ppq) && ppq > 0)) ppq = 960;
    const byStart = n => n.start;
    const score = notes.filter(n => n && n.start >= 0 && n.start < end &&
      Number.isFinite(n.start) && Number.isFinite(n.end) && Number.isFinite(n.pitch))
      .sort((a,b) => a.start-b.start || a.pitch-b.pitch || a.end-b.end);
    const between = t => Number.isFinite(t) && t > 0 && t < end;
    const ordered = values => [...new Set(values.filter(between))].sort((a,b) => a-b);
    const boundaries = ordered(cuts);
    const cutSet = new Set(boundaries);
    const measures = ordered(bars);
    if (!bars.length) {
      for (let t = 4*ppq; t < end; t += 4*ppq) measures.push(t);
    }

    // Compare rhythms at 1/24 of a quarter note. Keep original ticks for playback.
    // A melodic step is a pitch interval, so a single transposition preserves
    // the entire signature, including simultaneous pitches in a chord.
    const q = ticks => Math.round(ticks * 24 / ppq);
    const duration = score.map(n => Math.max(1, q(n.end - n.start)));
    const step = score.map((n,i) => i ? [q(n.start - score[i-1].start),
      n.pitch - score[i-1].pitch, duration[i]].join(',') : '');
    function block(start, finish, locked = false) {
      const i = lowerBound(score, start, byStart), j = lowerBound(score, finish, byStart);
      const pitch = i < j ? score[i].pitch : 0;
      const shape = i === j ? '' : [q(finish-start), q(score[i].start-start),
        duration[i], step.slice(i+1,j).join(';')].join('/');
      return {start, end:finish, i, j, pitch, shape, locked};
    }

    // Keep the most recent box if selections overlap. A later cut can subdivide
    // that box, but neither auto-detection nor a matching copy may cross a cut.
    const explicit = [];
    for (const box of boxes) {
      if (!box || !Number.isFinite(box.start) || !Number.isFinite(box.end)) continue;
      const a = Math.max(0,box.start), b = Math.min(end,box.end);
      if (a >= b) continue;
      let at = lowerBound(explicit,a,byStart);
      if (at && explicit[at-1].end > a) at--;
      const to = lowerBound(explicit,b,byStart);
      explicit.splice(at,to-at,{start:a,end:b});
    }
    let reserved = [];
    for (const box of explicit) {
      let a = box.start;
      for (let k = lowerBound(boundaries,a,x => x); boundaries[k] < box.end; k++) {
        const b = boundaries[k];
        if (b > a) reserved.push(block(a,b,true));
        a = b;
      }
      reserved.push(block(a,box.end,true));
    }

    // Search arbitrary (even off-bar) selections by interval sequence. A prefix
    // table avoids quadratic rescanning on long repeated ostinatos.
    const seen = new Set();
    const templates = reserved.slice().sort((a,b) => (b.end-b.start)-(a.end-a.start));
    for (const src of templates) {
      if (!src.shape || seen.has(src.shape)) continue;
      seen.add(src.shape);
      const span = src.end-src.start, lead = score[src.i].start-src.start;
      const len = src.j-src.i;
      const pat = step.slice(src.i+1,src.j), fail = new Int32Array(pat.length);
      for (let r=1, m=0; r<pat.length; r++) {
        while (m && pat[r] !== pat[m]) m = fail[m-1];
        if (pat[r] === pat[m]) m++;
        fail[r] = m;
      }
      let taken = 0, ci = 0, previousEnd = 0;
      const copies = [];
      for (let r=0, m=0; r<score.length; r++) {
        if (pat.length) {
          while (m && step[r] !== pat[m]) m = fail[m-1];
          if (step[r] === pat[m]) m++;
          if (m < pat.length) continue;
          m = fail[m-1];
        }
        const i = r+1-len;
        if (duration[i] !== duration[src.i]) continue;
        const a = score[i].start-lead, b = a+span;
        if (a < previousEnd || b > end || score[r].start >= b ||
            (i > 0 && score[i-1].start >= a) || (r+1 < score.length && score[r+1].start < b)) continue;
        while (taken < reserved.length && reserved[taken].end <= a) taken++;
        while (ci < boundaries.length && boundaries[ci] <= a) ci++;
        if ((taken < reserved.length && reserved[taken].start < b) || boundaries[ci] < b) continue;
        copies.push(block(a,b,true));
        previousEnd = b;
      }
      if (copies.length) reserved = reserved.concat(copies).sort((a,b) => a.start-b.start);
    }

    // Split the remaining space on bar lines. Never swallow a silent bar or
    // merge through a user selection when looking for multi-bar phrases.
    const ticks = [0,...ordered([...measures,...boundaries]),end];
    const slots = [];
    let cursor = 0, ti = 0, bi = 0;
    while (cursor < end) {
      while (ticks[ti] <= cursor) ti++;
      const next = reserved[bi];
      if (next && next.start === cursor) {
        slots.push(next);
        bi++;
        cursor = next.end;
      } else {
        const b = next ? Math.min(next.start,ticks[ti]) : ticks[ti];
        slots.push(block(cursor,b));
        cursor = b;
      }
    }

    const kinds = new Map();
    for (const s of slots) {
      if (!kinds.has(s.shape)) kinds.set(s.shape,kinds.size);
      s.kind = kinds.get(s.shape);
    }
    const used = new Uint8Array(slots.length), merged = new Map();
    // Prefer AB / AB to ABAB / ABAB, even if the second AB is transposed.
    function hasPeriod(i,n) {
      for (let p=1; p*2<=n; p++) {
        const shift = slots[i+p].pitch - slots[i].pitch;
        let k=p;
        for (; k<n; k++) {
          const a=slots[i+k-p], b=slots[i+k];
          if (a.kind !== b.kind || (p>1 && b.pitch-a.pitch !== shift)) break;
        }
        if (k===n) return true;
      }
      return false;
    }
    for (let n=Math.min(12,Math.floor(slots.length/2)); n>=2; n--) {
      const windows = new Map();
      for (let i=0; i+n<=slots.length; i++) {
        let key = '', k=0;
        for (; k<n; k++) {
          const s = slots[i+k];
          if (used[i+k] || s.locked || !s.shape || (k && cutSet.has(s.start))) break;
          key += s.kind + ':' + (s.pitch-slots[i].pitch) + '/';
        }
        if (k<n) continue;
        const matches = windows.get(key);
        if (matches) matches.push(i);
        else windows.set(key,[i]);
      }
      for (const candidates of windows.values()) {
        if (candidates.length < 2 || hasPeriod(candidates[0],n)) continue;
        const chosen = [];
        let until = 0;
        for (const i of candidates) {
          if (i < until || used.subarray(i,i+n).includes(1)) continue;
          chosen.push(i);
          until = i+n;
        }
        if (chosen.length < 2) continue;
        for (const i of chosen) {
          used.fill(1,i,i+n);
          merged.set(i,block(slots[i].start,slots[i+n-1].end));
        }
      }
    }

    // A subdivision must explain at least half the bar with repeated figures.
    // Do not split sustained chords or a plain run into single-note fragments.
    function subdivide(s) {
      const width = s.end-s.start;
      const limit = Math.min(8, Math.floor(width/ppq), Math.floor((s.j-s.i)/2));
      if (s.locked || limit < 2) return [s];
      let best = [s], bestScore = 0;
      for (let n=2; n<=limit; n++) {
        if (width%n) continue;
        const parts = [], counts = new Map();
        for (let k=0; k<n; k++) {
          const p = block(s.start + k*width/n,s.start + (k+1)*width/n);
          parts.push(p);
          if (p.j-p.i>=2 && score[p.i].start !== score[p.j-1].start)
            counts.set(p.shape,(counts.get(p.shape)||0)+1);
        }
        const repeats = parts.map(p => counts.get(p.shape)>=2);
        const coverage = repeats.filter(Boolean).length/n;
        if (coverage < .5) continue;
        if (coverage===1 && new Set(parts.map(p => p.shape)).size===1) {
          const movement = score[s.i+1].pitch-score[s.i].pitch;
          let run = movement !== 0;
          for (let k=s.i+1; run && k<s.j; k++)
            run = score[k].pitch-score[k-1].pitch === movement;
          if (run) continue;
        }
        const value = coverage + .001*n/counts.size - .00001*n;
        if (value <= bestScore) continue;
        bestScore = value;
        best = [];
        for (let k=0; k<n;) {
          let m=k+1;
          if (!repeats[k]) while (m<n && !repeats[m]) m++;
          best.push(m===k+1 ? parts[k] : block(parts[k].start,parts[m-1].end));
          k=m;
        }
      }
      return best;
    }
    const segments = [];
    for (let i=0; i<slots.length; i++) {
      if (merged.has(i)) segments.push(merged.get(i));
      else if (!used[i]) segments.push(...subdivide(slots[i]));
    }

    // Stable compact UI ids; grouping always compares full musical signatures.
    const groups = new Map(), names = new Set();
    return segments.map(s => {
      const key = s.shape || 'rest.'+s.start;
      let g = groups.get(key);
      if (!g) {
        let id = 0;
        for (let k=0;k<key.length;k++) id = (Math.imul(id,31)+key.charCodeAt(k))>>>0;
        let name = hand+'-'+id.toString(36);
        while (names.has(name)) name += '_';
        names.add(name);
        g = {name,pitch:s.pitch,count:0,ordinal:0};
        groups.set(key,g);
      }
      g.count++;
      return {s,g};
    }).map(({s,g}) => ({
      start:s.start, end:s.end, group:g.name, shift:s.pitch-g.pitch, count:g.count,
      ordinal:++g.ordinal, notes:score.slice(s.i,s.j)
    }));
  }
  root.BrickPatterns = Object.freeze({analyze});
})(typeof window !== 'undefined' ? window : globalThis);

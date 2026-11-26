import { page, esc, C, A, timeline, reelBackdrop, SPIN_CSS, outro } from '../src/brand.js';

// "No tech talk" — one tech word explained with an everyday object. 3 short lines, then the outro.
export default {
  name: 'explainer-reel',
  kind: 'video',
  size: { w: 1080, h: 1920 },
  duration: 13,
  igPostType: 'post',
  example: {
    term: 'SEO',
    object: '🥐',
    hook: 'SEO explained with a croissant.',
    lines: [
      'You’re the best bakery in town… in a back street.',
      'SEO is the sign on the main street: croissants this way.',
      'Say what you do, where you are, and load fast on a phone.'
    ],
    closing: 'No tech talk. That’s the whole thing.'
  },
  // Voice-over: the hook, each line and the closing are read out; the texts follow the voice.
  voice: (f) => [f.hook, ...f.lines.slice(0, 3), f.closing],
  build(f) {
    const D = f._duration || this.duration;
    const tl = timeline(D);
    const lines = f.lines.slice(0, 3);
    // Times: from the voice-over when there is one, otherwise the fixed rhythm.
    const vo = f._vo;
    const hookAt = vo ? vo[0].start : 0.4, hookEnd = vo ? vo[1].start - 0.15 : 3.2;
    const lineAt = (i) => (vo ? vo[i + 1].start : 3.4 + i * 2.6);
    const lineEnd = (i) => (vo ? vo[i + 2].start - 0.15 : 3.4 + i * 2.6 + 2.5);
    const outroAt = vo ? vo.at(-1).start - 0.25 : 11.1;
    const steps = lines
      .map((l, i) => `<div class="abs" data-maxh="420" style="left:90px;right:90px;top:1180px;height:420px;display:flex;align-items:center;justify-content:center;text-align:center;font-weight:700;font-size:64px;line-height:1.15;${tl.show(lineAt(i), lineEnd(i))}">${esc(l)}</div>`)
      .join('');
    const bobKeys = [];
    for (let t = 0, k = 0; t < D; t += 1.5, k++) bobKeys.push([t, `transform:translateY(${k % 2 ? -30 : 0}px) rotate(${k % 2 ? 6 : -6}deg)`]);
    bobKeys.push([D, 'transform:translateY(0) rotate(-6deg)']);
    const bob = tl.keys(bobKeys);
    const body = `
<img src="${A.blobTop}" class="abs wv-top" style="left:0;top:0;width:1080px">
<img src="${A.blobBottom}" class="abs wv-bot" style="left:0;bottom:0;width:1080px">
${reelBackdrop(70)}
<div class="abs" style="left:0;right:0;top:300px;display:flex;justify-content:center;${tl.show(0.1, outroAt - 0.2, { dy: 0 })}">
  <div style="background:${C.cream};color:${C.dark};border-radius:999px;padding:14px 34px;font-weight:700;font-size:36px">${esc(f.tag || 'Zéro jargon')} · ${esc(f.term)}</div>
</div>
<div class="abs" style="left:0;right:0;top:440px;display:flex;justify-content:center;${tl.show(0.2, outroAt - 0.2, { dy: 80, scale: 0.4 })}">
  <div style="position:relative;width:520px;height:520px;display:flex;align-items:center;justify-content:center">
    <img src="${A.mascot}" style="position:absolute;inset:0;width:100%;height:100%;opacity:.55">
    <div style="font-size:300px;line-height:1;${bob}">${esc(f.object)}</div>
  </div>
</div>
<div class="abs display" style="left:80px;right:80px;top:1180px;height:420px;display:flex;align-items:center;justify-content:center;text-align:center;font-size:96px;${tl.show(hookAt, hookEnd)}">${esc(f.hook)}</div>
${steps}
${outro(tl, outroAt, f.closing, D)}`;
    return page({ ...this.size, bg: C.primary, body, css: SPIN_CSS + tl.css });
  }
};

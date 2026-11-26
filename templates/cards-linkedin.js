import { page, esc, C, A } from '../src/brand.js';

// 1:1 post — title + 3 tilted numbered cards (services-section style).
export default {
  name: 'cards-linkedin',
  kind: 'image',
  size: { w: 1080, h: 1080 },
  igPostType: 'post',
  example: {
    title: 'You run it.\nWe help it grow.',
    cards: [
      { title: 'Web design & development', body: 'So people find you, and choose you.' },
      { title: 'AI consulting', body: 'So the boring tasks stop being yours.' },
      { title: 'Mobile app', body: 'So your clients come back to you, not someone else.' }
    ],
    footer: 'Clear prices · No tech talk · No stress'
  },
  build(f) {
    // Website "Ce que nous faisons" style: cream background, blue uppercase title, tilted cards in the brand blues.
    const tilts = [-2, 1.5, -1];
    const bgs = [C.primary, C.dark, C.violet];
    const cards = f.cards
      .slice(0, 3)
      .map((c, i) => `<div class="abs" style="left:90px;top:${330 + i * 215}px;width:900px;height:188px;background:${bgs[i]};color:${C.cream};border-radius:30px;padding:30px 44px;overflow:hidden;transform:rotate(${tilts[i]}deg);box-shadow:0 22px 44px -26px rgba(70,111,248,.6);display:flex;align-items:center;gap:34px">
  <img src="${A.mascotCream}" class="abs" style="right:30px;top:26px;width:70px;opacity:.55">
  <div class="display" style="font-size:96px;line-height:1;flex-shrink:0">${String(i + 1).padStart(2, '0')}</div>
  <div style="position:relative;display:flex;flex-direction:column;gap:6px;max-width:640px"><div style="font-weight:700;font-size:42px;line-height:1.1">${esc(c.title)}</div><div style="font-weight:400;font-size:28px;line-height:1.3">${esc(c.body)}</div></div>
</div>`)
      .join('');
    const body = `
<div class="abs display" data-maxh="210" style="left:60px;top:80px;width:960px;text-align:center;font-size:76px;white-space:pre-line;color:${C.dark}">${esc(f.title)}</div>
${cards}
<img src="${A.logoBlue}" class="abs" style="left:90px;bottom:40px;width:120px">
<div class="abs" style="right:90px;bottom:52px;font-style:italic;font-weight:600;font-size:26px;color:${C.dark}">${esc(f.footer)}</div>`;
    return page({ ...this.size, bg: C.cream, body });
  }
};

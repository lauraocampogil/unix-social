import { page, flowerTag, badge, arrowBadge, esc, C, A } from '../src/brand.js';

// 4:5 carousel — cover on the blue pattern, one tilted card per point, CTA slide.
// A #CEDAFF mascot is split across slide edges so the carousel reads as one strip.
const W = 1080, H = 1350;
const edge = (side) =>
  `<img src="${A.mascot}" class="abs" style="left:${side === 'right' ? W - 160 : -160}px;top:1110px;width:320px">`;

export default {
  name: 'signs-carousel',
  kind: 'carousel',
  size: { w: W, h: H },
  igPostType: 'post',
  example: {
    cover: { title: '3 signs your website is losing you clients', sub: 'And how to fix each one.', swipe: 'Swipe' },
    section: 'Website check',
    items: [
      { title: 'It’s hard to use on a phone.', body: 'Most people look you up on their phone. If they need to zoom in to read your prices, they leave.', fix: 'The fix: design for the phone first' },
      { title: 'Nobody can find it.', body: 'When someone searches for what you do on Google or asks ChatGPT, your name should come up. If it doesn’t, they pick someone else.', fix: 'The fix: say clearly what you do and where' },
      { title: 'There’s no clear next step.', body: 'In a few seconds, visitors should know how to book, call or ask for a price. One clear button beats ten links.', fix: 'The fix: one obvious button on every page' }
    ],
    cta: { title: 'Recognised one?', body: 'We fix that. Clear prices, no tech talk, no stress.', button: 'unixcreativestudio.com', note: 'Not sure? Take the 3-question quiz. No call needed.' }
  },
  build(f) {
    const total = f.items.length + 2;
    const slides = [];
    slides.push(page({ w: W, h: H, bg: C.primary, body: `
<img src="${A.blobTop}" class="abs wv-top" style="left:-60px;top:-90px;width:1200px">
<img src="${A.blobBottom}" class="abs wv-bot" style="left:-60px;bottom:-60px;width:1200px">
<img src="${A.logoCream}" class="abs" style="left:440px;top:64px;width:200px">
<div class="abs" style="left:70px;top:430px;width:940px;display:flex;flex-direction:column;align-items:center;gap:28px;text-align:center">
  <div class="display" style="font-size:108px">${esc(f.cover.title)}</div>
  <div style="font-weight:500;font-size:42px">${esc(f.cover.sub)}</div>
</div>
<div class="abs" style="right:70px;bottom:70px;display:flex;align-items:center;gap:18px"><span style="font-weight:700;font-size:34px">${esc(f.cover.swipe || 'Swipe')}</span>${arrowBadge(A.badgeCream, 'right', C.dark, 110)}</div>`}));

    // Item slides: like the "Ce que nous faisons" cards on the website — cream section, flower label,
    // tilted cards in the three brand blues, big number, flower in the corner.
    const cardBg = [C.primary, C.dark, C.violet];
    f.items.forEach((it, i) => {
      const tilt = i % 2 ? 2.5 : -2.5;
      const bg = cardBg[i % 3];
      slides.push(page({ w: W, h: H, bg: C.cream, body: `
<div class="abs" style="left:90px;top:96px">${flowerTag(f.section, C.dark, 38)}</div>
<div class="abs" style="left:110px;top:230px;width:860px;height:900px;background:${bg};border-radius:36px;padding:64px 60px;overflow:hidden;transform:rotate(${tilt}deg);box-shadow:0 30px 60px -30px rgba(70,111,248,.55);display:flex;flex-direction:column;align-items:flex-start;color:${C.cream}">
  <img src="${A.mascotCream}" class="abs" style="right:52px;top:52px;width:120px;opacity:.55">
  <div class="display" style="font-size:200px;line-height:.85">${String(i + 1).padStart(2, '0')}</div>
  <div style="margin-top:auto;font-weight:700;font-size:68px;line-height:1.05;max-width:740px">${esc(it.title)}</div>
  <div style="margin-top:24px;font-weight:400;font-size:38px;line-height:1.35;max-width:720px">${esc(it.body)}</div>
  <div style="margin-top:36px;background:${C.cream};color:${bg};font-weight:700;font-size:32px;padding:16px 30px 20px;border-radius:40px">${esc(it.fix)}</div>
</div>
<img src="${A.logoBlue}" class="abs" style="left:90px;bottom:64px;width:150px">
<div class="abs" style="right:90px;bottom:84px;font-weight:700;font-size:30px;color:${C.dark}">${i + 2}/${total}</div>`}));
    });

    slides.push(page({ w: W, h: H, bg: C.dark, body: `
${edge('left')}
<img src="${A.blobBottom}" class="abs wv-bot" style="opacity:.55">
<img src="${A.logoCream}" class="abs" style="left:90px;top:80px;width:200px">
<div class="abs" style="left:90px;top:470px;width:800px;display:flex;flex-direction:column;align-items:flex-start;gap:30px">
  <div class="display" style="font-size:128px;line-height:.92">${esc(f.cta.title)}</div>
  <div style="font-weight:500;font-size:46px;line-height:1.3">${esc(f.cta.body)}</div>
  <div style="margin-top:10px;background:${C.cream};color:${C.dark};font-weight:700;font-size:40px;padding:22px 40px 26px;border-radius:40px">${esc(f.cta.button)}</div>
  <div style="font-style:italic;font-weight:600;font-size:34px;line-height:1.3;color:${C.mascot}">${esc(f.cta.note)}</div>
</div>
<div class="abs" style="right:90px;bottom:84px;font-weight:700;font-size:30px">${total}/${total}</div>`}));
    return slides;
  }
};

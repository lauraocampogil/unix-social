import { page, arrowBadge, flowerTag, esc, C, A } from '../src/brand.js';

// 4:5 carousel in the website style — wave cover, cream "Avant → Après" slides with tilted cards, blue CTA.
const W = 1080, H = 1350;

export default {
  name: 'before-after-carousel',
  kind: 'carousel',
  size: { w: W, h: H },
  igPostType: 'post',
  example: {
    cover: { tag: 'AI consulting', title: 'What can AI do for a small business?', sub: 'Three real examples. No robots, no tech talk.', swipe: 'Swipe' },
    labels: { item: 'Exemple', before: 'Avant', after: 'Après' },
    items: [
      { before: 'Answering the same questions all day.', after: 'An assistant on your website answers them, day and night, in your words.' },
      { before: 'Writing every quote by hand.', after: 'Your client fills in a short form. The quote is ready for you to check and send.' },
      { before: 'Copying info from emails into a spreadsheet.', after: 'The spreadsheet fills itself in. You just take a look.' }
    ],
    cta: { title: 'Start with one task.', body: 'We find your biggest time-waster and build the AI system that takes it off your plate.', button: 'unixcreativestudio.com', note: 'You don’t need to know anything about AI.' }
  },
  build(f) {
    const total = f.items.length + 2;
    const L = f.labels || { item: 'Exemple', before: 'Avant', after: 'Après' };
    const slides = [];
    // Cover: blue waves like the website hero, centred logo and uppercase title.
    slides.push(page({ w: W, h: H, bg: C.primary, body: `
<img src="${A.blobTop}" class="abs wv-top" style="left:-60px;top:-90px;width:1200px">
<img src="${A.blobBottom}" class="abs wv-bot" style="left:-60px;bottom:-60px;width:1200px">
<img src="${A.logoCream}" class="abs" style="left:440px;top:64px;width:200px">
<div class="abs" style="left:70px;top:400px;width:940px;display:flex;flex-direction:column;align-items:center;gap:28px;text-align:center">
  ${f.cover.tag ? `<div style="background:${C.cream};color:${C.dark};font-weight:700;font-size:32px;padding:12px 28px 14px;border-radius:40px">${esc(f.cover.tag)}</div>` : ''}
  <div class="display" data-maxh="460" style="font-size:108px">${esc(f.cover.title)}</div>
  <div style="font-weight:500;font-size:42px">${esc(f.cover.sub)}</div>
</div>
<div class="abs" style="right:70px;bottom:70px;display:flex;align-items:center;gap:18px"><span style="font-weight:700;font-size:34px">${esc(f.cover.swipe || 'Glissez')}</span>${arrowBadge(A.badgeCream, 'right', C.dark, 110)}</div>`}));

    // Example slides: cream section with flower label, "before" in blue text, "after" in a tilted brand card.
    const cardBg = [C.dark, C.violet, C.primary];
    f.items.forEach((it, i) => {
      const tilt = i % 2 ? 2.2 : -2.2;
      const bg = cardBg[i % 3];
      slides.push(page({ w: W, h: H, bg: C.cream, body: `
<div class="abs" style="left:90px;top:96px">${flowerTag(`${L.item} ${String(i + 1).padStart(2, '0')}`, C.dark, 38)}</div>
<div class="abs" style="left:90px;top:210px;width:900px;color:${C.dark};display:flex;flex-direction:column;gap:18px">
  <div style="font-weight:600;font-size:34px;opacity:.7;text-transform:uppercase;letter-spacing:.06em">${esc(L.before)}</div>
  <div data-maxh="270" style="font-weight:700;font-size:66px;line-height:1.08">${esc(it.before)}</div>
</div>
<div class="abs" style="left:110px;top:600px;width:860px;min-height:470px;background:${bg};border-radius:36px;padding:56px 56px 60px;overflow:hidden;transform:rotate(${tilt}deg);box-shadow:0 30px 60px -30px rgba(70,111,248,.55);display:flex;flex-direction:column;gap:22px;color:${C.cream}">
  <img src="${A.mascotCream}" class="abs" style="right:44px;top:44px;width:110px;opacity:.55">
  <div style="font-weight:600;font-size:34px;text-transform:uppercase;letter-spacing:.06em;opacity:.85">${esc(L.after)}</div>
  <div data-maxh="300" style="font-weight:700;font-size:58px;line-height:1.12;max-width:620px">${esc(it.after)}</div>
</div>
<img src="${A.logoBlue}" class="abs" style="left:90px;bottom:64px;width:150px">
<div class="abs" style="right:90px;bottom:84px;font-weight:700;font-size:30px;color:${C.dark}">${i + 2}/${total}</div>`}));
    });

    // CTA: deep blue with waves, like the website footer.
    slides.push(page({ w: W, h: H, bg: C.dark, body: `
<img src="${A.blobBottom}" class="abs wv-bot" style="opacity:.55">
<img src="${A.logoCream}" class="abs" style="left:90px;top:80px;width:200px">
<div class="abs" style="left:90px;top:440px;width:860px;display:flex;flex-direction:column;align-items:flex-start;gap:30px">
  <div class="display" data-maxh="420" style="font-size:124px;line-height:.92">${esc(f.cta.title)}</div>
  <div style="font-weight:500;font-size:44px;line-height:1.3;max-width:800px">${esc(f.cta.body)}</div>
  <div style="margin-top:10px;background:${C.cream};color:${C.dark};font-weight:700;font-size:40px;padding:22px 40px 26px;border-radius:40px">${esc(f.cta.button)}</div>
  <div style="font-style:italic;font-weight:600;font-size:34px;color:${C.mascot}">${esc(f.cta.note)}</div>
</div>
<div class="abs" style="right:90px;bottom:84px;font-weight:700;font-size:30px">${total}/${total}</div>`}));
    return slides;
  }
};

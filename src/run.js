// One pass: every "Approved" post in Notion → rendered → uploaded → scheduled in Postiz → "Scheduled".
import { rm } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { approvedPosts, markScheduled, markError, takenDays, brusselsDay, setPublishAt } from './notion.js';
import { upload, schedule, contentFor } from './postiz.js';
import { render, closeBrowser } from './render.js';

const REQUIRED = ['NOTION_TOKEN', 'NOTION_POSTS_DB', 'POSTIZ_URL', 'POSTIZ_API_KEY'];

const SLOT = process.env.DAILY_SLOT || '19:00'; // 1 post per day, Brussels time

// Brussels UTC offset for a given day ("+01:00" winter, "+02:00" summer).
function brusselsOffset(day) {
  const d = new Date(`${day}T12:00:00Z`);
  const local = new Date(d.toLocaleString('en-US', { timeZone: 'Europe/Brussels' }));
  const utc = new Date(d.toLocaleString('en-US', { timeZone: 'UTC' }));
  const h = Math.round((local - utc) / 3600000);
  return `+0${h}:00`;
}
const slotOn = (day) => new Date(`${day}T${SLOT}:00${brusselsOffset(day)}`);
const nextDay = (day) => new Date(new Date(`${day}T12:00:00Z`).getTime() + 86400000).toISOString().slice(0, 10);

// Never publish "now" because a date is in the past: a late approval goes to the next free day at 19:00.
function publishDate(publishAt, taken) {
  const soon = Date.now() + 10 * 60 * 1000;
  if (publishAt) {
    const d = new Date(publishAt.length === 10 ? slotOn(publishAt) : publishAt);
    if (d.getTime() > soon) return { iso: d.toISOString(), moved: false };
  }
  let day = brusselsDay(new Date().toISOString());
  while (taken.has(day) || slotOn(day).getTime() <= soon) day = nextDay(day);
  return { iso: slotOn(day).toISOString(), moved: true };
}

export async function runOnce() {
  const missing = REQUIRED.filter((k) => !process.env[k]);
  if (missing.length) throw new Error('Missing env vars: ' + missing.join(', '));

  const posts = await approvedPosts();
  console.log(`[run] ${posts.length} approved post(s)`);
  const taken = posts.length ? await takenDays(new Date().toISOString().slice(0, 10)) : new Set();
  for (const post of posts) {
    const dir = `out/${post.id}`;
    try {
      if (!post.template) throw new Error('No template selected');
      if (!post.platforms.length) throw new Error('No platform selected');
      let fields = {};
      if (post.fieldsRaw.trim()) {
        try { fields = JSON.parse(post.fieldsRaw); } catch (e) { throw new Error('Fields (JSON) is not valid JSON: ' + e.message); }
      }
      console.log(`[run] rendering "${post.title}" with ${post.template}`);
      if (post.broll?.length && !fields.clips) fields.brollTags = post.broll;
      fields._seed = post.id;
      const { kind, files, template } = await render(post.template, fields, dir, 'unix');
      const media = [];
      for (const f of files) media.push(await upload(f));
      const when = publishDate(post.publishAt, taken);
      taken.add(brusselsDay(when.iso));
      if (when.moved) { await setPublishAt(post.id, when.iso); console.log(`[run] date passée → déplacé au ${when.iso}`); }
      const res = await schedule({
        date: when.iso,
        caption: post.caption || post.title,
        hashtags: post.hashtags,
        media,
        platforms: post.platforms,
        kind,
        igPostType: template.igPostType
      });
      const ids = (Array.isArray(res) ? res : [res]).map((r) => r.postId || r.id || r.group).filter(Boolean).join(', ');
      await markScheduled(post.id, {
        postizIds: ids || JSON.stringify(res).slice(0, 500),
        preview: media[0]?.path,
        // TikTok drafts arrive without text: this is the caption + hashtags to paste in the app.
        tiktokText: post.platforms.includes('TikTok') ? contentFor('tiktok', post.caption || post.title, post.hashtags) : ''
      });
      console.log(`[run] ✓ scheduled "${post.title}"`);
    } catch (err) {
      console.error(`[run] ✗ "${post.title}":`, err.message);
      await markError(post.id, err.message).catch((e) => console.error('[run] could not write error to Notion', e.message));
    } finally {
      await rm(dir, { recursive: true, force: true });
    }
  }
  await closeBrowser();
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  runOnce().catch((e) => { console.error(e); process.exit(1); });
}

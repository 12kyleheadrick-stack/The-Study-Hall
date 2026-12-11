// Weekly scanner: pulls ONLY from channels.json via YouTube Data API v3.
// Output: public/videos.json — { generatedAt, topics: { <topicKey>: [ {videoId, url, title, channel, channelId, score, publishedAt} ] } }
// Never emits channel / search / playlist URLs. Every video is a direct watch URL.
// Requires secret: YT_API_KEY
import fs from 'node:fs';
const root = new URL('..', import.meta.url).pathname;
const channels = JSON.parse(fs.readFileSync(`${root}channels.json`, 'utf8')).channels;
const topics = JSON.parse(fs.readFileSync(`${root}topics.json`, 'utf8')).topics;
const KEY = process.env.YT_API_KEY;
if (!KEY) { console.error('Missing YT_API_KEY'); process.exit(1); }
const norm = s => s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
function score(title, queries) { const t = norm(title); let best = 0; for (const q of queries) { const qw = norm(q).split(' ').filter(Boolean); const hit = qw.filter(w => t.includes(w)).length; best = Math.max(best, hit / Math.max(1, qw.length)); } return best; }
async function searchChannel(channelId, q) { const u = new URL('https://www.googleapis.com/youtube/v3/search'); u.searchParams.set('part', 'snippet'); u.searchParams.set('channelId', channelId); u.searchParams.set('q', q); u.searchParams.set('type', 'video'); u.searchParams.set('maxResults', '10'); u.searchParams.set('order', 'relevance'); u.searchParams.set('key', KEY); const r = await fetch(u); if (!r.ok) throw new Error(`YouTube API ${r.status} for ${channelId} / ${q}`); const j = await r.json(); return (j.items || []).map(it => ({ videoId: it.id?.videoId, title: it.snippet?.title || '', channel: it.snippet?.channelTitle || '', publishedAt: it.snippet?.publishedAt || '' })).filter(v => v.videoId); }
const out = { generatedAt: new Date().toISOString(), topics: {} };
for (const topic of topics) { const seen = new Map(); for (const ch of channels) { if (ch.topics && ch.topics.length && !ch.topics.includes(topic.key)) continue; for (const q of topic.queries.slice(0, 2)) { const vids = await searchChannel(ch.channelId, q).catch(e => { console.warn(e.message); return []; }); for (const v of vids) { const s = score(v.title, topic.queries); if (s < 0.5) continue; if (!seen.has(v.videoId) || seen.get(v.videoId).score < s) { seen.set(v.videoId, { videoId: v.videoId, url: `https://www.youtube.com/watch?v=${v.videoId}`, title: v.title, channel: v.channel || ch.name, channelId: ch.channelId, score: Math.round(s * 100) / 100, publishedAt: v.publishedAt }); } } } } out.topics[topic.key] = [...seen.values()].sort((a, b) => b.score - a.score).slice(0, 3); console.log(topic.key, '->', out.topics[topic.key].map(v => `${v.channel}: ${v.title}`).join(' | ') || '(none - practice-only, no wrong video)'); }
fs.mkdirSync(`${root}public`, { recursive: true });
fs.writeFileSync(`${root}public/videos.json`, JSON.stringify(out, null, 2));
console.log('Wrote public/videos.json');

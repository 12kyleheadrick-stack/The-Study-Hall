# Video scanner — what it does and what YOU need to do

## What I built
- `channels.json` — the only channels the scanner pulls from. Edit to add/remove a channel (name + handle + channelId + which topics it covers).
- `topics.json` — each topic + the search phrases the scanner uses inside those channels.
- `scripts/fetch-videos.mjs` — runs the scan. It only uses the YouTube Data API, only inside those channels, and only keeps videos whose title actually matches the topic (score >= 0.5). It never emits channel / search / playlist URLs.
- `public/videos.json` — the scan output the planner reads. Topics with no match stay `[]` on purpose: the planner shows practice-only for those instead of a wrong video.
- `.github/workflows/update-videos.yml` — runs the scan every Monday 09:00 UTC + on demand.
- `.github/workflows/deploy.yml` — deploys the site on every push to main. Your old file was at the repo ROOT (`deploy-github-pages.yml`), which GitHub Actions never runs — that is why nothing deployed. The working copy is now in `.github/workflows/deploy.yml`.

## What YOU need to do (one-time, ~10 min)
1. Get a YouTube Data API v3 key: https://console.cloud.google.com/apis/library/youtube.googleapis.com — Enable — Credentials — Create API key. Restrict it to YouTube Data API v3.
2. In GitHub: repo — Settings — Secrets and variables — Actions — New repository secret — Name `YT_API_KEY`, value = that key.
3. Push this branch / merge to main. The deploy workflow builds + publishes. Then go to Actions — "Update videos (weekly scanner)" — Run workflow — check it goes green and `public/videos.json` gets a new commit.
4. (Optional) In the planner: Settings — Channels — pick which channels you prefer. The planner prefers your first picked channel when several scanned videos exist for a topic.
5. If you add a channel later: find its channelId (the `UC...` in its URL, or via YouTube Studio — Customization), add it to `channels.json`, then run the workflow manually.

## If the scanner finds nothing for a topic
That is intentional. The planner shows "No verified video yet — practice first" for that topic. Do NOT paste a search/channel link to fill it — paste only a direct `youtube.com/watch?v=...` link via "Use a different video", or wait for next Monday's scan.

## Adaptive ordering (no setup needed)
In the planner, open the "How confident are you?" check-in at the top of Today. Tap 1-5 for a topic, or "Still stuck". The schedule re-sorts so low-confidence / stuck / due-for-review topics come first, and adds a short review block when a topic is due. Marking a practice problem "Still stuck" does the same automatically.

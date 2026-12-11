# AI Smart Study Planner

Calc 1 algebra prep for Calc 2 - Dec 10 to Jan 8.

## Features
- Top progress bar: Xh done / Yh total + percent
- Weeks 1-5, chronological Dec 10 - Jan 8
- Videos (direct YouTube watch links only, verified IDs, exact-topic only — no cross-topic fallback. Topics with no video show practice-only)
- 18 practice problems, flashcards, optional mini quizzes
- Stopwatch + Break length + Take a Break
- Availability - Recommended = Remaining / Days Left
- Themes - collapsible Themes button with RGB wheel + hex + presets

## Saving
GitHub Pages version saves in your browser (localStorage). No shared database.

## Run locally
npm install
npm run dev

## Publish to GitHub Pages (do this once)
1. Go to github.com/new — create a repo (e.g. ai-smart-study-planner). Do NOT add a README (this zip already has one).
2. On the repo page: Add file > Upload files — drag in ALL files/folders from this zip (including the `.github` folder). Commit.
   - Or with git: `git clone <your-repo-url>`, copy these files in, `git add .`, `git commit -m "publish planner"`, `git push`.
3. Repo > Settings > Pages > Build and deployment > Source: **GitHub Actions**.
4. Push any change (or Actions > Deploy to GitHub Pages > Run workflow). Your site will be at `https://<your-username>.github.io/<repo-name>/`.

## Weekly video scanner (optional)
See VIDEO_SCANNER_README.md. You need a `YT_API_KEY` secret (YouTube Data API v3) for the Monday scan. Without it, the planner still works with the seed videos in `public/videos.json`.

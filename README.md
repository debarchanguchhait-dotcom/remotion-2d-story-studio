# Remotion 2D Story Studio

A 10-minute, 16:9, 1080p, 30fps animated-story starter built with React and Remotion.

## Included
- 12-scene sample story: The Last Lantern
- Simple vector-style 2D characters and scenery
- Scene transitions and gentle motion
- Story text overlays
- GitHub Actions cloud-render workflow

## Render from GitHub
1. Open the **Actions** tab.
2. Select **Render 10-minute story**.
3. Tap **Run workflow**.
4. When complete, download the **youtube-story-mp4** artifact.

This repository is public; do not upload private recordings or sensitive information. GitHub Actions quotas and billing rules apply.

## Run locally
Requires Node.js 20+ and a supported desktop environment:
```bash
npm install
npm run dev
npm run render
```

On Android, use Termux for editing and GitHub Actions for rendering. Browser preview and full Remotion rendering may not work reliably in Android/Termux.

## Customize
Edit `src/story.ts` to change the chapter titles, narration, colors and locations. Each chapter is 50 seconds; 12 chapters make 10 minutes. The current sample uses placeholder artwork. Replace it with original/licensed SVG or PNG assets and add recorded/licensed audio for a production-ready episode.

## Format
1920x1080, 30fps, 18,000 frames, 600 seconds.

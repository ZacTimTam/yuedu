# Yuedu 阅读

A static Chinese reader with twelve illustrated stories, including two five-chapter crime mysteries, HSK 3 selected by default, optional pinyin and English, tap-to-translate vocabulary and reading progress. Story and vocabulary audio is bundled. Device speech synthesis is a fallback if a recording fails to load. Progress stays in local browser storage for each origin.

## Run locally

Install Node.js 24 and run these commands from the project root.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Run `npm run build` to generate `dist/` and `npm run preview` to serve that build locally. Run `npm run offline` to create a separate self-contained `Yuedu.html` in the project root.

## Push to GitHub

Create an empty repository at https://github.com/new and leave the README, license and gitignore options unchecked.
If you extracted the source ZIP, run the following inside the extracted folder. Skip this block if you cloned the Git bundle.

```sh
git init -b main
git add .
git commit -m "Import Yuedu"
```

Replace YOUR-USERNAME and the repository name as needed. If you cloned a local bundle, run `git remote remove origin` first to disconnect the local file.

```sh
git remote add origin https://github.com/YOUR-USERNAME/yuedu.git
git push -u origin main
```

## Deploy through Cloudflare Pages

In Workers & Pages, create a Pages project using Git integration. Connect GitHub and select this repository. If you already used Direct Upload, create a new Git-connected Pages project.

| Setting | Value |
| --- | --- |
| Production branch | `main` |
| Framework preset | None |
| Root directory | Leave blank for repository root |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Environment variable | `NODE_VERSION=24` |

Save and deploy. Pushes to main trigger new production builds. No server, API key or database is required. Keep the same site address to retain access to existing browser progress.

## Browser checks

Install the Playwright Chromium browser with `npx playwright-core install chromium` or set `CHROMIUM_PATH` to your installed Chromium executable. Run `npm test` while the development server is running. Run `npm run test:offline` independently to build and exercise the standalone version with network access disabled.

## Mandarin audio

The MP3 files in `public/audio` contain synthetic speech generated with the [Huayan Mandarin voice](https://huggingface.co/rhasspy/piper-voices/tree/main/zh/zh_CN/huayan/medium). The browser requests a track for each chapter and loads vocabulary audio in small groups. The standalone HTML embeds both. `audio.json` maps chapter lines and pinyin to time offsets. Regenerate the affected tracks and timings when editing story text. Story speed is adjustable. Individual words play at a fixed practice speed.

After `npm run offline`, run `node audio-test.mjs` with the Chromium setup above. Set `TEST_URL` to test an HTTP deployment instead. The test disables device speech and checks playback, highlighting, stops, chapter changes, and both word controls.

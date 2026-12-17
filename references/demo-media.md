# Studio demo assets

The preview sheets use the three lyric cues in [Midnight Compile](../examples/sample-manifest-code-lofi.json). [The demo MP3](../docs/media/midnight-compile.mp3) is a 16-second synthesized instrumental at 96 BPM created for this example. The words are timed examples without recorded vocals.

The [Night Train cover](../docs/media/night-train.png) was generated for this project with the built-in image generation tool. The portrait is fictional.

## Image prompt

Single original square film photograph for an Indonesian indie night-pop single sleeve, NO typography or cover mock-up. A very memorable candid off-center but close to center side profile of a young adult Indonesian woman, age 26, short messy black bob with strands of hair blowing across her face, wearing large retro silver headphones and an intense vermilion red windbreaker high collar, sitting by a train window at blue hour, gaze outside to the right. Face at the center, enough room around for a vertical story crop, headphones fully visible. Urban Jakarta neon lights streaked by motion, soft imperfect glass reflections of the elevated rail and city, sharply focused cheekbone catching the last orange sun, teal cobalt shadows, saturated, tactile 35mm high-speed film with grain, expressive and authentic street editorial photography, moody intimate and real, halation, small flecks of window rain, cinematic available light, unretouched skin, no text, no symbols, no brands, no borders, no watermark.

## Rebuild the preview sheets

Run these commands from the repository root after installing Playwright and Chromium. Omit the IDs to render every layout. Use `--missing` to keep existing frames.

```bash
python scripts/render_style_previews.py vscode-cinema wrapped-story
python scripts/render_style_previews.py --offline
python scripts/validate_manifest.py --check-catalogs
```

The thumbnails in [docs/previews](../docs/previews) are Chromium screenshots. Each style uses its default theme from `scripts/render_variants.py`. Photo layouts use the same cover so differences in framing are easy to see. Remote font requests are disabled while capturing these stills, so font metrics can vary slightly on other machines.

Run `--offline` after changing either demo asset. This packages an 800 px JPEG preview and the audio in `docs/media/offline.js` so opening `docs/index.html` directly still supports canvas export and audio recording. The hosted editor loads the original files instead.

# The Town Where “No” Makes Your Neck Grow

A self-contained, browser-based 9:16 animated story preview built with HTML, CSS and JavaScript Canvas.

## Run it
1. Download and unzip the project.
2. Open `index.html` in a modern browser.
3. Tap **Play story**.
4. Allow browser speech if you want the built-in narration. Captions and animation work without it.

## Publish with GitHub Pages
1. Create a new GitHub repository.
2. Upload all four project files (`index.html`, `styles.css`, `script.js`, `README.md`) to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and `/ (root)`, then save.
6. GitHub will provide your public website link after deployment.

## Customize
- Story captions and narration: edit the `scenes` array near the top of `script.js`.
- Scene duration: change `const DUR = 6;` (seconds per scene).
- Visuals: edit the drawing functions and `sceneDraw()` in `script.js`.
- Layout and colors: edit `styles.css`.

## Important notes
- This is a coded animated interpretation / first version, not a pixel-for-pixel copy of the TikTok reference.
- It uses original procedural 2D graphics rather than downloaded copyrighted footage.
- Narration uses the browser's built-in text-to-speech voice. Voice availability and sound quality depend on the device/browser.
- To make a finished MP4, this project can be extended with frame/audio recording or rendered in a video editor. The current version is an interactive web animation preview.

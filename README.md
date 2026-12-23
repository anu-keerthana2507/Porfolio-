# Anukeerthana R — Personal Portfolio

A responsive personal portfolio built with plain HTML, CSS and vanilla JavaScript. The visual direction follows the supplied reference: dark background, blue/purple light, serif hero typography, rounded portrait treatment and subtle 3D motion.

## Files (all in the project root)

- `index.html` — page structure and resume-based content
- `style.css` — responsive styling and animations
- `main.js` — mobile navigation, scroll reveals, back-to-top and portrait tilt
- `profile-photo.jpg` — supplied profile photo
- `hero-bg.mp4` — supplied background video
- `resume.pdf` — PDF exported from the supplied resume document

There are no asset subfolders and no external JavaScript/CSS dependencies. Google Fonts are optional; system fallbacks are included.

## Run locally

1. Extract the ZIP.
2. Open this folder in VS Code.
3. Start a local server, for example with the VS Code Live Server extension.
4. Open `http://127.0.0.1:5500/` (or the local URL shown by your server).

You can also open `index.html` directly in a browser. A local server is recommended for consistent video playback.

## Resume

Both resume links use the relative path `./resume.pdf` and download the included PDF.

## Deploy

For Vercel, import this project and use the project root as the Root Directory. No build command or output directory is needed for this static site. After deployment, check that `/resume.pdf` opens/downloads as a PDF.

## Content accuracy

Portfolio text is based on the supplied resume. The project visual is an illustrative representation of the resume's Student Event Registration App UI/UX concept, not a claim that a live product or prototype is published. No project demo URL or additional qualification has been added.

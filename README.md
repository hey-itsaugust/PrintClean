# PrintClean

**Practical, print-ready designs without an account or watermark.**

Create event flyers, posters, certificates, checklists, and notices in your browser. Edit a template, adjust its colors and paper size, then print, save to PDF, or export a PNG.

[**Open the live editor →**](https://printclean.vercel.app/)

## Screenshots

![PrintClean editor with a sample birthday flyer](docs/screenshots/editor.jpg)

Live editor showing a sample template.

## What you can make

- Event flyers, garage sale signs, lost & found notices, bake sale posters and Wi-Fi signs
- Weekly schedules, checklists, meeting agendas and certificates
- A custom minimal poster from scratch

Choose from ten templates, eight palettes, four font pairings and custom colors. Ink-saver mode preserves a white background for economical printing. Your draft edits are stored in this browser.

## Export your design

1. Pick a template and edit its text in **Content**. Optional photos are processed in the browser; large files over 20 MB are rejected and accepted photos are resized for reliable draft storage.
2. Set **A4** or **US Letter**, then choose portrait or landscape. Check that no clipping warning is displayed. Shorten long text or use a different headline size or orientation if needed.
3. Choose **Print / Save PDF** to open your browser’s print dialog. Select the matching paper size and orientation, set margins to none where supported, enable background graphics and disable headers/footers. Use Save as PDF to create a PDF file, or choose your printer.
4. Choose **Download PNG** for a high-resolution raster export of the current poster. The filename includes the selected paper size and orientation.

Physical printers may have non-printable margins. For borderless designs, use a borderless-capable printer or scale to its printable area.

## Privacy and limitations

PrintClean has no application backend or account. Poster text and optional photos are processed in the browser and saved to that browser’s local storage; drafts do not sync across devices. The browser loads Tailwind CSS, Google Fonts and html2canvas from external CDNs, so loading the editor and exporting PNGs currently require access to those resources. A fully offline build is a future goal. Clearing browser storage, or using a restricted/private session, may remove your draft; export before leaving if the app warns that autosave failed.

## Run locally

Requires Python 3 (or any static file server).

```sh
git clone https://github.com/hey-itsaugust/PrintClean.git
cd PrintClean
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [http://127.0.0.1:8000](http://127.0.0.1:8000). No build step is required.

- `index.html` — workspace and accessible controls
- `styles.css` — paper geometry, typography and print styles
- `app.js` — templates, draft storage, rendering and exports
- `tests/printclean.test.cjs` — regression checks

### Test

With Node.js 22 or later:

```sh
node --test tests/printclean.test.cjs
```

The unit suite checks local draft recovery, all four paper/orientation combinations, overflow detection, image validation and storage failure. [GitHub Actions](https://github.com/hey-itsaugust/PrintClean/actions) also runs a Chromium smoke check against a local static server and keeps screenshots and attempted export samples as build artifacts. Browser-only checks include template switches, paper size, one-page PDFs, long text, autosave/reload and PNG download. Confirm actual results in the workflow before release.

To run the browser check locally, start the static server above, then run:

```sh
npm install --no-save --no-package-lock playwright@1.55.0
npx playwright install chromium
node tests/browser-smoke.cjs
```

## Roadmap

- Self-host production dependencies for more dependable offline use.
- Expand browser-based export tests and add verified sample screenshots/exports.
- Make saved layouts and reusable template drafts easier to manage.

Contributions and reproducible bug reports are welcome. [MIT license](LICENSE).

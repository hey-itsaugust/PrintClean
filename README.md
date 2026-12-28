# PrintClean

Make print-ready flyers, posters, certificates and notices in your browser. Free, open source, no account and no watermark.

**[Open PrintClean →](https://printclean.vercel.app/)** · [Download ZIP](https://github.com/hey-itsaugust/PrintClean/archive/refs/heads/main.zip)

![PrintClean editor with a sample birthday flyer](docs/screenshots/editor.jpg)

### What you can do

- Choose from 10 templates, 8 color palettes and 4 font pairings.
- Customize text, colors and photos; use ink-saver mode for economical printing.
- Print on A4 or US Letter, save as PDF or download a high-resolution PNG.

### Get started

1. Open the editor and pick a template.
2. Edit the content and choose your paper size and orientation. Check for clipping warnings.
3. Select **Print / Save PDF** or **Download PNG**.

Drafts and photos stay in your browser, not an application backend. Drafts do not sync between devices, and clearing browser storage can remove them. The editor uses external CDN resources, so it is not fully offline.

<details>
<summary>Printing tips and limitations</summary>

- Photos over 20 MB are rejected; accepted photos are resized in the browser for reliable draft storage.
- If content is clipped, shorten the text, adjust headline size or change orientation.
- In your browser's print dialog, select the matching paper size and orientation, set margins to none where supported, enable background graphics and disable headers/footers. Select **Save as PDF** or choose your printer.
- Physical printers may have non-printable margins. For borderless designs, use a borderless-capable printer or scale to its printable area.
- Tailwind CSS, Google Fonts and html2canvas load from external CDNs. Loading the editor and exporting PNGs currently require access to those resources.
- A restricted/private session may remove drafts. Export before leaving if the app reports that autosave failed.

</details>

<details>
<summary>Local setup, tests and developer notes</summary>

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

Contributions and reproducible bug reports are welcome.

</details>

[MIT License](LICENSE) · Built with AI assistance by [August](https://github.com/hey-itsaugust).


## Support August

This tool is free and open source, always. If you enjoy it, you can optionally buy August a flower.

<a href="https://www.buymeacoffee.com/itsaugust"><img src="./support-flower.svg" width="185" height="50" alt="Buy me a flower — support August"></a>

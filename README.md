# PrintClean

[Open PrintClean](https://printclean.vercel.app/) · [Report a bug](https://github.com/hey-itsaugust/PrintClean/issues)

Create a one-page poster, flyer, schedule, or certificate in your browser. Start with a template, edit the live preview, and print or export your design. No account or watermark.

## Make your first poster

1. Choose a layout under **Templates**. For a quick test, try **Garage Sale**.
2. Open **Content** and replace the sample headline, date, address, and item list. Add a photo if the template supports one.
3. Choose **A4** or **US Letter** and **Portrait** or **Landscape**. Certificate starts in landscape.
4. Use **Palette** to choose from eight color schemes or set your own background, accent, and text colors. Turn on **Ink Saver** for a white background.
5. Open **Style** to adjust the font pairing, headline size, border, and alignment. Check the preview for clipped text.
6. Choose **Download PNG** for an image or **Print / Save PDF** to open your browser’s print dialog.

> **Save a copy before switching templates.** PrintClean keeps one current draft. Selecting a template loads its sample content and replaces the previous text and photo.

## Templates

| Template | What to enter | Photo |
| --- | --- | --- |
| Garage Sale | Date, address, items, and payment details | Yes |
| Event / Birthday | Event name, venue, time, and RSVP details | Yes |
| Checklist | One task per line | No |
| Notice / Wi-Fi Sign | A short message or guest network details | No |
| Weekly Schedule | Day blocks separated by `---` | No |
| Lost & Found | Description, last known location, and contact details | Yes |
| Bake Sale | Menu, prices, and fundraiser details | Yes |
| Meeting Agenda | Meeting details and agenda items | No |
| Certificate | Recipient, achievement, date, and signature | No |
| Blank Minimal | A custom headline, short message, and footer | Yes |

### Weekly Schedule example

Put a vertical bar between the day and its first task. Add more tasks on separate lines. Start each new day after a line containing three hyphens.

```text
Monday | Maths practice
Read for 20 minutes
---
Tuesday | Science project
Pack sports kit
```

For **Certificate**, use the same vertical bar to separate the two signature fields, for example `Date: 12 June | Signed by: A. Patel`.

## Printing and export

- Match the print dialog’s paper size and orientation to the preview. Disable browser headers and footers. Check the page count before printing.
- To create a PDF, select **Save as PDF** in the print dialog where available. Enable background graphics if colors are missing.
- PNG export uses html2canvas at 2.5× scale. The file name follows `printclean-<template>-<paper>.png`.
- The canvas is one page. If content gets cut off, shorten the text, reduce the headline size, or change orientation.

## Privacy and local drafts

The editor stores the active design in this browser’s local storage under `printclean_draft_v1`. Photos are read locally with FileReader and saved as data URLs. The application has no backend for uploading designs or syncing them between devices.

The page requests Tailwind CSS, Google Fonts, and html2canvas from external providers. An internet connection is needed to load these resources reliably. The hosted site and a local copy have separate drafts.

On a shared device, clear the site’s stored data after exporting sensitive content. This deletes the draft. Keep real Wi-Fi credentials out of the source code and public examples.

## Run locally

You need Git, Python 3, and a modern browser. There is no package installation or build step.

```sh
git clone https://github.com/hey-itsaugust/PrintClean.git
cd PrintClean
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [localhost:8000](http://localhost:8000). On Windows, use `py -m http.server 8000 --bind 127.0.0.1` if the Python launcher is installed. Stop the server with Ctrl+C.

## Development and deployment

All application code lives in [index.html](./index.html). The page uses plain JavaScript, inline CSS, Tailwind CSS, Google Fonts, and html2canvas 1.4.1.

| To change | Start with |
| --- | --- |
| Templates, default content, and input fields | `TEMPLATES` and `renderDynamicFields()` |
| Colors and typography | `PALETTES` and the font pairing CSS rules |
| Layout and preview scaling | `renderPoster()` and `fitPreviewToViewport()` |
| Draft persistence | `saveState()` and `loadState()` |
| Print geometry and PNG output | `@media print`, `updatePrintPageRule()`, and `downloadPNG()` |

Vercel serves the static page from the repository root. For a fresh import, select **Other** as the framework preset, keep the repository root as the project directory, and leave the build command unset. No application environment variables are required. Check the Vercel status on each production commit to `main`, then open the live site to verify the change.

### Before submitting a change

- Edit a headline, reload the page, and check that the draft returns.
- Test a photo template, a weekly schedule, and a certificate in both orientations.
- Check A4 and US Letter in print preview. Confirm that the controls stay off the printed page.
- Open an exported PNG and compare the text, colors, and photo with the preview.
- Check a narrow phone layout and a desktop layout.

If a draft disappears, try a smaller photo and check whether browser storage is available. If PNG export fails, allow the CDN resources to load, refresh, or use **Print / Save PDF**. When reporting a problem, include your browser, device, template, paper settings, and steps to reproduce it. Remove private information from screenshots.

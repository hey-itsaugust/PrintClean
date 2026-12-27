const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const { mkdir } = require('node:fs/promises');
const { resolve } = require('node:path');

const origin = process.env.PRINTCLEAN_URL || 'http://127.0.0.1:8000';
const output = resolve('test-output');

async function assertPrintPdf(page, width, height, name) {
  const pdf = await page.pdf({ path: resolve(output, name), printBackground: true, preferCSSPageSize: true });
  const text = pdf.toString('latin1');
  const pages = text.match(/\/Type\s*\/Page\b/g) || [];
  assert.equal(pages.length, 1, name + ' should be exactly one printed page');
  const size = text.match(/\/MediaBox\s*\[\s*0\s+0\s+([\d.]+)\s+([\d.]+)\s*\]/);
  assert(size, name + ' should include a page size');
  assert(Math.abs(Number(size[1]) - width) < 2, name + ' should have expected paper width');
  assert(Math.abs(Number(size[2]) - height) < 2, name + ' should have expected paper height');
}

async function main() {
  await mkdir(output, { recursive: true });
  const browser = await chromium.launch();
  try {
    const context = await browser.newContext({ viewport: { width: 1360, height: 900 }, acceptDownloads: true });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto(origin, { waitUntil: 'load', timeout: 90000 });
    await page.locator('#poster-canvas h1').waitFor();
    assert.match(await page.locator('#poster-canvas').innerText(), /GARAGE SALE/);
    assert.equal(await page.locator('#btn-size-a4').getAttribute('aria-pressed'), 'true');
    await page.screenshot({ path: resolve(output, 'printclean-editor.png') });
    const cases = [
      ['#btn-size-a4', '#btn-orient-portrait', 595.28, 841.89, 'a4-portrait.pdf'],
      ['#btn-size-a4', '#btn-orient-landscape', 841.89, 595.28, 'a4-landscape.pdf'],
      ['#btn-size-letter', '#btn-orient-portrait', 612, 792, 'letter-portrait.pdf'],
      ['#btn-size-letter', '#btn-orient-landscape', 792, 612, 'letter-landscape.pdf']
    ];
    // Minimal template produces simple, predictable one-page PDF samples.
    await page.getByRole('button', { name: /Blank Minimal/ }).click();
    for (const [size, orientation, width, height, name] of cases) {
      await page.locator(size).click();
      await page.locator(orientation).click();
      assert.equal(await page.locator(size).getAttribute('aria-pressed'), 'true');
      assert.equal(await page.locator(orientation).getAttribute('aria-pressed'), 'true');
      await assertPrintPdf(page, width, height, name);
    }
    // Large text should warn, not silently export a clipped poster.
    await page.getByRole('button', { name: 'Content', exact: true }).click();
    await page.getByLabel('Body Text (one paragraph per line)').fill('Long line of text\n'.repeat(60));
    await page.locator('#overflow-notice').waitFor({ state: 'visible' });
    await page.getByLabel('Body Text (one paragraph per line)').fill('A short line of text.');
    await page.locator('#overflow-notice').waitFor({ state: 'hidden' });
    await page.getByLabel('Headline', { exact: true }).fill('A saved draft');
    await page.reload({ waitUntil: 'load' });
    await page.locator('#poster-canvas h1').waitFor();
    assert.match(await page.locator('#poster-canvas').innerText(), /A saved draft/);
    await page.getByRole('button', { name: 'Templates', exact: true }).click();
    await page.getByRole('button', { name: /Certificate/ }).click();
    assert.equal(await page.locator('#btn-orient-landscape').getAttribute('aria-pressed'), 'true');
    assert.match(await page.locator('#poster-canvas').innerText(), /Certificate of Achievement/);
    await page.screenshot({ path: resolve(output, 'printclean-certificate.png') });
    // Return to the portrait poster and verify a real download.
    await page.getByRole('button', { name: /Garage Sale/ }).click();
    await page.locator('#btn-size-a4').click();
    await page.locator('#btn-orient-portrait').click();
    await page.locator('#overflow-notice').waitFor({ state: 'hidden' });
    const downloadPromise = page.waitForEvent('download', { timeout: 30000 });
    await page.locator('#btn-download-png').click();
    const download = await downloadPromise;
    assert.equal(download.suggestedFilename(), 'printclean-garage-sale-a4-portrait.png');
    await download.saveAs(resolve(output, download.suggestedFilename()));
    assert.deepEqual(errors, []);
    console.log('Browser smoke checks passed: template switching, orientation, PDF dimensions, overflow, local drafts, PNG export.');
  } finally {
    await browser.close();
  }
}

main().catch(error => { console.error(error); process.exitCode = 1; });

const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');

const source = fs.readFileSync(path.join(__dirname, '..', 'app.js'), 'utf8');

function app() {
  const elements = new Map();
  const props = new Map();
  const classes = new Set();
  function getElementById(id) {
    if (!elements.has(id)) elements.set(id, {
      style: {}, textContent: '', classList: {
        toggle(key, force) { if (force) classes.add(key); else classes.delete(key); }
      },
      firstElementChild: null,
      scrollHeight: 100, clientHeight: 100, scrollWidth: 100, clientWidth: 100
    });
    return elements.get(id);
  }
  const saved = new Map();
  const context = vm.createContext({
    document: { getElementById, documentElement: { style: { setProperty: (key, value) => props.set(key, value) } } },
    localStorage: { getItem: key => saved.get(key), setItem: (key, value) => saved.set(key, value) },
    window: { addEventListener() {} }
  });
  vm.runInContext(source, context);
  return { run: code => vm.runInContext(code, context), getElementById, props, classes, saved };
}

test('initial draft has all default fields and ten templates', () => {
  const { run } = app();
  assert.equal(run('TEMPLATES.length'), 10);
  assert.equal(run('state.templateId'), 'garage-sale');
  assert.equal(run('state.data.headline'), 'HUGE GARAGE SALE');
});

test('valid drafts preserve paper, orientation, color and edited content', () => {
  const { run } = app();
  run(`state = sanitizeDraft({
    templateId: 'certificate', paperSize: 'letter', orientation: 'landscape',
    colors: { bg: '#fafafa' }, headlineScale: 120, data: { headline: 'My award' }
  })`);
  assert.equal(run('state.paperSize'), 'letter');
  assert.equal(run('state.orientation'), 'landscape');
  assert.equal(run('state.colors.bg'), '#fafafa');
  assert.equal(run('state.colors.accent'), '#18181b');
  assert.equal(run('state.data.headline'), 'My award');
  assert.equal(run('state.data.dateTime'), 'Alex Rivera');
});

test('invalid saved values fall back safely; numeric fields are bounded', () => {
  const { run } = app();
  run(`state = sanitizeDraft({templateId:'unknown',paperSize:'bad',orientation:'bad',
    colors:{bg:'<img>'},headlineScale:1000, data:{body:7,image:'https://example.com/image.png'}})`);
  assert.equal(run('state.templateId'), 'garage-sale');
  assert.equal(run('state.paperSize'), 'a4');
  assert.equal(run('state.orientation'), 'portrait');
  assert.equal(run('state.colors.bg'), '#ffffff');
  assert.equal(run('state.headlineScale'), 140);
  assert.equal(run('typeof state.data.body'), 'string');
  assert.equal(run('state.data.image'), '');
});

test('A4 and US Letter print page dimensions match both orientations', () => {
  const { run, getElementById, props } = app();
  for (const [size, label, orient, width, height] of [
    ['a4', 'A4', 'portrait', '210mm', '297mm'],
    ['a4', 'A4', 'landscape', '297mm', '210mm'],
    ['letter', 'letter', 'portrait', '8.5in', '11in'],
    ['letter', 'letter', 'landscape', '11in', '8.5in']
  ]) {
    run(`state.paperSize = '${size}'; state.orientation = '${orient}'; updatePrintPageRule()`);
    assert.equal(getElementById('dynamic-page-style').textContent, `@page { size: ${label} ${orient}; margin: 0; }`);
    assert.equal(props.get('--print-width'), width);
    assert.equal(props.get('--print-height'), height);
  }
});

test('certificate and weekly schedule default to landscape and update print style', () => {
  const { run, getElementById } = app();
  run('renderTemplateGrid = renderDynamicFields = syncControlButtons = renderPoster = fitPreviewToViewport = showToast = () => {}');
  for (const id of ['certificate','weekly-schedule']) {
    run(`state.orientation = 'portrait'; selectTemplate('${id}')`);
    assert.equal(run('state.orientation'), 'landscape');
    assert.match(getElementById('dynamic-page-style').textContent, /landscape/);
  }
});

test('clipping is reported when long content falls outside the paper', () => {
  const { run, getElementById, classes } = app();
  const canvas = getElementById('poster-canvas');
  canvas.firstElementChild = { scrollHeight: 100, clientHeight: 100, scrollWidth: 100, clientWidth: 100 };
  assert.equal(run('checkOverflow()'), false);
  assert(classes.has('hidden'));
  canvas.firstElementChild.scrollHeight = 160;
  assert.equal(run('checkOverflow()'), true);
  assert(!classes.has('hidden'));
  canvas.firstElementChild.scrollHeight = 100;
  canvas.scrollWidth = 130;
  assert.equal(run('checkOverflow()'), true);
});

test('raster data URLs accepted only in supported templates; arbitrary image markup rejected', () => {
  const { run } = app();
  assert.equal(run("isSafeImageData('data:image/png;base64,YQ==')"), true);
  assert.equal(run("isSafeImageData('data:image/svg+xml;base64,YQ==')"), false);
  assert.equal(run("isSafeImageData('https://example.com/photo.jpg')"), false);
  assert.equal(run("isSafeImageData('data:image/png;base64,YQ==\\\" onclick=\\\"evil()')"), false);
  assert.equal(run("sanitizeDraft({templateId:'certificate',data:{image:'data:image/png;base64,YQ=='}}).data.image"), '');
});

test('oversize and unsupported images rejected without changing the current image', async () => {
  const { run } = app();
  run('showToast = msg => globalThis.toast = msg; state.data.image = "data:image/png;base64,YQ=="');
  for (const file of [{size: 21 * 1024 * 1024, type: 'image/png'}, {size: 1, type: 'image/svg+xml'}]) {
    await run(`handleImageUpload({target:{files:[${JSON.stringify(file)}]}})`);
    assert.equal(run('state.data.image'), 'data:image/png;base64,YQ==');
    assert.match(run('toast'), /under 20 MB/);
  }
});

test('failed browser storage is surfaced rather than silently claiming success', () => {
  const { run, getElementById } = app();
  run('localStorage.setItem = () => { throw new Error("quota") }; showToast = message => globalThis.toast = message');
  assert.equal(run('saveState()'), false);
  assert.equal(getElementById('save-status').textContent, 'Draft not saved');
  assert.match(run('toast'), /storage is unavailable or full/);
});

test('HTML escapes the document-changing characters', () => {
  const { run } = app();
  assert.equal(run('escapeHtml(\'<script>alert("X")</script>\')'), '&lt;script&gt;alert(&quot;X&quot;)&lt;/script&gt;');
});

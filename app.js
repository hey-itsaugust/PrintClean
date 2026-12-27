// =========================================================
// 1. CURATED HIGH-CONTRAST, INK-FRIENDLY COLOR PALETTES
// =========================================================
const PALETTES = [
  { id: 'ink-saver', name: 'Ink Saver Minimal', bg: '#ffffff', accent: '#18181b', text: '#18181b' },
  { id: 'sunny-day', name: 'Sunny Day', bg: '#fef9c3', accent: '#ca8a04', text: '#1c1917' },
  { id: 'classroom-teal', name: 'Classroom Teal', bg: '#f0fdfa', accent: '#0f766e', text: '#134e4a' },
  { id: 'coral-pop', name: 'Coral Pop', bg: '#fff1f2', accent: '#e11d48', text: '#4c0519' },
  { id: 'forest-sage', name: 'Forest Sage', bg: '#f2f7f4', accent: '#2f5d46', text: '#14281d' },
  { id: 'midnight-blue', name: 'Midnight Blue', bg: '#eff6ff', accent: '#1d4ed8', text: '#1e3a8a' },
  { id: 'berry-bold', name: 'Berry Bold', bg: '#fdf4ff', accent: '#a21caf', text: '#4a044e' },
  { id: 'warm-terracotta', name: 'Warm Terracotta', bg: '#fff7ed', accent: '#c2410c', text: '#431407' }
];

// =========================================================
// 2. 10 PRACTICAL PRINT-READY EVERYDAY TEMPLATES
// =========================================================
const TEMPLATES = [
  {
    id: 'garage-sale',
    name: 'Garage Sale',
    icon: '🏷️',
    tag: 'Sign',
    supportsImage: true,
    defaults: {
      badge: 'COMMUNITY EVENT',
      headline: 'HUGE GARAGE SALE',
      subtitle: 'Everything must go! Priced to sell.',
      dateTime: 'SAT & SUN • 8:00 AM – 2:00 PM',
      location: '742 Evergreen Terrace (Corner House)',
      body: 'Furniture & Lamps\nKids Toys & Books\nKitchen Appliances\nVintage Records & Decor\nClothes (All Sizes)',
      footer: 'Cash & Digital Pay Accepted • Early birds welcome at 7:45 AM!',
      image: ''
    },
    fields: [
      { key: 'badge', label: 'Top Label', type: 'text' },
      { key: 'headline', label: 'Headline', type: 'text' },
      { key: 'subtitle', label: 'Subtitle', type: 'text' },
      { key: 'dateTime', label: 'Date & Time', type: 'text' },
      { key: 'location', label: 'Address / Location', type: 'text' },
      { key: 'body', label: 'Highlight Items (one per line)', type: 'textarea' },
      { key: 'footer', label: 'Footer Note', type: 'text' }
    ]
  },
  {
    id: 'birthday-flyer',
    name: 'Event / Birthday',
    icon: '🎉',
    tag: 'Flyer',
    supportsImage: true,
    defaults: {
      badge: "YOU'RE INVITED!",
      headline: "Maya's 8th Birthday",
      subtitle: 'Join us for cake, games, and outdoor fun!',
      dateTime: 'Saturday, May 16 • 3:00 PM – 6:00 PM',
      location: 'Oakridge Community Park • Pavilion B',
      body: 'Pizza & refreshments provided\nBring comfortable shoes for park games\nSibling guests are warmly welcome!',
      footer: 'RSVP by May 10 to Sarah at (555) 234-5678',
      image: ''
    },
    fields: [
      { key: 'badge', label: 'Greeting / Badge', type: 'text' },
      { key: 'headline', label: 'Event Title', type: 'text' },
      { key: 'subtitle', label: 'Short Invitation Line', type: 'text' },
      { key: 'dateTime', label: 'Date & Time', type: 'text' },
      { key: 'location', label: 'Venue / Location', type: 'text' },
      { key: 'body', label: 'Details (one per line)', type: 'textarea' },
      { key: 'footer', label: 'RSVP / Contact Note', type: 'text' }
    ]
  },
  {
    id: 'checklist',
    name: 'Checklist',
    icon: '☑️',
    tag: 'Home/Class',
    supportsImage: false,
    defaults: {
      badge: 'DAILY ROUTINE',
      headline: 'Morning Checklist',
      subtitle: 'Complete each step before heading out!',
      dateTime: 'Name / Week of: ____________________',
      location: '',
      body: 'Make the bed & tidy room\nBrush teeth & wash face\nEat a healthy breakfast\nPack water bottle & lunchbox\nGrab homework folder & backpack\nDouble-check shoes & keys',
      footer: 'Great job staying organized! ★',
      image: ''
    },
    fields: [
      { key: 'badge', label: 'Category Label', type: 'text' },
      { key: 'headline', label: 'Checklist Title', type: 'text' },
      { key: 'subtitle', label: 'Instructions / Subtitle', type: 'text' },
      { key: 'dateTime', label: 'Name / Date Line', type: 'text' },
      { key: 'body', label: 'Checklist Items (one per line)', type: 'textarea' },
      { key: 'footer', label: 'Encouragement / Footer', type: 'text' }
    ]
  },
  {
    id: 'simple-notice',
    name: 'Notice / Wi-Fi Sign',
    icon: '📶',
    tag: 'Big Sign',
    supportsImage: false,
    defaults: {
      badge: 'WELCOME GUESTS',
      headline: 'FREE WI-FI',
      subtitle: 'Connect and enjoy your stay',
      dateTime: 'Network: [Your network]',
      location: 'Password: [Your password]',
      body: 'Need help connecting? Just ask!',
      footer: 'Please keep phones on silent during quiet hours.',
      image: ''
    },
    fields: [
      { key: 'badge', label: 'Top Label', type: 'text' },
      { key: 'headline', label: 'Big Headline', type: 'text' },
      { key: 'subtitle', label: 'Subtitle', type: 'text' },
      { key: 'dateTime', label: 'Main Box Line 1', type: 'text' },
      { key: 'location', label: 'Main Box Line 2', type: 'text' },
      { key: 'body', label: 'Extra Note', type: 'textarea' },
      { key: 'footer', label: 'Footer Text', type: 'text' }
    ]
  },
  {
    id: 'weekly-schedule',
    name: 'Weekly Schedule',
    icon: '📅',
    tag: 'Grid',
    supportsImage: false,
    defaults: {
      badge: 'STUDY & PLANNING',
      headline: 'Weekly Schedule',
      subtitle: 'Focus on one priority at a time.',
      dateTime: 'Week of: ____________________',
      location: '',
      body: 'Monday | Math Practice\nReading 20 min\nSoccer Club 4PM\n---\nTuesday | Science Notes\nArt Class\nTidy Desk\n---\nWednesday | History Review\nPiano 5PM\nLibrary Visit\n---\nThursday | English Essay\nSwim Practice\nQuiz Prep\n---\nFriday | Weekly Review\nMovie Night\nFree Reading',
      footer: 'Weekend Goal: Rest, recharge, and prepare for Monday!',
      image: ''
    },
    fields: [
      { key: 'badge', label: 'Top Label', type: 'text' },
      { key: 'headline', label: 'Title', type: 'text' },
      { key: 'subtitle', label: 'Subtitle', type: 'text' },
      { key: 'dateTime', label: 'Week Label', type: 'text' },
      { key: 'body', label: 'Days (use "---" to separate days, "Day | Task")', type: 'textarea' },
      { key: 'footer', label: 'Footer Note', type: 'text' }
    ]
  },
  {
    id: 'lost-found',
    name: 'Lost & Found',
    icon: '🐾',
    tag: 'Alert',
    supportsImage: true,
    defaults: {
      badge: 'URGENT ALERT',
      headline: 'LOST CAT',
      subtitle: 'Orange tabby • Answers to "Milo"',
      dateTime: 'Last seen: Tuesday evening near Maple St.',
      location: 'Wearing a blue collar with a small silver bell.',
      body: 'Friendly but shy around loud noises.\nMay be hiding in garages, bushes, or porches.\nPlease do not chase — call or text right away!',
      footer: 'CALL / TEXT: (555) 987-6543',
      image: ''
    },
    fields: [
      { key: 'badge', label: 'Alert Banner', type: 'text' },
      { key: 'headline', label: 'Headline', type: 'text' },
      { key: 'subtitle', label: 'Short Description', type: 'text' },
      { key: 'dateTime', label: 'Last Seen / When', type: 'text' },
      { key: 'location', label: 'Identifying Details', type: 'text' },
      { key: 'body', label: 'Helpful Notes (one per line)', type: 'textarea' },
      { key: 'footer', label: 'Contact Box (Phone/Email)', type: 'text' }
    ]
  },
  {
    id: 'bake-sale',
    name: 'Bake Sale',
    icon: '🧁',
    tag: 'Fundraiser',
    supportsImage: true,
    defaults: {
      badge: 'SCHOOL FUNDRAISER',
      headline: 'BAKE SALE',
      subtitle: 'Supporting the 5th Grade Science Trip',
      dateTime: 'Friday, October 9 • 11:30 AM – 3:30 PM',
      location: 'Main Courtyard Entrance',
      body: 'Chocolate Chip Cookies — $2\nHomemade Cupcakes — $3\nFresh Lemonade — $1.50\nVegan Brownies — $3\nWhole Banana Bread — $8',
      footer: '100% of proceeds go directly to student supplies!',
      image: ''
    },
    fields: [
      { key: 'badge', label: 'Event Label', type: 'text' },
      { key: 'headline', label: 'Headline', type: 'text' },
      { key: 'subtitle', label: 'Cause / Subtitle', type: 'text' },
      { key: 'dateTime', label: 'Date & Time', type: 'text' },
      { key: 'location', label: 'Location', type: 'text' },
      { key: 'body', label: 'Menu / Items (one per line)', type: 'textarea' },
      { key: 'footer', label: 'Footer Note', type: 'text' }
    ]
  },
  {
    id: 'meeting-agenda',
    name: 'Meeting Agenda',
    icon: '📋',
    tag: 'Workshop',
    supportsImage: false,
    defaults: {
      badge: 'TEAM WORKSHOP',
      headline: 'Neighborhood Meeting',
      subtitle: 'Planning our summer clean-up & block party',
      dateTime: 'Thursday • 6:30 PM – 8:00 PM',
      location: 'Community Hall, Room 204',
      body: '01. Welcome & Introductions (10 min)\n02. Budget & Supplies Review (15 min)\n03. Park Clean-Up Volunteer Shifts (25 min)\n04. Block Party Music & Food (20 min)\n05. Open Q&A & Next Steps (20 min)',
      footer: 'Bring your ideas! Light refreshments will be served.',
      image: ''
    },
    fields: [
      { key: 'badge', label: 'Session Type', type: 'text' },
      { key: 'headline', label: 'Meeting Title', type: 'text' },
      { key: 'subtitle', label: 'Goal / Subtitle', type: 'text' },
      { key: 'dateTime', label: 'Date & Time', type: 'text' },
      { key: 'location', label: 'Room / Link', type: 'text' },
      { key: 'body', label: 'Agenda Items (one per line)', type: 'textarea' },
      { key: 'footer', label: 'Footer Note', type: 'text' }
    ]
  },
  {
    id: 'certificate',
    name: 'Certificate',
    icon: '🏆',
    tag: 'Award',
    supportsImage: false,
    defaults: {
      badge: 'PRESENTED WITH PRIDE',
      headline: 'Certificate of Achievement',
      subtitle: 'This certificate is proudly awarded to',
      dateTime: 'Alex Rivera',
      location: 'For outstanding creativity, teamwork, and dedication throughout the Spring Reading Challenge.',
      body: 'Date: May 24, 2026 | Signature: Ms. Elena Gomez',
      footer: 'Greenwood Elementary School',
      image: ''
    },
    fields: [
      { key: 'badge', label: 'Top Ribbon Text', type: 'text' },
      { key: 'headline', label: 'Award Title', type: 'text' },
      { key: 'subtitle', label: 'Intro Line', type: 'text' },
      { key: 'dateTime', label: 'Recipient Name', type: 'text' },
      { key: 'location', label: 'Achievement Description', type: 'textarea' },
      { key: 'body', label: 'Date & Signature (separate with |)', type: 'text' },
      { key: 'footer', label: 'Organization / School', type: 'text' }
    ]
  },
  {
    id: 'blank-minimal',
    name: 'Blank Minimal',
    icon: '✨',
    tag: 'Custom',
    supportsImage: true,
    defaults: {
      badge: 'ANNOUNCEMENT',
      headline: 'Your Title Goes Here',
      subtitle: 'A clean, distraction-free poster for anything you need to print.',
      dateTime: '',
      location: '',
      body: 'Write your message, instructions, quote, or details here.\nKeep it short and clear for easy reading from across the room.',
      footer: 'Created with PrintClean',
      image: ''
    },
    fields: [
      { key: 'badge', label: 'Small Top Label', type: 'text' },
      { key: 'headline', label: 'Headline', type: 'text' },
      { key: 'subtitle', label: 'Subtitle', type: 'text' },
      { key: 'body', label: 'Body Text (one paragraph per line)', type: 'textarea' },
      { key: 'footer', label: 'Footer Text', type: 'text' }
    ]
  }
];

// =========================================================
// 3. STATE MANAGEMENT (AUTO-SAVED IN LOCALSTORAGE)
// =========================================================
const STORAGE_KEY = 'printclean_draft_v1';

const INITIAL_STATE = {
  templateId: 'garage-sale',
  paperSize: 'a4',        // 'a4' | 'letter'
  orientation: 'portrait', // 'portrait' | 'landscape'
  paletteId: 'ink-saver',
  colors: { bg: '#ffffff', accent: '#18181b', text: '#18181b' },
  inkSaver: false,
  fontPairing: 'sans',    // 'sans' | 'rounded' | 'serif' | 'display'
  headlineScale: 100,
  borderStyle: 'thick',   // 'none' | 'thin' | 'thick' | 'dashed'
  alignment: 'center',    // 'left' | 'center'
  data: {}
};
let state = sanitizeDraft(null);
let photoUploadId = 0;
let storageFailed = false;

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    state = sanitizeDraft(saved ? JSON.parse(saved) : null);
  } catch {
    state = sanitizeDraft(null);
  }
}

function saveState() {
  const status = document.getElementById('save-status');
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    status.textContent = 'Auto-saved locally';
    storageFailed = false;
    return true;
  } catch {
    status.textContent = 'Draft not saved';
    if (!storageFailed) showToast('Browser storage is unavailable or full. Keep this tab open and export your poster.');
    storageFailed = true;
    return false;
  }
}

function sanitizeDraft(raw) {
  const saved = raw && typeof raw === 'object' ? raw : {};
  const tpl = TEMPLATES.find(t => t.id === saved.templateId) || TEMPLATES[0];
  const pick = (value, choices, fallback) => choices.includes(value) ? value : fallback;
  const validHex = value => typeof value === 'string' && /^#[0-9a-fA-F]{6}$/.test(value);
  const colors = Object.fromEntries(Object.entries(INITIAL_STATE.colors).map(([key, fallback]) => [
    key, validHex(saved.colors?.[key]) ? saved.colors[key] : fallback
  ]));
  const data = { ...tpl.defaults };
  for (const { key } of tpl.fields) {
    if (typeof saved.data?.[key] === 'string') data[key] = saved.data[key];
  }
  data.image = tpl.supportsImage && isSafeImageData(saved.data?.image) ? saved.data.image : '';
  const scale = Number(saved.headlineScale);
  return {
    ...INITIAL_STATE,
    templateId: tpl.id,
    paperSize: pick(saved.paperSize, ['a4', 'letter'], 'a4'),
    orientation: pick(saved.orientation, ['portrait', 'landscape'], 'portrait'),
    paletteId: pick(saved.paletteId, [...PALETTES.map(p => p.id), 'custom'], 'ink-saver'),
    colors,
    inkSaver: saved.inkSaver === true,
    fontPairing: pick(saved.fontPairing, ['sans', 'rounded', 'serif', 'display'], 'sans'),
    headlineScale: Number.isFinite(scale) ? Math.min(140, Math.max(70, scale)) : 100,
    borderStyle: pick(saved.borderStyle, ['none', 'thin', 'thick', 'dashed'], 'thick'),
    alignment: pick(saved.alignment, ['center', 'left'], 'center'),
    data
  };
}

function isSafeImageData(value) {
  // Only browser-decodable raster data URLs; never external URLs or SVG documents.
  return typeof value === 'string' && /^data:image\/(?:png|jpeg|gif|webp|bmp|avif|x-icon|vnd\.microsoft\.icon);base64,[A-Za-z0-9+/=]+$/i.test(value);
}

function getCurrentTemplate() {
  return TEMPLATES.find(t => t.id === state.templateId) || TEMPLATES[0];
}

// =========================================================
// 4. UI CONTROLS & EVENT HANDLERS
// =========================================================
function switchTab(tabName) {
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.add('hidden'));
  document.getElementById(`panel-${tabName}`).classList.remove('hidden');

  document.querySelectorAll('.tab-btn').forEach(btn => {
    const active = btn.dataset.tab === tabName;
    btn.classList.toggle('border-zinc-900', active);
    btn.classList.toggle('text-zinc-900', active);
    btn.classList.toggle('bg-white', active);
    btn.classList.toggle('border-transparent', !active);
    btn.classList.toggle('text-zinc-500', !active);
  });
}

function renderTemplateGrid() {
  const grid = document.getElementById('template-grid');
  grid.innerHTML = TEMPLATES.map(t => {
    const active = t.id === state.templateId;
    return `
      <button onclick="selectTemplate('${t.id}')"
        class="p-3 rounded-2xl border text-left transition-all flex flex-col gap-1.5 ${
          active
            ? 'border-zinc-900 bg-zinc-900 text-white shadow-sm'
            : 'border-zinc-200 bg-white text-zinc-800 hover:border-zinc-400 hover:bg-zinc-50'
        }">
        <div class="flex items-center justify-between w-full">
          <span class="text-xl">${t.icon}</span>
          <span class="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-md ${
            active ? 'bg-white/20 text-white' : 'bg-zinc-100 text-zinc-500'
          }">${t.tag}</span>
        </div>
        <span class="text-xs font-bold leading-tight">${t.name}</span>
      </button>
    `;
  }).join('');
}

function selectTemplate(id) {
  if (!TEMPLATES.some(t => t.id === id)) return;
  photoUploadId++;
  state.templateId = id;
  const tpl = getCurrentTemplate();
  state.data = { ...tpl.defaults };
  // Sensible default orientation for certificate & weekly schedule
  if (id === 'certificate' || id === 'weekly-schedule') {
    state.orientation = 'landscape';
  }
  saveState();
  renderTemplateGrid();
  renderDynamicFields();
  syncControlButtons();
  updatePrintPageRule();
  renderPoster();
  fitPreviewToViewport();
  showToast(`Switched to "${tpl.name}" template`);
}

function resetCurrentTemplate() {
  photoUploadId++;
  const tpl = getCurrentTemplate();
  state.data = { ...tpl.defaults };
  saveState();
  renderDynamicFields();
  renderPoster();
  showToast('Template reset to default text');
}

function renderDynamicFields() {
  const tpl = getCurrentTemplate();
  const container = document.getElementById('dynamic-fields');
  let html = tpl.fields.map(f => {
    const val = escapeAttr(state.data[f.key] || '');
    if (f.type === 'textarea') {
      return `
        <div>
          <label for="field-${f.key}" class="block text-xs font-semibold text-zinc-700 mb-1">${f.label}</label>
          <textarea id="field-${f.key}" rows="4" oninput="updateField('${f.key}', this.value)"
            class="w-full px-3 py-2 text-sm rounded-xl border border-zinc-200 bg-zinc-50 focus:bg-white focus:border-zinc-900 focus:ring-0 outline-none transition resize-y">${escapeHtml(state.data[f.key] || '')}</textarea>
        </div>
      `;
    }
    return `
      <div>
        <label for="field-${f.key}" class="block text-xs font-semibold text-zinc-700 mb-1">${f.label}</label>
        <input id="field-${f.key}" type="text" value="${val}" oninput="updateField('${f.key}', this.value)"
          class="w-full px-3 py-2 text-sm rounded-xl border border-zinc-200 bg-zinc-50 focus:bg-white focus:border-zinc-900 focus:ring-0 outline-none transition" />
      </div>
    `;
  }).join('');

  if (tpl.supportsImage) {
    const hasImg = Boolean(state.data.image);
    html += `
      <div class="pt-2 border-t border-zinc-100">
        <label class="block text-xs font-semibold text-zinc-700 mb-1.5">Optional Photo / Image (Local Only)</label>
        <div class="flex items-center gap-2">
          <label class="flex-1 cursor-pointer inline-flex items-center justify-center gap-2 px-3 py-2 text-xs font-semibold rounded-xl border border-dashed border-zinc-300 bg-zinc-50 hover:border-zinc-900 hover:bg-zinc-100 transition text-zinc-700">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            ${hasImg ? 'Replace Photo' : 'Upload Photo'}
            <input type="file" accept="image/png,image/jpeg,image/webp,image/gif,image/bmp,image/avif,image/x-icon" class="sr-only" aria-label="Upload optional photo" onchange="handleImageUpload(event)">
          </label>
          ${hasImg ? `
            <button onclick="removeImage()" class="px-3 py-2 text-xs font-semibold rounded-xl border border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100 transition">
              Remove
            </button>
          ` : ''}
        </div>
        <p class="text-[11px] text-zinc-400 mt-1">Never uploaded to any server.</p>
      </div>
    `;
  }

  container.innerHTML = html;
}

function updateField(key, value) {
  state.data[key] = value;
  saveState();
  renderPoster();
}

async function handleImageUpload(event) {
  const input = event.target;
  const file = input.files?.[0];
  if (!file) return;
  if (file.size > 20 * 1024 * 1024 || !/^image\/(?:png|jpeg|webp|gif|bmp|avif|x-icon|vnd\.microsoft\.icon)$/i.test(file.type)) {
    input.value = '';
    showToast('Choose a raster image (PNG, JPG, WebP, GIF, BMP, AVIF or ICO) under 20 MB.');
    return;
  }
  const uploadId = ++photoUploadId;
  const url = URL.createObjectURL(file);
  try {
    const image = new Image();
    image.src = url;
    await image.decode();
    const maxEdge = 1600;
    const scale = Math.min(1, maxEdge / Math.max(image.naturalWidth, image.naturalHeight));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
    canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
    const context = canvas.getContext('2d');
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
    let data = canvas.toDataURL('image/webp', 0.85);
    // Unsupported encoders fall back to PNG; JPEG keeps oversized images within storage limits.
    if (data.length > 2_500_000) {
      context.globalCompositeOperation = 'destination-over';
      context.fillStyle = '#ffffff';
      context.fillRect(0, 0, canvas.width, canvas.height);
      data = canvas.toDataURL('image/jpeg', 0.8);
    }
    if (!isSafeImageData(data)) throw new Error('Image conversion failed');
    if (uploadId !== photoUploadId) return;
    state.data.image = data;
    const saved = saveState();
    renderDynamicFields();
    renderPoster();
    if (saved) showToast('Photo saved locally');
  } catch {
    if (uploadId === photoUploadId) showToast('Could not open this image. Try a PNG or JPG.');
  } finally {
    URL.revokeObjectURL(url);
    input.value = '';
  }
}

function removeImage() {
  photoUploadId++;
  state.data.image = '';
  saveState();
  renderDynamicFields();
  renderPoster();
}

function renderPaletteGrid() {
  const grid = document.getElementById('palette-grid');
  grid.innerHTML = PALETTES.map(p => {
    const active = state.paletteId === p.id;
    return `
      <button onclick="selectPalette('${p.id}')"
        class="p-2.5 rounded-2xl border text-left transition-all ${
          active ? 'border-zinc-900 ring-2 ring-zinc-900/10 bg-zinc-50' : 'border-zinc-200 bg-white hover:border-zinc-400'
        }">
        <div class="flex items-center gap-1 mb-2">
          <span class="w-6 h-6 rounded-full border border-black/10" style="background:${p.bg}"></span>
          <span class="w-6 h-6 rounded-full border border-black/10" style="background:${p.accent}"></span>
          <span class="w-6 h-6 rounded-full border border-black/10" style="background:${p.text}"></span>
        </div>
        <div class="text-xs font-bold text-zinc-800 leading-tight">${p.name}</div>
      </button>
    `;
  }).join('');
}

function selectPalette(id) {
  const p = PALETTES.find(x => x.id === id);
  if (!p) return;
  state.paletteId = id;
  state.colors = { bg: p.bg, accent: p.accent, text: p.text };
  saveState();
  renderPaletteGrid();
  syncControlButtons();
  renderPoster();
}

function setCustomColor(key, value) {
  state.paletteId = 'custom';
  state.colors[key] = value;
  saveState();
  renderPaletteGrid();
  renderPoster();
}

function toggleInkSaver(enabled) {
  state.inkSaver = enabled;
  saveState();
  renderPoster();
  showToast(enabled ? 'Ink-Saver Mode ON (White background)' : 'Ink-Saver Mode OFF');
}

function setPaperSize(size) {
  state.paperSize = size;
  saveState();
  syncControlButtons();
  updatePrintPageRule();
  renderPoster();
  fitPreviewToViewport();
}

function setOrientation(orient) {
  state.orientation = orient;
  saveState();
  syncControlButtons();
  updatePrintPageRule();
  renderPoster();
  fitPreviewToViewport();
}

function setFontPairing(pair) {
  state.fontPairing = pair;
  saveState();
  syncControlButtons();
  renderPoster();
}

function setHeadlineScale(val) {
  state.headlineScale = Number(val);
  document.getElementById('headline-scale-val').textContent = `${val}%`;
  saveState();
  renderPoster();
}

function setBorderStyle(border) {
  state.borderStyle = border;
  saveState();
  syncControlButtons();
  renderPoster();
}

function setAlignment(align) {
  state.alignment = align;
  saveState();
  syncControlButtons();
  renderPoster();
}

function updatePrintPageRule() {
  const sizeStr = state.paperSize === 'a4' ? 'A4' : 'letter';
  const dimensions = state.paperSize === 'a4' ? ['210mm', '297mm'] : ['8.5in', '11in'];
  if (state.orientation === 'landscape') dimensions.reverse();
  document.documentElement.style.setProperty('--print-width', dimensions[0]);
  document.documentElement.style.setProperty('--print-height', dimensions[1]);
  document.getElementById('dynamic-page-style').textContent =
    `@page { size: ${sizeStr} ${state.orientation}; margin: 0; }`;
}

function syncControlButtons() {
  // Paper size
  const a4Btn = document.getElementById('btn-size-a4');
  const ltBtn = document.getElementById('btn-size-letter');
  a4Btn.className = `px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${state.paperSize === 'a4' ? 'bg-white text-zinc-900 shadow-sm' : 'text-zinc-500 hover:text-zinc-800'}`;
  ltBtn.className = `px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${state.paperSize === 'letter' ? 'bg-white text-zinc-900 shadow-sm' : 'text-zinc-500 hover:text-zinc-800'}`;

  // Orientation
  const pBtn = document.getElementById('btn-orient-portrait');
  const lBtn = document.getElementById('btn-orient-landscape');
  pBtn.className = `px-3 py-1.5 text-xs font-semibold rounded-lg transition-all flex items-center gap-1.5 ${state.orientation === 'portrait' ? 'bg-white text-zinc-900 shadow-sm' : 'text-zinc-500 hover:text-zinc-800'}`;
  lBtn.className = `px-3 py-1.5 text-xs font-semibold rounded-lg transition-all flex items-center gap-1.5 ${state.orientation === 'landscape' ? 'bg-white text-zinc-900 shadow-sm' : 'text-zinc-500 hover:text-zinc-800'}`;

  a4Btn.setAttribute('aria-pressed', state.paperSize === 'a4');
  ltBtn.setAttribute('aria-pressed', state.paperSize === 'letter');
  pBtn.setAttribute('aria-pressed', state.orientation === 'portrait');
  lBtn.setAttribute('aria-pressed', state.orientation === 'landscape');

  // Ink saver & color pickers
  document.getElementById('toggle-ink-saver').checked = state.inkSaver;
  document.getElementById('picker-bg').value = state.colors.bg;
  document.getElementById('picker-accent').value = state.colors.accent;
  document.getElementById('picker-text').value = state.colors.text;

  // Headline scale
  document.getElementById('slider-headline-scale').value = state.headlineScale;
  document.getElementById('headline-scale-val').textContent = `${state.headlineScale}%`;

  // Font pairing
  document.querySelectorAll('.font-btn').forEach(btn => {
    const active = btn.dataset.font === state.fontPairing;
    btn.className = `font-btn p-3 rounded-xl border text-left transition-all ${active ? 'border-zinc-900 bg-zinc-900 text-white' : 'border-zinc-200 bg-white text-zinc-800 hover:border-zinc-400'}`;
    btn.querySelector('div:last-child').className = `text-[11px] ${active ? 'text-zinc-300' : 'text-zinc-500'}`;
  });

  // Border style
  document.querySelectorAll('.border-btn').forEach(btn => {
    const active = btn.dataset.border === state.borderStyle;
    btn.className = `border-btn px-3 py-2.5 rounded-xl border text-xs font-semibold transition-all ${active ? 'border-zinc-900 bg-zinc-900 text-white' : 'border-zinc-200 bg-white text-zinc-800 hover:border-zinc-400'}`;
  });

  // Alignment
  document.querySelectorAll('.align-btn').forEach(btn => {
    const active = btn.dataset.align === state.alignment;
    btn.className = `align-btn px-3 py-2.5 rounded-xl border text-xs font-semibold transition-all ${active ? 'border-zinc-900 bg-zinc-900 text-white' : 'border-zinc-200 bg-white text-zinc-800 hover:border-zinc-400'}`;
  });
}

// =========================================================
// 5. POSTER RENDERER (PRINT-READY LAYOUTS)
// =========================================================
function getBorderCSS(accent) {
  if (state.borderStyle === 'thin') return `border: 3px solid ${accent};`;
  if (state.borderStyle === 'thick') return `border: 12px solid ${accent};`;
  if (state.borderStyle === 'dashed') return `border: 5px dashed ${accent};`;
  return `border: none;`;
}

function renderPoster() {
  const canvas = document.getElementById('poster-canvas');
  const d = state.data;
  const bg = state.inkSaver ? '#ffffff' : state.colors.bg;
  const accent = state.colors.accent;
  const text = state.colors.text;
  const isCenter = state.alignment === 'center';
  const alignClass = isCenter ? 'text-center items-center' : 'text-left items-start';
  const scale = state.headlineScale / 100;
  const isLandscape = state.orientation === 'landscape';

  // Set classes
  canvas.className = `poster-paper paper-${state.paperSize}-${state.orientation} font-pair-${state.fontPairing}`;
  canvas.style.backgroundColor = bg;
  canvas.style.color = text;

  const borderCSS = getBorderCSS(accent);
  const badgeBg = state.inkSaver ? 'transparent' : accent;
  const badgeColor = state.inkSaver ? accent : '#ffffff';
  const badgeBorder = state.inkSaver ? `border: 2px solid ${accent};` : '';

  const softBoxBg = state.inkSaver ? '#ffffff' : `${accent}14`;
  const softBoxBorder = state.inkSaver ? `border: 2px solid ${accent};` : `border: 1.5px solid ${accent}33;`;

  const photoBlock = isSafeImageData(d.image) ? `
    <div class="w-full flex ${isCenter ? 'justify-center' : 'justify-start'} my-2">
      <img src="${escapeAttr(d.image)}" alt="Uploaded visual" class="rounded-xl object-cover shadow-sm" style="max-height: ${isLandscape ? '180px' : '240px'}; max-width: 85%; border: 3px solid ${accent};" />
    </div>
  ` : '';

  const lines = (d.body || '').split('\n').map(l => l.trim()).filter(Boolean);

  let innerHTML = '';

  // --- Special Layout: CHECKLIST ---
  if (state.templateId === 'checklist') {
    innerHTML = `
      <div class="w-full h-full flex flex-col justify-between p-10 ${alignClass}" style="${borderCSS}">
        <div class="w-full flex flex-col ${alignClass} gap-2">
          ${d.badge ? `<span class="inline-block px-3.5 py-1 rounded-full text-xs font-extrabold tracking-widest uppercase" style="background:${badgeBg};color:${badgeColor};${badgeBorder}">${escapeHtml(d.badge)}</span>` : ''}
          <h1 class="poster-headline leading-none mt-1" style="font-size:${(isLandscape ? 46 : 52) * scale}px; color:${accent};">${escapeHtml(d.headline || '')}</h1>
          ${d.subtitle ? `<p class="text-lg opacity-85 max-w-xl">${escapeHtml(d.subtitle)}</p>` : ''}
          ${d.dateTime ? `<div class="mt-3 text-sm font-bold w-full pb-2 border-b-2" style="border-color:${accent}44;">${escapeHtml(d.dateTime)}</div>` : ''}
        </div>

        <div class="w-full flex-1 flex flex-col justify-center gap-3.5 my-5">
          ${lines.map(item => `
            <div class="flex items-center gap-4 p-3 rounded-xl" style="background:${softBoxBg};${softBoxBorder}">
              <div class="w-7 h-7 rounded-md shrink-0 bg-white" style="border: 3px solid ${accent};"></div>
              <span class="text-lg font-semibold leading-snug">${escapeHtml(item)}</span>
            </div>
          `).join('')}
        </div>

        ${d.footer ? `<div class="w-full pt-4 border-t-2 text-sm font-bold tracking-wide" style="border-color:${accent}33; color:${accent};">${escapeHtml(d.footer)}</div>` : ''}
      </div>
    `;
  }

  // --- Special Layout: WEEKLY SCHEDULE ---
  else if (state.templateId === 'weekly-schedule') {
    const blocks = (d.body || '').split('---').map(b => b.trim()).filter(Boolean);
    const cols = isLandscape ? 'grid-cols-5' : 'grid-cols-1';
    innerHTML = `
      <div class="w-full h-full flex flex-col justify-between p-8 ${alignClass}" style="${borderCSS}">
        <div class="w-full flex flex-col ${alignClass} gap-1 pb-3 border-b-2" style="border-color:${accent}44;">
          ${d.badge ? `<span class="text-[11px] font-extrabold tracking-widest uppercase" style="color:${accent};">${escapeHtml(d.badge)}</span>` : ''}
          <h1 class="poster-headline leading-tight" style="font-size:${(isLandscape ? 40 : 46) * scale}px; color:${accent};">${escapeHtml(d.headline || '')}</h1>
          <div class="w-full flex flex-wrap ${isCenter ? 'justify-center' : 'justify-between'} gap-4 text-sm font-semibold opacity-80">
            ${d.subtitle ? `<span>${escapeHtml(d.subtitle)}</span>` : ''}
            ${d.dateTime ? `<span>${escapeHtml(d.dateTime)}</span>` : ''}
          </div>
        </div>

        <div class="w-full flex-1 grid ${cols} gap-2.5 my-4">
          ${blocks.map(block => {
            const rawLines = block.split('\n').map(l => l.trim()).filter(Boolean);
            const first = rawLines[0] || '';
            const [dayName, firstTask] = first.includes('|') ? first.split('|').map(s => s.trim()) : [first, ''];
            const rest = [...(firstTask ? [firstTask] : []), ...rawLines.slice(1)];
            return `
              <div class="rounded-xl p-3 flex flex-col gap-1.5 text-left" style="background:${softBoxBg};${softBoxBorder}">
                <div class="text-xs font-extrabold uppercase tracking-wider pb-1 border-b" style="color:${accent};border-color:${accent}33;">${escapeHtml(dayName)}</div>
                <ul class="text-xs font-medium space-y-1 opacity-90">
                  ${rest.map(r => `<li>• ${escapeHtml(r)}</li>`).join('')}
                </ul>
              </div>
            `;
          }).join('')}
        </div>

        ${d.footer ? `<div class="w-full text-xs font-bold pt-2 border-t" style="border-color:${accent}33; color:${accent};">${escapeHtml(d.footer)}</div>` : ''}
      </div>
    `;
  }

  // --- Special Layout: CERTIFICATE OF ACHIEVEMENT ---
  else if (state.templateId === 'certificate') {
    const sigParts = (d.body || '').split('|').map(s => s.trim());
    innerHTML = `
      <div class="w-full h-full p-8 flex flex-col" style="${borderCSS}">
        <div class="w-full h-full flex flex-col justify-between items-center text-center p-8" style="border: 2px solid ${accent}66;">
          <div class="space-y-2">
            ${d.badge ? `<span class="inline-block px-4 py-1 rounded-full text-xs font-extrabold tracking-[0.2em] uppercase" style="background:${badgeBg};color:${badgeColor};${badgeBorder}">${escapeHtml(d.badge)}</span>` : ''}
            <h1 class="poster-headline leading-tight mt-2" style="font-size:${(isLandscape ? 50 : 44) * scale}px; color:${accent};">${escapeHtml(d.headline || '')}</h1>
            ${d.subtitle ? `<p class="text-base italic opacity-80">${escapeHtml(d.subtitle)}</p>` : ''}
          </div>

          <div class="my-4 w-full max-w-2xl space-y-3">
            <div class="text-4xl sm:text-5xl font-bold pb-3 border-b-2" style="border-color:${accent};">${escapeHtml(d.dateTime || '')}</div>
            ${d.location ? `<p class="text-base leading-relaxed opacity-90 px-4">${escapeHtml(d.location)}</p>` : ''}
          </div>

          <div class="w-full flex flex-col items-center gap-4">
            <div class="w-full flex justify-around items-end gap-8 text-sm font-bold pt-4">
              <div class="min-w-[160px] pt-2 border-t-2" style="border-color:${accent}88;">${escapeHtml(sigParts[0] || 'Date')}</div>
              <div class="w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold shrink-0" style="border: 3px solid ${accent}; color:${accent};">★</div>
              <div class="min-w-[160px] pt-2 border-t-2" style="border-color:${accent}88;">${escapeHtml(sigParts[1] || 'Signature')}</div>
            </div>
            ${d.footer ? `<div class="text-xs font-bold uppercase tracking-widest opacity-70">${escapeHtml(d.footer)}</div>` : ''}
          </div>
        </div>
      </div>
    `;
  }

  // --- Special Layout: SIMPLE NOTICE / WI-FI SIGN ---
  else if (state.templateId === 'simple-notice') {
    innerHTML = `
      <div class="w-full h-full flex flex-col justify-between p-12 ${alignClass}" style="${borderCSS}">
        <div class="w-full flex flex-col ${alignClass} gap-3">
          ${d.badge ? `<span class="inline-block px-4 py-1.5 rounded-full text-xs font-extrabold tracking-widest uppercase" style="background:${badgeBg};color:${badgeColor};${badgeBorder}">${escapeHtml(d.badge)}</span>` : ''}
          <h1 class="poster-headline leading-none" style="font-size:${(isLandscape ? 72 : 80) * scale}px; color:${accent};">${escapeHtml(d.headline || '')}</h1>
          ${d.subtitle ? `<p class="text-xl font-medium opacity-80">${escapeHtml(d.subtitle)}</p>` : ''}
        </div>

        <div class="w-full rounded-3xl p-8 flex flex-col gap-4 ${alignClass}" style="background:${softBoxBg};${softBoxBorder}">
          ${d.dateTime ? `<div class="text-2xl sm:text-3xl font-extrabold tracking-tight break-words">${escapeHtml(d.dateTime)}</div>` : ''}
          ${d.location ? `<div class="text-2xl sm:text-3xl font-extrabold tracking-tight break-words" style="color:${accent};">${escapeHtml(d.location)}</div>` : ''}
          ${lines.length ? `<p class="text-base opacity-80 mt-2">${lines.map(escapeHtml).join('<br/>')}</p>` : ''}
        </div>

        ${d.footer ? `<div class="w-full text-sm font-semibold opacity-75 pt-4 border-t-2" style="border-color:${accent}33;">${escapeHtml(d.footer)}</div>` : ''}
      </div>
    `;
  }

  // --- Versatile Poster/Flyer Layout (Garage Sale, Birthday, Lost & Found, Bake Sale, Agenda, Blank) ---
  else {
    const isAlert = state.templateId === 'lost-found';
    innerHTML = `
      <div class="w-full h-full flex flex-col justify-between p-10 ${alignClass}" style="${borderCSS}">
        <!-- Header -->
        <div class="w-full flex flex-col ${alignClass} gap-2.5">
          ${d.badge ? `
            <span class="inline-block px-4 py-1.5 rounded-full text-xs font-extrabold tracking-widest uppercase"
              style="background:${badgeBg};color:${badgeColor};${badgeBorder}">${escapeHtml(d.badge)}</span>
          ` : ''}
          <h1 class="poster-headline leading-[0.98]" style="font-size:${(isLandscape ? 54 : 62) * scale}px; color:${accent};">
            ${escapeHtml(d.headline || '')}
          </h1>
          ${d.subtitle ? `<p class="text-lg font-medium opacity-85 max-w-xl leading-snug">${escapeHtml(d.subtitle)}</p>` : ''}
        </div>

        <!-- Optional Photo -->
        ${photoBlock}

        <!-- Date / Location Highlight Box -->
        ${(d.dateTime || d.location) ? `
          <div class="w-full rounded-2xl px-6 py-4 flex flex-col gap-1 ${alignClass}" style="background:${softBoxBg};${softBoxBorder}">
            ${d.dateTime ? `<div class="text-lg sm:text-xl font-extrabold" style="color:${accent};">${escapeHtml(d.dateTime)}</div>` : ''}
            ${d.location ? `<div class="text-base font-bold opacity-90">${escapeHtml(d.location)}</div>` : ''}
          </div>
        ` : ''}

        <!-- Body / Bullet List -->
        ${lines.length ? `
          <div class="w-full flex-1 flex flex-col justify-center gap-2 my-3 ${alignClass}">
            ${lines.map(item => `
              <div class="text-lg font-semibold leading-snug flex items-center gap-2.5 ${isCenter ? 'justify-center' : 'justify-start'}">
                ${state.templateId === 'blank-minimal' ? '' : `<span class="w-2.5 h-2.5 rounded-full shrink-0" style="background:${accent};"></span>`}
                <span>${escapeHtml(item)}</span>
              </div>
            `).join('')}
          </div>
        ` : '<div class="flex-1"></div>'}

        <!-- Footer / Contact Box -->
        ${d.footer ? `
          <div class="w-full rounded-2xl px-5 py-3.5 text-center font-extrabold tracking-wide ${isAlert ? 'text-2xl' : 'text-sm'}"
            style="background:${isAlert ? badgeBg : 'transparent'}; color:${isAlert ? badgeColor : accent}; ${isAlert ? badgeBorder : `border-top: 2px solid ${accent}44;`}">
            ${escapeHtml(d.footer)}
          </div>
        ` : ''}
      </div>
    `;
  }

  canvas.innerHTML = innerHTML;
  checkOverflow();
  canvas.querySelector('img')?.addEventListener('load', checkOverflow, { once: true });
  document.fonts?.ready.then(checkOverflow);
}

function checkOverflow() {
  const canvas = document.getElementById('poster-canvas');
  const notice = document.getElementById('overflow-notice');
  const root = canvas.firstElementChild;
  const clipped = Boolean(root && (
    canvas.scrollHeight > canvas.clientHeight + 2 ||
    canvas.scrollWidth > canvas.clientWidth + 2 ||
    root.scrollHeight > root.clientHeight + 2 ||
    root.scrollWidth > root.clientWidth + 2
  ));
  notice.classList.toggle('hidden', !clipped);
  return clipped;
}

// =========================================================
// 6. AUTO-SCALE PREVIEW TO FIT ANY SCREEN
// =========================================================
function fitPreviewToViewport() {
  const main = document.querySelector('main');
  const scaler = document.getElementById('preview-scaler');
  const canvas = document.getElementById('poster-canvas');
  if (!main || !scaler || !canvas) return;

  checkOverflow();
  const padding = 48;
  const availW = Math.max(200, main.clientWidth - padding);
  const availH = Math.max(200, main.clientHeight - padding);

  const paperW = canvas.offsetWidth || 595;
  const paperH = canvas.offsetHeight || 842;

  const scale = Math.min(availW / paperW, availH / paperH, 1.05);
  scaler.style.transform = `scale(${scale})`;
}

// =========================================================
// 7. PRINT / SAVE PDF & DOWNLOAD PNG
// =========================================================
async function printPoster() {
  await document.fonts?.ready;
  if (checkOverflow()) {
    showToast('Fix clipped content before printing.');
    return;
  }
  updatePrintPageRule();
  // Print CSS removes the preview transform and hides the surrounding UI.
  window.print();
}

async function downloadPNG() {
  const btn = document.getElementById('btn-download-png');
  const canvasEl = document.getElementById('poster-canvas');
  const scaler = document.getElementById('preview-scaler');

  if (typeof html2canvas === 'undefined') {
    showToast('PNG export library failed to load. Please use Print / Save PDF.');
    return;
  }

  await document.fonts?.ready;
  if (checkOverflow()) {
    showToast('Fix clipped content before exporting.');
    return;
  }
  btn.disabled = true;
  btn.classList.add('opacity-60');
  const prevTransform = scaler.style.transform;
  scaler.style.transform = 'none';

  try {
    const rendered = await html2canvas(canvasEl, {
      scale: 2.5,
      useCORS: true,
      backgroundColor: state.inkSaver ? '#ffffff' : state.colors.bg,
      logging: false
    });
    const link = document.createElement('a');
    link.download = `printclean-${state.templateId}-${state.paperSize}-${state.orientation}.png`;
    link.href = rendered.toDataURL('image/png');
    link.click();
    showToast('High-res PNG downloaded!');
  } catch (err) {
    showToast('Could not export PNG. Try Print / Save PDF instead.');
  } finally {
    scaler.style.transform = prevTransform;
    btn.disabled = false;
    btn.classList.remove('opacity-60');
  }
}

// =========================================================
// 8. HELPERS
// =========================================================
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function escapeAttr(str) {
  return escapeHtml(str).replace(/'/g, '&#39;');
}

function showToast(msg) {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = 'px-4 py-2.5 rounded-xl bg-zinc-900 text-white text-xs font-semibold shadow-lg transition-all duration-300 opacity-0 translate-y-2';
  toast.textContent = msg;
  container.appendChild(toast);
  requestAnimationFrame(() => {
    toast.classList.remove('opacity-0', 'translate-y-2');
  });
  setTimeout(() => {
    toast.classList.add('opacity-0', 'translate-y-2');
    setTimeout(() => toast.remove(), 300);
  }, 2400);
}

// =========================================================
// 9. INITIALIZE APP
// =========================================================
window.addEventListener('DOMContentLoaded', () => {
  loadState();
  switchTab('templates');
  renderTemplateGrid();
  renderDynamicFields();
  renderPaletteGrid();
  syncControlButtons();
  updatePrintPageRule();
  renderPoster();
  fitPreviewToViewport();
});

window.addEventListener('resize', fitPreviewToViewport);

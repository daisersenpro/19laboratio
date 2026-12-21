import { site, sortOptions, tracks } from '../data/studio';

type SortKey = (typeof sortOptions)[number]['key'];

const byId = <T extends HTMLElement>(id: string): T | null =>
  document.getElementById(id) as T | null;

/* -------------------------------------------------------------------------- */
/*  Reproductor de audio (barra flotante)                                     */
/* -------------------------------------------------------------------------- */

const bar = byId<HTMLDivElement>('audio-bar');
const barTitle = byId<HTMLDivElement>('bar-title');
const barMeta = byId<HTMLDivElement>('bar-meta');
const progress = byId<HTMLDivElement>('audio-progress');
const playBtn = byId<HTMLButtonElement>('bar-play-btn');
const playIcon = byId<HTMLElement>('bar-play-icon');
const pauseIcon = byId<HTMLElement>('bar-pause-icon');
const eq = byId<HTMLDivElement>('bar-eq');
const toast = byId<HTMLDivElement>('toast');

let activeTrack: (typeof tracks)[number] | null = null;
let isPlaying = false;
let progressValue = 0;
let progressTimer: number | null = null;
let beatTimer: number | null = null;
let toastTimer: number | null = null;
let audioCtx: AudioContext | null = null;

function stopTimers() {
  if (progressTimer !== null) {
    window.clearInterval(progressTimer);
    progressTimer = null;
  }
  if (beatTimer !== null) {
    window.clearInterval(beatTimer);
    beatTimer = null;
  }
}

function startProgress() {
  if (progressTimer !== null) window.clearInterval(progressTimer);
  progressTimer = window.setInterval(() => {
    if (!isPlaying) return;
    progressValue = (progressValue + 1) % 100;
    if (progress) progress.style.width = `${progressValue}%`;
  }, 300);
}

/** Simula un groove de kick urbano con Web Audio API (sin archivos de audio). */
function playBeatTick(bpm: number) {
  try {
    const AudioCtor =
      window.AudioContext ||
      (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtor) return;

    if (!audioCtx) audioCtx = new AudioCtor();
    if (audioCtx.state === 'suspended') void audioCtx.resume();

    const ctx = audioCtx;
    const intervalMs = (60 / bpm) * 1000;
    let step = 0;

    if (beatTimer !== null) window.clearInterval(beatTimer);
    beatTimer = window.setInterval(() => {
      if (!isPlaying) return;
      const now = ctx.currentTime;
      // Kick en los tiempos 0 y 2 del compás
      if (step % 2 === 0) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.frequency.setValueAtTime(125, now);
        osc.frequency.exponentialRampToValueAtTime(38, now + 0.12);
        gain.gain.setValueAtTime(0.18, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.19);
      }
      step += 1;
    }, intervalMs);
  } catch {
    // Si el navegador bloquea el audio, el reproductor sigue funcionando de forma visual.
  }
}

function renderBar() {
  playIcon?.classList.toggle('hidden', isPlaying);
  pauseIcon?.classList.toggle('hidden', !isPlaying);
  eq?.classList.toggle('playing', isPlaying);
  playBtn?.setAttribute('aria-label', isPlaying ? 'Pausar' : 'Reproducir');
}

function openAudioBar(index: number) {
  const track = tracks[index];
  if (!track || !bar) return;

  activeTrack = track;
  isPlaying = true;
  progressValue = 0;
  if (progress) progress.style.width = '0%';
  if (barTitle) barTitle.textContent = track.title;
  if (barMeta) barMeta.textContent = track.meta;

  bar.classList.add('is-open');
  bar.inert = false;
  bar.setAttribute('aria-hidden', 'false');

  renderBar();
  startProgress();
  playBeatTick(track.bpm);
}

function togglePlayback() {
  if (!activeTrack) return;
  isPlaying = !isPlaying;
  renderBar();
  if (isPlaying) {
    startProgress();
    playBeatTick(activeTrack.bpm);
  } else {
    stopTimers();
  }
}

function closeAudioBar() {
  isPlaying = false;
  stopTimers();
  bar?.classList.remove('is-open');
  if (bar) {
    bar.inert = true;
    bar.setAttribute('aria-hidden', 'true');
  }
  renderBar();
}

function showToast(message: string) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.remove('hidden');
  if (toastTimer !== null) window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.add('hidden'), 3500);
}

function consultOnWhatsApp() {
  const trackName = activeTrack ? activeTrack.title : 'un beat';
  const text = `Hola, me interesa ${trackName} de 19 Laboratorio Produce. ¿Me das más info?`;
  const url = `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(text)}`;
  window.open(url, '_blank', 'noopener,noreferrer');
}

document.querySelectorAll<HTMLElement>('[data-open-track]').forEach((trigger) => {
  trigger.addEventListener('click', () => {
    const index = Number(trigger.dataset.openTrack);
    if (!Number.isNaN(index)) openAudioBar(index);
  });
});

playBtn?.addEventListener('click', togglePlayback);
document.querySelectorAll<HTMLElement>('[data-close-bar]').forEach((button) => {
  button.addEventListener('click', closeAudioBar);
});
document.querySelectorAll<HTMLElement>('[data-consult-whatsapp]').forEach((button) => {
  button.addEventListener('click', consultOnWhatsApp);
});

/* -------------------------------------------------------------------------- */
/*  Barra de catálogo: filtros y orden                                        */
/* -------------------------------------------------------------------------- */

const filterToggle = byId<HTMLButtonElement>('filter-toggle-btn');
const filterPanel = byId<HTMLDivElement>('filter-panel');
const filterPlus = byId<HTMLSpanElement>('filter-plus');
const filterPills = Array.from(document.querySelectorAll<HTMLButtonElement>('.filter-pill'));
const catalogItems = Array.from(document.querySelectorAll<HTMLElement>('.catalog-item'));

function applyFilter(category: string) {
  filterPills.forEach((pill) => {
    pill.setAttribute('aria-pressed', String(pill.dataset.filter === category));
  });
  catalogItems.forEach((item) => {
    const shouldDim = category !== 'all' && item.dataset.category !== category;
    item.classList.toggle('is-dimmed', shouldDim);
  });
}

filterToggle?.addEventListener('click', () => {
  if (!filterPanel) return;
  const isHidden = filterPanel.classList.toggle('hidden');
  const isOpen = !isHidden;
  filterToggle.setAttribute('aria-expanded', String(isOpen));
  if (filterPlus) filterPlus.style.transform = isOpen ? 'rotate(45deg)' : 'rotate(0deg)';
});

filterPills.forEach((pill) => {
  pill.addEventListener('click', () => applyFilter(pill.dataset.filter ?? 'all'));
});

const sortToggle = byId<HTMLButtonElement>('sort-toggle-btn');
const sortMenu = byId<HTMLDivElement>('sort-menu');
const sortLabel = byId<HTMLSpanElement>('sort-label');
const beatsGrid = byId<HTMLDivElement>('beats-grid');

const sorters: Record<SortKey, (a: HTMLElement, b: HTMLElement) => number> = {
  recientes: (a, b) => (b.dataset.published ?? '').localeCompare(a.dataset.published ?? ''),
  populares: (a, b) => Number(b.dataset.popularity ?? 0) - Number(a.dataset.popularity ?? 0),
  precio: (a, b) => Number(a.dataset.price ?? 0) - Number(b.dataset.price ?? 0),
};

function closeSortMenu() {
  sortMenu?.classList.add('hidden');
  sortToggle?.setAttribute('aria-expanded', 'false');
}

function applySort(key: SortKey) {
  const option = sortOptions.find((item) => item.key === key);
  if (!option) return;

  if (beatsGrid) {
    const cards = Array.from(beatsGrid.querySelectorAll<HTMLElement>('[data-beat-card]'));
    cards.sort(sorters[key]).forEach((card) => beatsGrid.appendChild(card));
  }

  if (sortLabel) sortLabel.textContent = option.label;
  closeSortMenu();
  showToast(`Ordenado por: ${option.button}`);
}

sortToggle?.addEventListener('click', () => {
  if (!sortMenu) return;
  const isHidden = sortMenu.classList.toggle('hidden');
  sortToggle.setAttribute('aria-expanded', String(!isHidden));
});

sortMenu?.querySelectorAll<HTMLButtonElement>('[data-sort]').forEach((button) => {
  button.addEventListener('click', () => {
    const key = button.dataset.sort as SortKey | undefined;
    if (key) applySort(key);
  });
});

/* -------------------------------------------------------------------------- */
/*  Menú móvil                                                                */
/* -------------------------------------------------------------------------- */

const mobileMenuBtn = byId<HTMLButtonElement>('mobile-menu-btn');
const mobileMenu = byId<HTMLDivElement>('mobile-menu');

function closeMobileMenu() {
  mobileMenu?.classList.remove('is-open');
  mobileMenuBtn?.setAttribute('aria-expanded', 'false');
}

mobileMenuBtn?.addEventListener('click', () => {
  if (!mobileMenu) return;
  const isOpen = mobileMenu.classList.toggle('is-open');
  mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
});

document.querySelectorAll<HTMLElement>('[data-mobile-link]').forEach((link) => {
  link.addEventListener('click', closeMobileMenu);
});

/* -------------------------------------------------------------------------- */
/*  Cierres globales (Escape y click fuera)                                   */
/* -------------------------------------------------------------------------- */

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  closeSortMenu();
  closeMobileMenu();
});

document.addEventListener('click', (event) => {
  const target = event.target as Node | null;
  if (!target) return;

  if (
    sortMenu &&
    !sortMenu.classList.contains('hidden') &&
    !sortMenu.contains(target) &&
    !sortToggle?.contains(target)
  ) {
    closeSortMenu();
  }

  if (
    mobileMenu?.classList.contains('is-open') &&
    !mobileMenu.contains(target) &&
    !mobileMenuBtn?.contains(target)
  ) {
    closeMobileMenu();
  }
});

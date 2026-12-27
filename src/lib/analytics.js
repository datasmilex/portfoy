/*
 * Google Analytics through Firebase. Nothing loads until the visitor accepts.
 *
 * GA already records source, country, device and engagement time. On top of it:
 *   tikla_<name>  a click          (tikla_patikutu, tikla_whatsapp, tikla_instagram)
 *   bakis_<name>  time on screen   (bakis_patikutu), seconds in the event value
 * The name is part of the event so it shows in the default Events report,
 * without registering custom dimensions.
 */
// Public by design: a Firebase web config only identifies the project.
const FIREBASE_CONFIG = {
  apiKey: 'AIzaSyAnWp03m-sHz5yxWPhOdzIPj1xnL90P7xw',
  authDomain: 'yunovax-site.firebaseapp.com',
  projectId: 'yunovax-site',
  storageBucket: 'yunovax-site.firebasestorage.app',
  messagingSenderId: '930164866117',
  appId: '1:930164866117:web:22059904ef93dbc774772c',
  measurementId: 'G-XW8ELBS5DQ',
};

const CONSENT_KEY = 'analytics-consent';
const MIN_SECONDS = 1;

export function getConsent() {
  try {
    return localStorage.getItem(CONSENT_KEY);
  } catch {
    return null;
  }
}

export function setConsent(value) {
  try {
    localStorage.setItem(CONSENT_KEY, value);
  } catch {
    /* storage unavailable */
  }
}

const slug = (text) =>
  String(text)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_|_$/g, '')
    .slice(0, 30);

function clickName(el) {
  if (el.dataset.track) return el.dataset.track;
  const card = el.closest('article[id]');
  if (card) return card.id;
  const href = el.getAttribute('href') || '';
  if (href.startsWith('#')) return `menu_${href.slice(1)}`;
  if (el.hostname) return el.hostname.replace(/^(www|open|tr)\./, '').split('.')[0];
  return null;
}

function trackClicks(send) {
  const onClick = (e) => {
    const el = e.target.closest?.('a, button');
    const name = el && clickName(el);
    if (name) send(`tikla_${slug(name)}`);
  };
  // Clicks inside the Spotify iframe are invisible; focus moving into it is not.
  const onBlur = () => {
    if (document.activeElement?.closest?.('#muzik')) send('tikla_spotify_calar');
  };
  document.addEventListener('click', onClick, true);
  window.addEventListener('blur', onBlur);
  return () => {
    document.removeEventListener('click', onClick, true);
    window.removeEventListener('blur', onBlur);
  };
}

function trackViewTime(send) {
  const visible = new Map(); // id -> time it came on screen
  const total = new Map(); // id -> ms not yet sent

  const pause = (id) => {
    if (!visible.has(id)) return;
    total.set(id, (total.get(id) || 0) + performance.now() - visible.get(id));
    visible.delete(id);
  };
  const onEntries = (entries) =>
    entries.forEach(({ target, isIntersecting }) => {
      pause(target.id);
      if (isIntersecting && !document.hidden) visible.set(target.id, performance.now());
    });

  // A card counts when most of it shows; a section when it crosses mid-screen.
  const cards = new IntersectionObserver(onEntries, { threshold: 0.6 });
  const sections = new IntersectionObserver(onEntries, { rootMargin: '-50% 0px -50% 0px' });
  const observe = () => {
    document.querySelectorAll('article[id]').forEach((el) => cards.observe(el));
    document.querySelectorAll('main > section[id], footer[id]').forEach((el) => sections.observe(el));
  };
  observe();

  const flush = () => {
    [...visible.keys()].forEach(pause);
    total.forEach((ms, id) => {
      const seconds = Math.round(ms / 1000);
      if (seconds >= MIN_SECONDS) send(`bakis_${slug(id)}`, { value: seconds });
    });
    total.clear();
  };
  const onVisibility = () => {
    cards.disconnect();
    sections.disconnect();
    if (document.hidden) flush();
    else observe();
  };
  document.addEventListener('visibilitychange', onVisibility);
  return () => {
    document.removeEventListener('visibilitychange', onVisibility);
    cards.disconnect();
    sections.disconnect();
  };
}

/** Starts tracking and returns a cleanup function. */
export function startAnalytics() {
  let stopped = false;
  let cleanups = [];

  (async () => {
    const [{ initializeApp, getApps }, { getAnalytics, isSupported, logEvent }] = await Promise.all([
      import('firebase/app'),
      import('firebase/analytics'),
    ]);
    if (stopped || !(await isSupported()) || stopped) return;
    const analytics = getAnalytics(getApps()[0] || initializeApp(FIREBASE_CONFIG));
    const send = (name, params) => logEvent(analytics, name, params);
    cleanups = [trackClicks(send), trackViewTime(send)];
  })().catch(() => {
    /* blocked by the browser or an extension: the site works without it */
  });

  return () => {
    stopped = true;
    cleanups.forEach((fn) => fn());
  };
}

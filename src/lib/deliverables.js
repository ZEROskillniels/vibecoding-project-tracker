import { createLocalStorageStore } from './local-storage.js';

const ANCHOR_STORAGE_VERSION = 3;
const DEFAULT_URL_VERSION = { presentation: 3, demo: 1, report: 2, documentation: 1 };

const ANCHORS = [
  {
    id: 'presentation',
    label: 'Presentation',
    url: 'https://github.com/ZEROskillniels/vibecoding-project-tracker/blob/main/output/presentations/VISIONkanban-Pitch-EN.pptx',
  },
  { id: 'demo', label: 'Demo', url: 'https://visionkanban.vercel.app/' },
  {
    id: 'report',
    label: 'Report',
    url: 'https://github.com/ZEROskillniels/vibecoding-project-tracker/blob/main/output/pdf/visionkanban-hackathon-report.pdf',
  },
  {
    id: 'documentation',
    label: 'Documentation',
    url: 'https://github.com/ZEROskillniels/vibecoding-project-tracker/blob/main/README.md',
  },
];

export const anchorStore = createLocalStorageStore('vibetracker.anchors');

function isWebUrl(value) {
  if (typeof value !== 'string' || !/^https?:\/\//i.test(value)) return false;
  try {
    return Boolean(new URL(value).hostname);
  } catch {
    return false;
  }
}

export function anchorsFromSnapshot(snapshot) {
  let stored = [];
  let storedVersion = 0;
  try {
    const parsed = JSON.parse(snapshot);
    if (Array.isArray(parsed)) {
      stored = parsed;
    } else if (Array.isArray(parsed?.anchors)) {
      stored = parsed.anchors;
      storedVersion = parsed.version ?? 1;
    }
  } catch {
    // Keep the four fixed slots available if their stored data is malformed.
  }

  return ANCHORS.map(anchor => {
    const saved = stored.find(item => item?.id === anchor.id);
    // A null from before the link was introduced is an unfilled slot.
    const canClearDefault = storedVersion >= DEFAULT_URL_VERSION[anchor.id];
    if (isWebUrl(saved?.url) || (canClearDefault && saved?.url === null)) {
      return { ...anchor, url: saved.url };
    }
    return anchor;
  });
}

export function saveAnchorUrl(id, previousUrl, value) {
  const url = value.trim() || null;
  if (url && !isWebUrl(url)) return 'Enter a full URL starting with https:// or http://.';

  const anchors = anchorsFromSnapshot(anchorStore.read());
  const anchor = anchors.find(item => item.id === id);
  if (!anchor) return 'This deliverable is unavailable.';
  if (anchor.url === url) return null;
  if (anchor.url !== previousUrl) return 'This link changed in another tab. Press Escape to load the latest link.';

  try {
    anchorStore.write({
      version: ANCHOR_STORAGE_VERSION,
      anchors: anchors.map(item => item.id === id ? { ...item, url } : item),
    });
  } catch {
    return 'Your browser could not save the link. Check that site storage is available and try again.';
  }
  return null;
}

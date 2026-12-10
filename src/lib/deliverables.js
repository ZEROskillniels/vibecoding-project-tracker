import { createLocalStorageStore } from './local-storage.js';

const ANCHORS = [
  { id: 'presentation', label: 'Presentation' },
  { id: 'demo', label: 'Demo' },
  { id: 'report', label: 'Report' },
  { id: 'documentation', label: 'Documentation' },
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
  try {
    const parsed = JSON.parse(snapshot);
    if (Array.isArray(parsed)) stored = parsed;
  } catch {
    // Keep the four fixed slots available if their stored data is malformed.
  }

  return ANCHORS.map(anchor => {
    const saved = stored.find(item => item?.id === anchor.id);
    return { ...anchor, url: isWebUrl(saved?.url) ? saved.url : null };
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
    anchorStore.write(anchors.map(item => item.id === id ? { ...item, url } : item));
  } catch {
    return 'Your browser could not save the link. Check that site storage is available and try again.';
  }
  return null;
}

export function createLocalStorageStore(key) {
  const changeEvent = `visionkanban:storage:${key}`;

  function read() {
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  function subscribe(onChange) {
    function onStorage(event) {
      if (event.key === key || event.key === null) onChange();
    }

    window.addEventListener('storage', onStorage);
    window.addEventListener(changeEvent, onChange);
    return () => {
      window.removeEventListener('storage', onStorage);
      window.removeEventListener(changeEvent, onChange);
    };
  }

  function write(value) {
    window.localStorage.setItem(key, JSON.stringify(value));
    window.dispatchEvent(new Event(changeEvent));
  }

  return { read, subscribe, write };
}

export function readServerSnapshot() {
  return null;
}

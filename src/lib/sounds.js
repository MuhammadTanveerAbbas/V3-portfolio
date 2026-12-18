const SOUND_STORAGE_KEY = "portfolio-sound";
const POOL_SIZE = 3;

const FILES = {
  click: "mouse-click-sound.mp3",
  switch: "switch-sound.mp3",
};

let audioContext = null;
const buffers = {};
const pools = {};

function getContext() {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return null;
  if (!audioContext || audioContext.state === "closed") {
    audioContext = new AudioContextClass();
  }
  if (audioContext.state === "suspended") {
    audioContext.resume().catch(() => {});
  }
  return audioContext;
}

function createPool(key) {
  const items = [];
  for (let index = 0; index < POOL_SIZE; index += 1) {
    const audio = new Audio(`${import.meta.env.BASE_URL}Sounds/${FILES[key]}`);
    audio.preload = "auto";
    audio.load();
    items.push(audio);
  }
  pools[key] = { items, index: 0 };
  return pools[key];
}

function getPool(key) {
  return pools[key] || createPool(key);
}

function loadBuffer(key) {
  const context = getContext();
  if (!context) return;
  fetch(`${import.meta.env.BASE_URL}Sounds/${FILES[key]}`)
    .then((response) => response.arrayBuffer())
    .then((data) => context.decodeAudioData(data))
    .then((buffer) => {
      buffers[key] = buffer;
    })
    .catch(() => {
      // Fall back to the audio element pool.
    });
}

export function getSoundEnabled() {
  try {
    return window.localStorage.getItem(SOUND_STORAGE_KEY) !== "off";
  } catch {
    return true;
  }
}

export function setSoundEnabled(enabled) {
  try {
    window.localStorage.setItem(SOUND_STORAGE_KEY, enabled ? "on" : "off");
  } catch {
    // Storage can be unavailable in private mode.
  }
}

export function preloadSounds() {
  if (typeof window === "undefined") return;
  loadBuffer("click");
  loadBuffer("switch");
  if (typeof Audio !== "undefined") {
    getPool("click");
    getPool("switch");
  }
}

function playFromPool(key) {
  if (typeof Audio === "undefined") return;
  const pool = getPool(key);
  const audio = pool.items[pool.index];
  pool.index = (pool.index + 1) % POOL_SIZE;
  try {
    if (audio.currentTime > 0) audio.currentTime = 0;
    const result = audio.play();
    if (result && typeof result.catch === "function") {
      result.catch(() => {});
    }
  } catch {
    // A failing sound must never break the interaction.
  }
}

function play(key) {
  if (!getSoundEnabled()) return;

  const context = getContext();
  const buffer = buffers[key];

  if (context && buffer) {
    const start = () => {
      try {
        const source = context.createBufferSource();
        source.buffer = buffer;
        source.connect(context.destination);
        source.start();
        return true;
      } catch {
        return false;
      }
    };

    if (context.state === "running") {
      if (start()) return;
    } else if (context.state === "suspended") {
      // Mobile browsers keep the context locked until the first gesture.
      // Resume first, then start, so the very first tap is heard.
      context
        .resume()
        .then(() => {
          if (!start()) playFromPool(key);
        })
        .catch(() => playFromPool(key));
      return;
    }
  }

  playFromPool(key);
}

export function playClickSound() {
  play("click");
}

export function playSwitchSound() {
  play("switch");
}

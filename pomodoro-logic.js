// ─── Pomodoro Logic ──────────────────────────────────────────────────────────
// Pure functions and constants — no UI, no DOM, fully testable.

const NORMAL = { work: 25 * 60, rest: 5 * 60 };
const TEST   = { work: 15,      rest: 10 };
const COUNTDOWN_SECONDS = 5;

const WORK_PHRASES = [
  "You've got this 💪",
  "Deep work mode on 🎯",
  "Make it happen ✨",
  "Head down, eyes forward 🚀",
  "One thing at a time 🧩",
  "Flow state: loading... 💻",
  "This is your moment 🌟",
  "Do the thing. Do it now 🔥",
];

const REST_PHRASES = [
  "Breathe. You earned it ☕",
  "Step away from the screen 🌿",
  "Stretch your legs 🐾",
  "Hydrate, human 💧",
  "Look at something far away 👀",
  "You're doing great 🌸",
  "Rest is part of the work 🛋️",
  "Shake it out 🕺",
];

/**
 * Formats seconds into MM:SS string.
 * formatTime(90) → "01:30"
 */
function formatTime(seconds) {
  const m = Math.floor(seconds / 60).toString().padStart(2, '0');
  const s = (seconds % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}

/**
 * Returns a random item from an array.
 */
function randomPhrase(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

/**
 * Calculates the timer state after the browser was closed or laptop slept.
 *
 * @param {object} state - Saved state: { isWork, timeLeft, sessions }
 * @param {number} elapsedSeconds - How many seconds have passed since save
 * @param {object} config - Timer config, defaults to NORMAL (25/5 min)
 * @returns {{ isWork, timeLeft, sessions }}
 */
function calcStateAfterSleep(state, elapsedSeconds, config = NORMAL) {
  let remaining = state.timeLeft - elapsedSeconds;
  let isWork    = state.isWork;
  let sessions  = state.sessions || 0;

  // Handle one or more mode switches that happened during sleep
  while (remaining <= 0) {
    if (isWork) sessions++; // completed a work session
    isWork    = !isWork;
    remaining += isWork ? config.work : config.rest;
  }

  return { isWork, timeLeft: remaining, sessions };
}

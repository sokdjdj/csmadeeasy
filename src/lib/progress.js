/** localStorage-backed progress store (no framework, tiny). */
const KEY = 'csmadeeasy-progress-v1';

function read() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || {};
  } catch {
    return {};
  }
}

function write(state) {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch { /* storage unavailable — degrade silently */ }
}

export function getProgress() {
  return read();
}

/** Record a completed quiz: { [quizId]: { score, total, at } } */
export function recordQuiz(quizId, score, total) {
  const state = read();
  state.quizzes = state.quizzes || {};
  state.quizzes[quizId] = { score, total, at: Date.now() };
  write(state);
}

/** Mark a topic (notes section) as completed. */
export function markTopicDone(topicId) {
  const state = read();
  state.topicsDone = state.topicsDone || [];
  if (!state.topicsDone.includes(topicId)) state.topicsDone.push(topicId);
  write(state);
}

export function isTopicDone(topicId) {
  return (read().topicsDone || []).includes(topicId);
}

/** Highest hint level revealed for a tutorial question. */
export function recordHint(questionId, level) {
  const state = read();
  state.hints = state.hints || {};
  const prev = state.hints[questionId] || 0;
  if (level > prev) state.hints[questionId] = level;
  write(state);
}

export function getHintLevel(questionId) {
  return (read().hints || {})[questionId] || 0;
}

/** MCQ bank stats: per-topic attempts and wrong-question ids. */
export function recordMcq(topicId, questionId, correct) {
  const state = read();
  state.mcq = state.mcq || {};
  const t = (state.mcq[topicId] = state.mcq[topicId] || { seen: 0, right: 0, wrongIds: [] });
  t.seen += 1;
  if (correct) {
    // mastered on a later attempt: drop it from the missed list
    t.wrongIds = t.wrongIds.filter((id) => id !== questionId);
    t.right += 1;
  } else if (!t.wrongIds.includes(questionId)) {
    t.wrongIds.push(questionId);
  }
  write(state);
}

export function getMcqStats(topicId) {
  return (read().mcq || {})[topicId] || { seen: 0, right: 0, wrongIds: [] };
}

/** Clear the missed-question list for a bank (after a review session, say). */
export function clearMcqMissed(topicId) {
  const state = read();
  if (state.mcq && state.mcq[topicId]) {
    state.mcq[topicId].wrongIds = [];
    write(state);
  }
}

// ---------- dashboard analytics (schema v1-compatible additions) ----------

/** Per-question attempt log: questionKey -> [{ at, correct }]
 *  Written alongside the existing per-bank stats; old saved progress simply
 *  has no log yet and the dashboard degrades gracefully. */
export function recordAttempt(bankId, questionId, correct) {
  const state = read();
  state.attempts = state.attempts || {};
  const key = `${bankId}/${questionId}`;
  const list = (state.attempts[key] = state.attempts[key] || []);
  list.push({ at: Date.now(), correct });
  // keep the log bounded: last 20 attempts per question
  if (list.length > 20) state.attempts[key] = list.slice(-20);
  write(state);
}

export function getAttemptLog() {
  return read().attempts || {};
}

/**
 * Spaced-repetition queue for missed questions (dashboard + MCQ review).
 * Boxes: 1 = missed recently, 2 = answered right once since a miss,
 * 3+ = answered right repeatedly. A question graduates (leaves the queue)
 * after 2 consecutive corrects. Review interval by box: 1 day, 3 days, 7 days.
 * Returns [{ key, bankId, questionId, box, lastSeen, due }] sorted by due.
 */
export function getSrQueue() {
  const log = getAttemptLog();
  const out = [];
  for (const [key, attempts] of Object.entries(log)) {
    if (attempts.length === 0) continue;
    // find the current streak + whether ever missed
    let streak = 0;
    let everMissed = false;
    for (let i = attempts.length - 1; i >= 0; i--) {
      if (attempts[i].correct) streak++;
      else { everMissed = true; break; }
    }
    if (!everMissed) continue;         // never missed — not in the queue
    if (streak >= 2) continue;         // graduated
    const box = streak === 0 ? 1 : 2;
    const last = attempts[attempts.length - 1];
    const intervalDays = box === 1 ? 1 : 3;
    const due = last.at + intervalDays * 86400000;
    const [bankId, questionId] = key.split('/');
    out.push({ key, bankId, questionId, box, lastSeen: last.at, due, streak });
  }
  return out.sort((a, b) => a.due - b.due);
}

/** Mark a question reviewed now (dashboard one-click "review due now"). */
export function touchSr(bankId, questionId, correct) {
  recordAttempt(bankId, questionId, correct);
}

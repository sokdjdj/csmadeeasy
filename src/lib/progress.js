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

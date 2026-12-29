// Assigns stable ids to MCQ questions that lack them, at load time.
// Ids are derived from the question's position in its bank, so they stay
// stable across sessions as long as bank order does not change.
import { mcqBank } from './mcq.js';

export const mcqBankWithIds = mcqBank.map((bank) => ({
  ...bank,
  questions: bank.questions.map((q, i) => ({
    ...q,
    id: q.id != null ? q.id : `${bank.id}-q${i + 1}`,
  })),
}));

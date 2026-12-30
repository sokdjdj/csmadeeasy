// Explicit mapping from a notes chapter id to its MCQ bank id.
// Used by the "Drill this chapter in the MCQ Bank" links so navigation is
// deterministic — no word matching. The target bank id travels through the
// hash (#/mcq?bank=mcq-ch5), which works even before the MCQ page mounts.

export const chapterToBank = {
  ch2: 'mcq-ch2',
  ch3: 'mcq-ch3',
  ch4: 'mcq-ch4',
  ch5: 'mcq-ch5',
  ch6: 'mcq-ch6',
  ch7: 'mcq-ch7',
  ch8: 'mcq-ch8',
  ch9: 'mcq-ch9',
  ch10: 'mcq-ch10',
};

/** Resolve a notes chapter id to a bank id (null when unmapped). */
export function bankForChapter(chapterId) {
  return chapterToBank[chapterId] || null;
}

/**
 * Navigate to the MCQ bank for a chapter. The hash carries the bank id so
 * the MCQ page can read it on mount — no events, no mount-order races.
 */
export function drillChapter(chapterId) {
  const bankId = bankForChapter(chapterId);
  if (!bankId) {
    window.location.hash = '/mcq';
    return;
  }
  window.location.hash = `/mcq?bank=${bankId}`;
}

/** Parse the current hash for a ?bank= parameter (null when absent). */
export function bankFromHash() {
  const h = window.location.hash || '';
  const m = h.match(/[?&]bank=([a-z0-9-]+)/i);
  return m ? m[1] : null;
}

import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * requestAnimationFrame playback engine.
 *
 * Runs a generator of "frames" at a configurable steps-per-second. Consumers
 * render from React state (the current frame index), while CSS transitions
 * interpolate between frame changes — giving smooth continuous motion at any
 * speed. At high speeds multiple steps land within one rAF tick and are all
 * consumed, keeping playback correct.
 */
export function usePlayer({ framesRef, render, getSpeed }) {
  const [playing, setPlaying] = useState(false);
  const [stepIdx, setStepIdx] = useState(0);
  const rafRef = useRef(null);
  const lastTimeRef = useRef(null);
  const accRef = useRef(0);

  // keep live callbacks in refs so the rAF effect never needs to re-run
  // (a re-created getSpeed identity would otherwise tear the loop down and
  // reset the timing accumulator on every render — visible as stutter)
  const getSpeedRef = useRef(getSpeed);
  getSpeedRef.current = getSpeed;
  const renderRef = useRef(render);
  renderRef.current = render;

  const stop = useCallback(() => {
    setPlaying(false);
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    lastTimeRef.current = null;
    accRef.current = 0;
  }, []);

  // single rAF loop, started/stopped only by `playing`
  useEffect(() => {
    if (!playing) return undefined;

    const tick = (t) => {
      rafRef.current = requestAnimationFrame(tick);
      if (lastTimeRef.current == null) {
        lastTimeRef.current = t;
        return;
      }
      const dt = t - lastTimeRef.current;
      lastTimeRef.current = t;

      const sps = stepsPerSecond(getSpeedRef.current());
      accRef.current += (dt / 1000) * sps;

      // frames were cleared mid-play (map/config switch): the loop must
      // die immediately, and NOT advance into an empty/short frame list
      if (framesRef.current.length === 0) {
        setPlaying(false);
        return;
      }

      let stepped = false;
      while (accRef.current >= 1) {
        accRef.current -= 1;
        const frames = framesRef.current;
        const finished = stepIdxRef.current >= frames.length - 1;
        if (finished) {
          setPlaying(false);
          break;
        }
        setStepIdx((prev) => Math.min(prev + 1, frames.length - 1));
        stepped = true;
        // at very high step rates, advance MULTIPLE frames per React update:
        // batch the skipped ones so the state engine is not flooded
        if (accRef.current >= 1) {
          const skip = Math.min(Math.floor(accRef.current), 30);
          accRef.current -= skip;
          setStepIdx((prev) => Math.min(prev + skip, frames.length - 1));
        }
      }
      renderRef.current({ t, frac: Math.min(accRef.current, 1), stepped });
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
      lastTimeRef.current = null;
    };
  }, [playing, framesRef]);

  // live mirror of stepIdx for the loop above (avoiding it as a dep)
  const stepIdxRef = useRef(stepIdx);
  stepIdxRef.current = stepIdx;

  const play = useCallback(() => {
    const frames = framesRef.current;
    if (stepIdxRef.current >= frames.length - 1) setStepIdx(0);
    setPlaying(true);
  }, [framesRef]);

  const step = useCallback(() => {
    stop();
    setStepIdx((prev) => Math.min(prev + 1, Math.max(framesRef.current.length - 1, 0)));
  }, [stop, framesRef]);

  const stepBack = useCallback(() => {
    stop();
    setStepIdx((prev) => Math.max(prev - 1, 0));
  }, [stop, framesRef]);

  const reset = useCallback(() => {
    stop();
    setStepIdx(0);
  }, [stop]);

  return { playing, stepIdx, setStepIdx, play, step, stepBack, stop, reset };
}

export function stepsPerSecond(speed) {
  // 1 -> ~0.8/s (slow-mo), 5 -> ~5/s, 10 -> ~30/s, 20 -> ~300/s.
  // Exponential so the top end races while the low end stays teachable.
  // Capped so React state updates stay coherent even at max speed.
  return Math.min(0.8 * Math.pow(1.5, speed - 1), 320);
}

import { useState, useCallback, useRef } from "react";
import type { Chord } from "../data/chords";

const STORAGE_KEY = "guitar-chord-scores";
const TIER_STORAGE_KEY = "guitar-chord-tier";
const MAX_SCORE = 5;
const PROMOTION_THRESHOLD = 4;
const DEMOTION_ZERO_COUNT = 3;

function loadScores(): Record<string, number> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveScores(scores: Record<string, number>) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(scores));
}

function loadTier(): 1 | 2 | 3 {
  try {
    const raw = localStorage.getItem(TIER_STORAGE_KEY);
    const val = raw ? Number(raw) : 1;
    return val >= 1 && val <= 3 ? (val as 1 | 2 | 3) : 1;
  } catch {
    return 1;
  }
}

function saveTier(tier: 1 | 2 | 3) {
  localStorage.setItem(TIER_STORAGE_KEY, String(tier));
}

const REPEAT_PROBABILITY = 0.15;

function pickChord(
  chords: Chord[],
  scores: Record<string, number>,
  currentIndex: number
): number {
  // Small chance to repeat the same chord so you can practice it twice
  if (currentIndex >= 0 && Math.random() < REPEAT_PROBABILITY) {
    return currentIndex;
  }

  // Find the minimum score among all chords
  const minScore = Math.min(...chords.map((c) => scores[c.name] ?? 0));

  // Pick randomly among chords with the lowest score, excluding current
  const candidates: number[] = [];
  for (let i = 0; i < chords.length; i++) {
    if ((scores[chords[i].name] ?? 0) === minScore && i !== currentIndex) {
      candidates.push(i);
    }
  }

  // If no candidates (current chord is the only one at min score), allow it
  if (candidates.length === 0) return currentIndex;

  return candidates[Math.floor(Math.random() * candidates.length)];
}

export function useSpacedRepetition(chords: Chord[]) {
  const [tier, setTier] = useState<1 | 2 | 3>(loadTier);
  const [scores, setScores] = useState<Record<string, number>>(loadScores);
  const tierChords = chords.filter((c) => c.tier === tier);
  const [chordIndex, setChordIndex] = useState(() =>
    pickChord(tierChords, loadScores(), -1)
  );
  const [isRevealed, setIsRevealed] = useState(false);

  const scoresRef = useRef(scores);
  scoresRef.current = scores;
  const tierRef = useRef(tier);
  tierRef.current = tier;

  const reveal = useCallback(() => {
    setIsRevealed(true);
  }, []);

  const advance = useCallback(
    (correct: boolean) => {
      const currentTier = tierRef.current;
      const currentTierChords = chords.filter((c) => c.tier === currentTier);
      const name = currentTierChords[chordIndex].name;
      const oldScore = scoresRef.current[name] ?? 0;
      const newScore = correct ? Math.min(oldScore + 1, MAX_SCORE) : 0;
      let nextScores = { ...scoresRef.current, [name]: newScore };
      let nextTier = currentTier;

      if (correct) {
        const allMastered = currentTierChords.every(
          (c) => (nextScores[c.name] ?? 0) >= PROMOTION_THRESHOLD
        );
        if (allMastered && nextTier < 3) {
          nextTier = (nextTier + 1) as 1 | 2 | 3;
        }
      } else {
        if (nextTier > 1) {
          const zeroCount = currentTierChords.filter(
            (c) => (nextScores[c.name] ?? 0) === 0
          ).length;
          if (zeroCount >= DEMOTION_ZERO_COUNT) {
            nextTier = 1;
            nextScores = {};
          }
        }
      }

      const tierChanged = nextTier !== currentTier;

      saveScores(nextScores);
      if (tierChanged) saveTier(nextTier);
      scoresRef.current = nextScores;
      tierRef.current = nextTier;

      setScores(nextScores);
      if (tierChanged) setTier(nextTier);
      setIsRevealed(false);

      const nextTierChords = tierChanged
        ? chords.filter((c) => c.tier === nextTier)
        : currentTierChords;
      setChordIndex(
        pickChord(nextTierChords, nextScores, tierChanged ? -1 : chordIndex)
      );
    },
    [chords, chordIndex]
  );

  const markCorrect = useCallback(() => advance(true), [advance]);
  const markWrong = useCallback(() => advance(false), [advance]);

  return {
    currentChord: tierChords[chordIndex],
    isRevealed,
    reveal,
    markCorrect,
    markWrong,
    scores,
    tier,
  };
}

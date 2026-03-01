import { useEffect } from "react";
import { chords, toFrench } from "../data/chords";
import { useSpacedRepetition } from "../hooks/useSpacedRepetition";
import ChordDiagram from "./ChordDiagram";

interface Props {
  onBack: () => void;
}

export default function Level2({ onBack }: Props) {
  const { currentChord, isRevealed, reveal, markCorrect, markWrong } =
    useSpacedRepetition(chords);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onBack();
        return;
      }
      if (!isRevealed) {
        if (e.key === " " || e.key === "Enter") {
          e.preventDefault();
          reveal();
        }
      } else {
        if (e.key === "1" || e.key === "ArrowLeft") markWrong();
        if (e.key === "2" || e.key === "ArrowRight") markCorrect();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isRevealed, reveal, markCorrect, markWrong, onBack]);

  return (
    <div className="level-screen">
      <button className="back-btn" onClick={onBack}>
        ← Back
      </button>
      <div className="card">
        <h1 className="chord-name">{currentChord.name} <span className="chord-name-fr">({toFrench(currentChord.name)})</span></h1>
        {isRevealed ? (
          <>
            <ChordDiagram chord={currentChord} />
            <div className="level2-actions">
              <button className="rate-btn rate-wrong" onClick={markWrong}>
                Missed it
              </button>
              <button className="rate-btn rate-right" onClick={markCorrect}>
                Got it
              </button>
            </div>
            <p className="hint">← or 1 = missed · → or 2 = got it</p>
          </>
        ) : (
          <>
            <button className="reveal-btn" onClick={reveal}>
              Show Answer
            </button>
            <p className="hint">Space or Enter to reveal · Esc = back</p>
          </>
        )}
      </div>
    </div>
  );
}

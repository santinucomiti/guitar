import { useEffect } from "react";
import { chords, toFrench } from "../data/chords";
import ChordDiagram from "./ChordDiagram";

interface Props {
  onBack: () => void;
}

export default function Level1({ onBack }: Props) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onBack();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onBack]);

  return (
    <div className="chord-library">
      <button className="back-btn" onClick={onBack}>
        ← Back
      </button>
      {[1, 2, 3].map((tier) => {
        const tierChords = chords.filter((c) => c.tier === tier);
        return (
          <div key={tier} className="tier-section">
            <h2 className="tier-title">Tier {tier}</h2>
            <div className="chord-grid">
              {tierChords.map((chord) => (
                <div key={chord.name} className="chord-grid-item">
                  <div className="chord-item-name">{chord.name}</div>
                  <div className="chord-item-name-fr">{toFrench(chord.name)}</div>
                  <ChordDiagram chord={chord} />
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

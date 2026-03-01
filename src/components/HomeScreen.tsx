import { useEffect } from "react";

interface Props {
  onSelectLevel: (level: "level1" | "level2") => void;
}

export default function HomeScreen({ onSelectLevel }: Props) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "1") onSelectLevel("level1");
      if (e.key === "2") onSelectLevel("level2");
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onSelectLevel]);

  return (
    <div className="home">
      <h1 className="home-title">Guitar Practice</h1>
      <div className="home-levels">
        <button
          className="level-card"
          onClick={() => onSelectLevel("level1")}
        >
          <span className="level-number">1</span>
          <span className="level-label">Free Practice</span>
          <span className="level-desc">See chord name &amp; diagram, press Enter for next</span>
        </button>
        <button
          className="level-card"
          onClick={() => onSelectLevel("level2")}
        >
          <span className="level-number">2</span>
          <span className="level-label">Flashcards</span>
          <span className="level-desc">Recall the chord, then check your answer</span>
        </button>
      </div>
      <p className="hint">Press 1 or 2 to select</p>
    </div>
  );
}

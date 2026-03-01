import { useState, useCallback } from "react";
import HomeScreen from "./components/HomeScreen";
import Level1 from "./components/Level1";
import Level2 from "./components/Level2";
import "./App.css";

type Screen = "home" | "level1" | "level2";

export default function App() {
  const [screen, setScreen] = useState<Screen>("home");

  const goHome = useCallback(() => setScreen("home"), []);

  return (
    <div className="app">
      {screen === "home" && <HomeScreen onSelectLevel={setScreen} />}
      {screen === "level1" && <Level1 onBack={goHome} />}
      {screen === "level2" && <Level2 onBack={goHome} />}
    </div>
  );
}

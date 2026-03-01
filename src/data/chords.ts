export interface Chord {
  name: string;
  frets: (number | null)[]; // 6 values, low E → high e. null = muted, 0 = open
  startFret: number;
  barres?: { fret: number; fromString: number; toString: number }[];
  tier: 1 | 2 | 3;
}

const NOTE_TO_FR: Record<string, string> = {
  C: "Do",
  D: "Ré",
  E: "Mi",
  F: "Fa",
  G: "Sol",
  A: "La",
  B: "Si",
};

export function toFrench(name: string): string {
  return name.replace(/^[A-G]/, (note) => NOTE_TO_FR[note] ?? note);
}

export const chords: Chord[] = [
  {
    name: "C",
    frets: [null, 3, 2, 0, 1, 0],
    startFret: 1,
    tier: 2,
  },
  {
    name: "D",
    frets: [null, null, 0, 2, 3, 2],
    startFret: 1,
    tier: 1,
  },
  {
    name: "E",
    frets: [0, 2, 2, 1, 0, 0],
    startFret: 1,
    tier: 1,
  },
  {
    name: "G",
    frets: [3, 2, 0, 0, 0, 3],
    startFret: 1,
    tier: 1,
  },
  {
    name: "A",
    frets: [null, 0, 2, 2, 2, 0],
    startFret: 1,
    tier: 1,
  },
  {
    name: "Am",
    frets: [null, 0, 2, 2, 1, 0],
    startFret: 1,
    tier: 1,
  },
  {
    name: "Dm",
    frets: [null, null, 0, 2, 3, 1],
    startFret: 1,
    tier: 2,
  },
  {
    name: "Em",
    frets: [0, 2, 2, 0, 0, 0],
    startFret: 1,
    tier: 1,
  },
  {
    name: "F",
    frets: [1, 1, 2, 3, 3, 1],
    startFret: 1,
    barres: [{ fret: 1, fromString: 0, toString: 5 }],
    tier: 2,
  },
  {
    name: "C7",
    frets: [null, 3, 2, 3, 1, 0],
    startFret: 1,
    tier: 3,
  },
  {
    name: "D7",
    frets: [null, null, 0, 2, 1, 2],
    startFret: 1,
    tier: 2,
  },
  {
    name: "E7",
    frets: [0, 2, 0, 1, 0, 0],
    startFret: 1,
    tier: 2,
  },
  {
    name: "A7",
    frets: [null, 0, 2, 0, 2, 0],
    startFret: 1,
    tier: 2,
  },
  {
    name: "G7",
    frets: [3, 2, 0, 0, 0, 1],
    startFret: 1,
    tier: 2,
  },
  {
    name: "B7",
    frets: [null, 2, 1, 2, 0, 2],
    startFret: 1,
    tier: 3,
  },
  {
    name: "Cmaj7",
    frets: [null, 3, 2, 0, 0, 0],
    startFret: 1,
    tier: 3,
  },
  {
    name: "Fmaj7",
    frets: [null, null, 3, 2, 1, 0],
    startFret: 1,
    tier: 3,
  },
  {
    name: "Dm7",
    frets: [null, null, 0, 2, 1, 1],
    startFret: 1,
    tier: 3,
  },
  {
    name: "Am7",
    frets: [null, 0, 2, 0, 1, 0],
    startFret: 1,
    tier: 3,
  },
  {
    name: "Em7",
    frets: [0, 2, 0, 0, 0, 0],
    startFret: 1,
    tier: 3,
  },
];

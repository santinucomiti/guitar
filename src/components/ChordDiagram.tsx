import type { Chord } from "../data/chords";

interface Props {
  chord: Chord;
}

const STRINGS = 6;
const FRETS = 4;
const STRING_SPACING = 30;
const FRET_SPACING = 36;
const PADDING_TOP = 36;
const PADDING_LEFT = 30;
const PADDING_RIGHT = 10;
const PADDING_BOTTOM = 10;
const DOT_RADIUS = 9;
const NUT_WIDTH = 5;

const width = PADDING_LEFT + (STRINGS - 1) * STRING_SPACING + PADDING_RIGHT;
const height = PADDING_TOP + FRETS * FRET_SPACING + PADDING_BOTTOM;

export default function ChordDiagram({ chord }: Props) {
  const isOpenPosition = chord.startFret === 1;

  const stringX = (s: number) => PADDING_LEFT + s * STRING_SPACING;
  const fretY = (f: number) => PADDING_TOP + f * FRET_SPACING;

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: '100%', height: 'auto' }}
    >
      {/* Nut or fret position label */}
      {isOpenPosition ? (
        <rect
          x={PADDING_LEFT - 1}
          y={PADDING_TOP - NUT_WIDTH}
          width={(STRINGS - 1) * STRING_SPACING + 2}
          height={NUT_WIDTH}
          fill="#e0e0e0"
          rx={1}
        />
      ) : (
        <text
          x={PADDING_LEFT - 18}
          y={fretY(0) + FRET_SPACING / 2 + 5}
          fill="#aaa"
          fontSize="14"
          fontFamily="sans-serif"
          textAnchor="middle"
        >
          {chord.startFret}
        </text>
      )}

      {/* Fret lines */}
      {Array.from({ length: FRETS + 1 }, (_, i) => (
        <line
          key={`fret-${i}`}
          x1={PADDING_LEFT}
          y1={fretY(i)}
          x2={stringX(STRINGS - 1)}
          y2={fretY(i)}
          stroke="#666"
          strokeWidth={1.5}
        />
      ))}

      {/* String lines */}
      {Array.from({ length: STRINGS }, (_, i) => (
        <line
          key={`string-${i}`}
          x1={stringX(i)}
          y1={PADDING_TOP}
          x2={stringX(i)}
          y2={fretY(FRETS)}
          stroke="#999"
          strokeWidth={i < 3 ? 2 : 1.2}
        />
      ))}

      {/* Open / Muted string indicators */}
      {chord.frets.map((fret, i) => {
        const x = stringX(i);
        const y = PADDING_TOP - 16;
        if (fret === 0) {
          return (
            <circle
              key={`open-${i}`}
              cx={x}
              cy={y}
              r={7}
              fill="none"
              stroke="#aaa"
              strokeWidth={1.5}
            />
          );
        }
        if (fret === null) {
          return (
            <text
              key={`mute-${i}`}
              x={x}
              y={y + 5}
              fill="#888"
              fontSize="16"
              fontFamily="sans-serif"
              textAnchor="middle"
            >
              ×
            </text>
          );
        }
        return null;
      })}

      {/* Barre indicators */}
      {chord.barres?.map((barre, i) => {
        const fretOffset = barre.fret - chord.startFret + 1;
        const y = fretY(fretOffset) - FRET_SPACING / 2;
        const x1 = stringX(barre.fromString);
        const x2 = stringX(barre.toString);
        return (
          <rect
            key={`barre-${i}`}
            x={Math.min(x1, x2) - DOT_RADIUS}
            y={y - DOT_RADIUS + 1}
            width={Math.abs(x2 - x1) + DOT_RADIUS * 2}
            height={DOT_RADIUS * 2 - 2}
            rx={DOT_RADIUS - 1}
            fill="#e0e0e0"
          />
        );
      })}

      {/* Finger dots */}
      {chord.frets.map((fret, i) => {
        if (fret === null || fret === 0) return null;
        // Skip individual dots for strings covered by a barre at this fret
        if (
          chord.barres?.some(
            (b) =>
              b.fret === fret &&
              i >= Math.min(b.fromString, b.toString) &&
              i <= Math.max(b.fromString, b.toString)
          )
        ) {
          return null;
        }
        const fretOffset = fret - chord.startFret + 1;
        const x = stringX(i);
        const y = fretY(fretOffset) - FRET_SPACING / 2;
        return (
          <circle
            key={`dot-${i}`}
            cx={x}
            cy={y}
            r={DOT_RADIUS}
            fill="#e0e0e0"
          />
        );
      })}
    </svg>
  );
}

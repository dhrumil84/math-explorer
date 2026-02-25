import { useState, useMemo } from 'react';
import { C, binomial } from '../theme.js';
import { FunFact, Slider, Toggle } from '../components.jsx';

export default function PascalTab() {
  const [rows, setRows] = useState(10);
  const [showOddEven, setShowOddEven] = useState(false);
  const [showSums, setShowSums] = useState(false);
  const [hoveredCell, setHoveredCell] = useState(null);

  const triangle = useMemo(() => {
    const t = [];
    for (let n = 0; n < rows; n++) {
      const row = [];
      for (let k = 0; k <= n; k++) row.push(binomial(n, k));
      t.push(row);
    }
    return t;
  }, [rows]);

  const cellSize = rows <= 10 ? 40 : rows <= 14 ? 32 : 24;
  const fontSize = rows <= 10 ? 12 : rows <= 14 ? 10 : 8;

  return (
    <div>
      <p style={{ color: C.muted, fontFamily: "'Nunito', sans-serif", fontSize: 14.5, lineHeight: 1.7, marginBottom: 12 }}>
        Each number is the sum of the two numbers above it. Hover over any cell to see!
      </p>

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 10 }}>
        <Toggle label="Odd / Even" checked={showOddEven} onChange={setShowOddEven} color={C.y} />
        <Toggle label="Row Sums" checked={showSums} onChange={setShowSums} color={C.b} />
      </div>

      <Slider label="Rows" value={rows} onChange={setRows} min={4} max={18} color={C.r} />

      {showOddEven && (
        <FunFact emoji="🔍">
          See the <span style={{ color: C.y, fontWeight: 700 }}>yellow odd-number</span> pattern? That's a <strong style={{ color: C.pk }}>Sierpinski Triangle</strong> hiding inside!
        </FunFact>
      )}

      <div style={{ overflowX: "auto", padding: "8px 0" }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 2, minWidth: "fit-content" }}>
          {triangle.map((row, n) => (
            <div key={n} style={{ display: "flex", gap: 2, alignItems: "center" }}>
              {row.map((val, k) => {
                const isOdd = val % 2 !== 0;
                const isHovered = hoveredCell && hoveredCell.n === n && hoveredCell.k === k;
                const isParent = hoveredCell && hoveredCell.n === n + 1 && (hoveredCell.k === k || hoveredCell.k === k + 1);
                let bg = C.surfaceLight;
                if (showOddEven) bg = isOdd ? C.y : C.evenCell;
                if (isHovered) bg = C.r;
                if (isParent) bg = C.g;
                return (
                  <div key={k}
                    onMouseEnter={() => setHoveredCell({ n, k })}
                    onMouseLeave={() => setHoveredCell(null)}
                    style={{
                      width: cellSize, height: cellSize, borderRadius: 8,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      background: bg,
                      color: (isHovered || isParent || (showOddEven && isOdd)) ? "#000" : C.text,
                      fontFamily: "'Fredoka', sans-serif", fontWeight: 600, fontSize,
                      cursor: "pointer", transition: "all 0.2s ease",
                      transform: isHovered ? "scale(1.2)" : isParent ? "scale(1.1)" : "scale(1)",
                      boxShadow: isHovered ? `0 0 14px ${C.r}66` : isParent ? `0 0 10px ${C.g}66` : "none",
                    }}
                  >{val}</div>
                );
              })}
              {showSums && (
                <div style={{
                  marginLeft: 8, color: C.b, fontFamily: "'Fredoka', sans-serif",
                  fontWeight: 700, fontSize: fontSize + 1, minWidth: 34, textAlign: "left",
                }}>= {Math.pow(2, n)}</div>
              )}
            </div>
          ))}
        </div>
      </div>

      {hoveredCell && hoveredCell.n > 0 && (
        <div style={{
          textAlign: "center", color: C.text, fontFamily: "'Nunito', sans-serif", fontSize: 14,
          marginTop: 6, padding: "8px 14px", background: C.surface, borderRadius: 12, border: `1px solid #3a3870`,
        }}>
          <span style={{ color: C.g, fontWeight: 700 }}>{binomial(hoveredCell.n - 1, hoveredCell.k - 1) || 0}</span>
          {" + "}
          <span style={{ color: C.g, fontWeight: 700 }}>{binomial(hoveredCell.n - 1, hoveredCell.k) || 0}</span>
          {" = "}
          <span style={{ color: C.r, fontWeight: 700 }}>{binomial(hoveredCell.n, hoveredCell.k)}</span>
        </div>
      )}

      {showSums && (
        <FunFact emoji="🔗">
          Row sums are powers of 2! Mersenne primes (2ᵖ − 1) are just one less than these row sums — that's the hidden connection.
        </FunFact>
      )}
    </div>
  );
}

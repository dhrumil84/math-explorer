import { useState, useCallback, useEffect, useRef } from 'react';
import { C } from '../theme.js';
import { FunFact, Slider, Toggle } from '../components.jsx';

export default function SierpinskiTab() {
  const [depth, setDepth] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [showChaosGame, setShowChaosGame] = useState(false);
  const [chaosPoints, setChaosPoints] = useState([]);
  const animRef = useRef(null);

  const drawSierpinski = useCallback((ctx, x, y, size, d, maxD) => {
    if (d >= maxD) {
      ctx.beginPath();
      ctx.moveTo(x, y); ctx.lineTo(x + size, y);
      ctx.lineTo(x + size / 2, y - size * Math.sin(Math.PI / 3));
      ctx.closePath();
      ctx.fillStyle = `hsl(${(d * 60 + 340) % 360}, 80%, 65%)`;
      ctx.fill();
      return;
    }
    const half = size / 2;
    const h = half * Math.sin(Math.PI / 3);
    drawSierpinski(ctx, x, y, half, d + 1, maxD);
    drawSierpinski(ctx, x + half, y, half, d + 1, maxD);
    drawSierpinski(ctx, x + half / 2, y - h, half, d + 1, maxD);
  }, []);

  const canvasRef = useCallback((canvas) => {
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const size = canvas.width * 0.88;
    drawSierpinski(ctx, (canvas.width - size) / 2, canvas.height - 20, size, 0, depth);
  }, [depth, drawSierpinski]);

  useEffect(() => {
    if (!showChaosGame) { setChaosPoints([]); if (animRef.current) cancelAnimationFrame(animRef.current); return; }
    const verts = [{ x: 200, y: 20 }, { x: 20, y: 330 }, { x: 380, y: 330 }];
    let pt = { x: 200, y: 175 }, pts = [], frame = 0;
    const step = () => {
      for (let i = 0; i < 15; i++) {
        const v = verts[Math.floor(Math.random() * 3)];
        pt = { x: (pt.x + v.x) / 2, y: (pt.y + v.y) / 2 };
        pts.push({ ...pt });
      }
      frame++;
      setChaosPoints([...pts]);
      if (frame < 250) animRef.current = requestAnimationFrame(step);
    };
    animRef.current = requestAnimationFrame(step);
    return () => { if (animRef.current) cancelAnimationFrame(animRef.current); };
  }, [showChaosGame]);

  const animateGrowth = () => {
    setIsAnimating(true); setDepth(0);
    let d = 0;
    const iv = setInterval(() => { d++; setDepth(d); if (d >= 7) { clearInterval(iv); setIsAnimating(false); } }, 700);
  };

  return (
    <div>
      <p style={{ color: C.muted, fontFamily: "'Nunito', sans-serif", fontSize: 14.5, lineHeight: 1.7, marginBottom: 12 }}>
        Start with a triangle, cut out the middle, and repeat forever!
      </p>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 10 }}>
        <button onClick={animateGrowth} disabled={isAnimating} style={{
          padding: "7px 20px", borderRadius: 30, border: `2px solid ${C.g}`,
          background: C.g + "33", color: C.g, fontFamily: "'Fredoka', sans-serif",
          fontSize: 13, fontWeight: 600, cursor: isAnimating ? "wait" : "pointer",
        }}>{isAnimating ? "Growing..." : "▶ Animate"}</button>
        <Toggle label="Chaos Game" checked={showChaosGame} onChange={setShowChaosGame} color={C.p} />
      </div>
      {!showChaosGame && <Slider label="Depth" value={depth} onChange={setDepth} min={0} max={7} color={C.g} />}
      {!showChaosGame ? (
        <div style={{ display: "flex", justifyContent: "center", margin: "8px 0" }}>
          <canvas ref={canvasRef} width={400} height={370} style={{ maxWidth: "100%", borderRadius: 16, background: C.surface }} />
        </div>
      ) : (
        <div style={{ display: "flex", justifyContent: "center", margin: "8px 0" }}>
          <svg width={400} height={360} style={{ maxWidth: "100%", borderRadius: 16, background: C.surface }}>
            {chaosPoints.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r={1} fill={`hsl(${(i * 0.08) % 360}, 80%, 65%)`} opacity={0.8} />)}
            <circle cx={200} cy={20} r={5} fill={C.r} /><circle cx={20} cy={330} r={5} fill={C.g} /><circle cx={380} cy={330} r={5} fill={C.b} />
          </svg>
        </div>
      )}
      <FunFact emoji={showChaosGame ? "🎲" : "📐"}>
        {showChaosGame
          ? "Pick a random corner, move halfway there, repeat. The dots always form a Sierpinski triangle — order from randomness!"
          : `Depth ${depth}: ${Math.pow(3, depth)} triangles. The shape gets more detailed but its area shrinks to zero!`}
      </FunFact>
    </div>
  );
}

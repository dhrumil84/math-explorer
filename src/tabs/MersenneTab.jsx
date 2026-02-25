import { useState, useMemo } from 'react';
import { C, isPrime } from '../theme.js';
import { FunFact, Slider } from '../components.jsx';

export default function MersenneTab() {
  const [maxP, setMaxP] = useState(19);

  const primes = useMemo(() => {
    const result = [];
    for (let p = 2; p <= maxP; p++) {
      if (!isPrime(p)) continue;
      const val = Math.pow(2, p) - 1;
      const isMP = isPrime(val);
      result.push({ p, val, isMP, perf: isMP ? Math.pow(2, p - 1) * val : null });
    }
    return result;
  }, [maxP]);

  return (
    <div>
      <p style={{ color: C.muted, fontFamily: "'Nunito', sans-serif", fontSize: 14.5, lineHeight: 1.7, marginBottom: 12 }}>
        Take 2ᵖ − 1. Is it prime? Those special ones are <strong style={{ color: C.pk }}>Mersenne Primes</strong>!
      </p>
      <Slider label="Check up to p =" value={maxP} onChange={setMaxP} min={5} max={31} color={C.pk} />
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        <div style={{
          display: "grid", gridTemplateColumns: "50px 1fr 70px 1fr", gap: 6, padding: "6px 10px",
          color: C.muted, fontFamily: "'Nunito', sans-serif", fontSize: 11, fontWeight: 700,
          textTransform: "uppercase", letterSpacing: 1,
        }}><div>p</div><div>2ᵖ − 1</div><div>Prime?</div><div>Perfect #</div></div>
        {primes.map(({ p, val, isMP, perf }, i) => (
          <div key={p} style={{
            display: "grid", gridTemplateColumns: "50px 1fr 70px 1fr", gap: 6, padding: "10px",
            background: isMP ? C.g + "12" : C.surface, borderRadius: 12,
            border: `2px solid ${isMP ? C.g + "44" : "transparent"}`, alignItems: "center",
            animation: `fadeSlideIn 0.3s ease ${i * 0.04}s both`,
          }}>
            <div style={{ fontFamily: "'Fredoka', sans-serif", fontWeight: 700, fontSize: 16, color: C.p }}>{p}</div>
            <div style={{ fontFamily: "'Fredoka', sans-serif", fontSize: 14, color: C.text }}>
              <span style={{ color: C.b }}>2</span><sup style={{ fontSize: 10 }}>{p}</sup>
              <span style={{ color: C.muted }}> − 1 = </span>
              <span style={{ color: isMP ? C.g : C.r, fontWeight: 700 }}>{val.toLocaleString()}</span>
            </div>
            <div style={{ fontSize: 18 }}>{isMP ? "✅" : "❌"}</div>
            <div style={{ fontFamily: "'Fredoka', sans-serif", fontSize: 13, color: C.y, fontWeight: 600 }}>
              {perf ? perf.toLocaleString() : "—"}
            </div>
          </div>
        ))}
      </div>
      <FunFact emoji="✨">
        A <strong style={{ color: C.y }}>perfect number</strong> equals the sum of its divisors: 6 = 1+2+3, 28 = 1+2+4+7+14. Every even perfect number comes from a Mersenne prime!
      </FunFact>
    </div>
  );
}

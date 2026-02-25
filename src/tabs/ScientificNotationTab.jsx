import { useState } from 'react';
import { C } from '../theme.js';
import { TabButton, FunFact, Slider } from '../components.jsx';

const ConvertSection = () => {
  const [input, setInput] = useState("45000");
  const [showAnswer, setShowAnswer] = useState(false);

  const parseInput = (str) => {
    const n = parseFloat(str);
    if (isNaN(n) || n === 0) return null;
    const absN = Math.abs(n);
    let exp = Math.floor(Math.log10(absN));
    let coef = absN / Math.pow(10, exp);
    coef = Math.round(coef * 1e6) / 1e6;
    if (coef >= 10) { coef /= 10; exp += 1; }
    if (n < 0) coef = -coef;
    return { coef, exp, original: n };
  };

  const result = parseInput(input);

  const challenges = [
    { label: "Speed of sound (m/s)", value: "343" },
    { label: "Earth's age (years)", value: "4500000000" },
    { label: "Width of a virus (meters)", value: "0.0000001" },
    { label: "US national debt ($)", value: "36000000000000" },
    { label: "A water molecule (meters)", value: "0.000000000275" },
  ];

  return (
    <div>
      <p style={{ color: C.muted, fontFamily: "'Nunito', sans-serif", fontSize: 14, marginBottom: 12 }}>
        Type any number and convert it to scientific notation. Or try one of the challenges!
      </p>

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 12 }}>
        {challenges.map(ch => (
          <button key={ch.value} onClick={() => { setInput(ch.value); setShowAnswer(false); }}
            style={{
              padding: "6px 14px", borderRadius: 20, border: `1px solid ${C.border}`,
              background: C.surfaceLight, color: C.muted, fontFamily: "'Nunito', sans-serif",
              fontSize: 12, cursor: "pointer", transition: "all 0.2s",
            }}
          >{ch.label}</button>
        ))}
      </div>

      <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 14 }}>
        <input
          type="text" value={input} onChange={e => { setInput(e.target.value); setShowAnswer(false); }}
          style={{
            flex: 1, padding: "12px 16px", borderRadius: 14, border: `2px solid ${C.cyan}44`,
            background: C.surface, color: C.text, fontFamily: "'Fredoka', sans-serif",
            fontSize: 20, outline: "none",
          }}
          placeholder="Enter a number..."
        />
        <button onClick={() => setShowAnswer(true)}
          style={{
            padding: "12px 20px", borderRadius: 14, border: `2px solid ${C.cyan}`,
            background: C.cyan + "22", color: C.cyan, fontFamily: "'Fredoka', sans-serif",
            fontSize: 16, fontWeight: 700, cursor: "pointer",
          }}
        >Convert!</button>
      </div>

      {showAnswer && result && (
        <div style={{
          background: C.cyan + "11", borderRadius: 18, padding: "18px 16px",
          border: `2px solid ${C.cyan}44`, textAlign: "center",
          animation: "fadeSlideIn 0.3s ease",
        }}>
          <div style={{ fontFamily: "'Nunito', sans-serif", fontSize: 13, color: C.muted, marginBottom: 6 }}>
            {input} in scientific notation is:
          </div>
          <div style={{ fontFamily: "'Fredoka', sans-serif", fontSize: 28, color: C.text }}>
            <span style={{ color: C.y }}>{result.coef}</span>
            <span style={{ color: C.muted }}> × </span>
            <span style={{ color: C.r }}>10<sup style={{ fontSize: 16 }}>{result.exp}</sup></span>
          </div>
          <div style={{ fontFamily: "'Nunito', sans-serif", fontSize: 13, color: C.muted, marginTop: 8 }}>
            {result.exp >= 0
              ? `Move the decimal ${result.exp} place${result.exp !== 1 ? "s" : ""} right to get back to the original`
              : `Move the decimal ${Math.abs(result.exp)} place${Math.abs(result.exp) !== 1 ? "s" : ""} left to get back to the original`}
          </div>
        </div>
      )}

      <FunFact emoji="🧪">
        Scientists use this every day! It's way easier to write <strong style={{ color: C.y }}>6.022 × 10²³</strong> than 602,200,000,000,000,000,000,000. That number is called <strong style={{ color: C.p }}>Avogadro's number</strong> — it's how many atoms are in a small handful of matter.
      </FunFact>
    </div>
  );
};

export default function ScientificNotationTab() {
  const [coefficient, setCoefficient] = useState(3);
  const [exponent, setExponent] = useState(5);
  const [activeSection, setActiveSection] = useState("build");

  const realWorldExamples = [
    { name: "Width of a hair", emoji: "💇", exp: -5, coef: 7, unit: "meters" },
    { name: "A red blood cell", emoji: "🔴", exp: -6, coef: 8, unit: "meters" },
    { name: "Speed of light", emoji: "💡", exp: 8, coef: 3, unit: "m/s" },
    { name: "Distance to Moon", emoji: "🌙", exp: 8, coef: 3.84, unit: "meters" },
    { name: "Distance to Sun", emoji: "☀️", exp: 11, coef: 1.5, unit: "meters" },
    { name: "Grains of sand on Earth", emoji: "🏖️", exp: 18, coef: 7.5, unit: "grains" },
    { name: "Stars in universe", emoji: "⭐", exp: 23, coef: 2, unit: "stars" },
    { name: "Atoms in your body", emoji: "⚛️", exp: 27, coef: 7, unit: "atoms" },
  ];

  const fullValue = coefficient * Math.pow(10, exponent);
  const formatBig = (n) => {
    if (Math.abs(n) >= 1) return n.toLocaleString("en-US", { maximumFractionDigits: 0 });
    return n.toFixed(Math.max(0, -exponent + 1));
  };

  const sections = [
    { id: "build", label: "Build a Number", color: C.g, icon: "🔧" },
    { id: "universe", label: "Cosmic Scale", color: C.p, icon: "🌌" },
    { id: "convert", label: "Convert", color: C.cyan, icon: "🔄" },
  ];

  return (
    <div>
      <p style={{ color: C.muted, fontFamily: "'Nunito', sans-serif", fontSize: 14.5, lineHeight: 1.7, marginBottom: 12 }}>
        Scientific notation is a shorthand for really big (or really tiny) numbers. Instead of writing all those zeros, you use powers of 10!
      </p>

      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 14 }}>
        {sections.map(s => (
          <TabButton key={s.id} active={activeSection === s.id} onClick={() => setActiveSection(s.id)} color={s.color}>
            {s.icon} {s.label}
          </TabButton>
        ))}
      </div>

      {activeSection === "build" && (
        <div>
          <Slider label="Coefficient" value={coefficient} onChange={setCoefficient} min={1} max={9} color={C.y} />
          <Slider label="Exponent" value={exponent} onChange={setExponent} min={-6} max={12} color={C.r} />

          <div style={{
            background: C.surface, borderRadius: 18, padding: "20px 16px", textAlign: "center",
            border: `2px solid ${C.g}33`, marginBottom: 14,
          }}>
            <div style={{ fontFamily: "'Fredoka', sans-serif", fontSize: 28, color: C.text }}>
              <span style={{ color: C.y }}>{coefficient}</span>
              <span style={{ color: C.muted }}> × </span>
              <span style={{ color: C.r }}>10<sup style={{ fontSize: 16 }}>{exponent}</sup></span>
            </div>
            <div style={{ marginTop: 10, color: C.g, fontFamily: "'Fredoka', sans-serif", fontSize: 18, fontWeight: 700, wordBreak: "break-all" }}>
              = {formatBig(fullValue)}
            </div>
          </div>

          <div style={{ fontFamily: "'Nunito', sans-serif", fontSize: 14, color: C.text, marginBottom: 8 }}>
            {exponent >= 0 ? "The exponent tells you how many places to slide the decimal point to the right:" : "A negative exponent slides the decimal to the left (making the number tiny):"}
          </div>

          <div style={{ background: C.surface, borderRadius: 16, padding: "16px", overflow: "auto" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 2, fontFamily: "'Fredoka', sans-serif", fontSize: 22, justifyContent: "center" }}>
              {exponent >= 0 ? (
                <>
                  <span style={{ color: C.y, fontWeight: 700 }}>{coefficient}</span>
                  {Array.from({ length: exponent }).map((_, i) => (
                    <span key={i} style={{
                      color: C.r, fontWeight: 600,
                      background: C.r + "22", borderRadius: 6, padding: "2px 4px", margin: "0 1px",
                      minWidth: 18, textAlign: "center",
                    }}>0</span>
                  ))}
                </>
              ) : (
                <>
                  <span style={{ color: C.muted }}>0.</span>
                  {Array.from({ length: Math.abs(exponent) - 1 }).map((_, i) => (
                    <span key={i} style={{
                      color: C.r, fontWeight: 600,
                      background: C.r + "22", borderRadius: 6, padding: "2px 4px", margin: "0 1px",
                      minWidth: 18, textAlign: "center",
                    }}>0</span>
                  ))}
                  <span style={{ color: C.y, fontWeight: 700 }}>{coefficient}</span>
                </>
              )}
            </div>
            <div style={{ textAlign: "center", marginTop: 8, color: C.muted, fontFamily: "'Nunito', sans-serif", fontSize: 13 }}>
              {exponent >= 0
                ? `The decimal moved ${exponent} place${exponent !== 1 ? "s" : ""} right → added ${exponent} zero${exponent !== 1 ? "s" : ""}`
                : `The decimal moved ${Math.abs(exponent)} place${Math.abs(exponent) !== 1 ? "s" : ""} left → number gets tiny`}
            </div>
          </div>

          <FunFact emoji="💡">
            Scientific notation always looks like <strong style={{ color: C.y }}>a number between 1-9</strong> times <strong style={{ color: C.r }}>a power of 10</strong>. The power of 10 basically counts the zeros!
          </FunFact>
        </div>
      )}

      {activeSection === "universe" && (
        <div>
          <p style={{ color: C.muted, fontFamily: "'Nunito', sans-serif", fontSize: 14, marginBottom: 12 }}>
            Here's why scientists need this notation — the universe has numbers too big and too small to write out!
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {realWorldExamples.map(({ name, unit, emoji, exp, coef }, i) => {
              const barWidth = Math.min(100, Math.max(8, ((exp + 8) / 35) * 100));
              return (
                <div key={i} style={{
                  padding: "12px 14px", background: C.surface, borderRadius: 14,
                  border: `1px solid ${C.border}`, display: "flex", flexDirection: "column", gap: 6,
                  animation: `fadeSlideIn 0.3s ease ${i * 0.06}s both`,
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <span style={{ fontSize: 22 }}>{emoji}</span>
                    <span style={{ fontFamily: "'Nunito', sans-serif", fontSize: 14, fontWeight: 700, color: C.text, flex: 1 }}>{name}</span>
                    <span style={{ fontFamily: "'Fredoka', sans-serif", fontSize: 15, color: C.p, fontWeight: 700 }}>
                      {coef} × 10<sup style={{ fontSize: 10 }}>{exp}</sup>
                    </span>
                  </div>
                  <div style={{ height: 6, borderRadius: 3, background: C.surfaceLight, overflow: "hidden" }}>
                    <div style={{
                      height: "100%", borderRadius: 3, width: barWidth + "%",
                      background: `linear-gradient(90deg, ${C.p}, ${C.pk})`,
                      transition: "width 0.5s ease",
                    }} />
                  </div>
                  <span style={{ fontFamily: "'Nunito', sans-serif", fontSize: 11, color: C.muted }}>{unit}</span>
                </div>
              );
            })}
          </div>

          <FunFact emoji="🤯">
            The difference between the smallest thing here (a blood cell at 10⁻⁶) and the biggest (atoms in your body at 10²⁷) spans <strong style={{ color: C.o }}>33 powers of 10</strong>. Without scientific notation, you'd need to write out 27 zeros just for that last number!
          </FunFact>
        </div>
      )}

      {activeSection === "convert" && <ConvertSection />}
    </div>
  );
}

import { useState } from 'react';
import { C } from '../theme.js';
import { TabButton, FunFact, Slider, SectionTitle } from '../components.jsx';

const Sup = ({ children, color }) => (
  <sup style={{ fontSize: "0.65em", color: color || "inherit", fontWeight: 700 }}>{children}</sup>
);

export default function ExponentRulesTab() {
  const [base, setBase] = useState(2);
  const [expA, setExpA] = useState(3);
  const [expB, setExpB] = useState(2);
  const [activeRule, setActiveRule] = useState("multiply");

  const valA = Math.pow(base, expA);
  const valB = Math.pow(base, expB);

  const rules = [
    { id: "multiply", label: "Multiply", color: C.g, icon: "✕" },
    { id: "divide", label: "Divide", color: C.b, icon: "÷" },
    { id: "power", label: "Power of Power", color: C.p, icon: "↑" },
    { id: "zero", label: "Zero & One", color: C.o, icon: "0" },
  ];

  return (
    <div>
      <p style={{ color: C.muted, fontFamily: "'Nunito', sans-serif", fontSize: 14.5, lineHeight: 1.7, marginBottom: 12 }}>
        Exponents are just a shorthand for repeated multiplication. Once you see <em>why</em> the rules work, they're impossible to forget!
      </p>

      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 14 }}>
        {rules.map(r => (
          <TabButton key={r.id} active={activeRule === r.id} onClick={() => setActiveRule(r.id)} color={r.color}>
            {r.icon} {r.label}
          </TabButton>
        ))}
      </div>

      <Slider label="Base" value={base} onChange={setBase} min={2} max={5} color={C.y} />
      {activeRule !== "zero" && (
        <>
          <Slider label="Exponent a" value={expA} onChange={setExpA} min={1} max={6} color={C.r} />
          {(activeRule === "multiply" || activeRule === "divide") && (
            <Slider label="Exponent b" value={expB} onChange={(v) => setExpB(activeRule === "divide" ? Math.min(v, expA) : v)} min={1} max={activeRule === "divide" ? expA : 6} color={C.cyan} />
          )}
        </>
      )}

      {activeRule === "multiply" && (
        <div style={{ marginTop: 12 }}>
          <SectionTitle color={C.g}>Multiplying = Adding Exponents</SectionTitle>
          <p style={{ color: C.muted, fontFamily: "'Nunito', sans-serif", fontSize: 14, lineHeight: 1.6, margin: "4px 0 14px" }}>
            When you multiply same-base powers, you're just combining chains of multiplication — so you add the counts!
          </p>

          <div style={{
            background: C.surface, borderRadius: 18, padding: "18px 16px", textAlign: "center",
            border: `2px solid ${C.g}33`, marginBottom: 14,
          }}>
            <div style={{ fontFamily: "'Fredoka', sans-serif", fontSize: 22, color: C.text, lineHeight: 1.8 }}>
              <span style={{ color: C.r }}>{base}<Sup color={C.r}>{expA}</Sup></span>
              <span style={{ color: C.muted }}> × </span>
              <span style={{ color: C.cyan }}>{base}<Sup color={C.cyan}>{expB}</Sup></span>
              <span style={{ color: C.muted }}> = </span>
              <span style={{ color: C.g }}>{base}<Sup color={C.g}>{expA + expB}</Sup></span>
              <span style={{ color: C.muted }}> = </span>
              <span style={{ color: C.g, fontWeight: 700 }}>{(valA * valB).toLocaleString()}</span>
            </div>
          </div>

          <div style={{ fontFamily: "'Nunito', sans-serif", fontSize: 14, color: C.text, marginBottom: 8 }}>
            See it as a chain:
          </div>
          <div style={{
            display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap",
            padding: "14px 16px", background: C.surface, borderRadius: 16,
          }}>
            {Array.from({ length: expA }).map((_, i) => (
              <span key={"a" + i} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <span style={{
                  background: C.r + "33", border: `2px solid ${C.r}`, borderRadius: 10,
                  padding: "4px 10px", fontFamily: "'Fredoka', sans-serif", fontWeight: 700,
                  fontSize: 18, color: C.r,
                }}>{base}</span>
                {i < expA - 1 && <span style={{ color: C.muted, fontSize: 16 }}>×</span>}
              </span>
            ))}
            <span style={{ color: C.muted, fontSize: 16, margin: "0 2px" }}>×</span>
            {Array.from({ length: expB }).map((_, i) => (
              <span key={"b" + i} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <span style={{
                  background: C.cyan + "33", border: `2px solid ${C.cyan}`, borderRadius: 10,
                  padding: "4px 10px", fontFamily: "'Fredoka', sans-serif", fontWeight: 700,
                  fontSize: 18, color: C.cyan,
                }}>{base}</span>
                {i < expB - 1 && <span style={{ color: C.muted, fontSize: 16 }}>×</span>}
              </span>
            ))}
          </div>

          <div style={{
            textAlign: "center", margin: "10px 0 4px", color: C.g,
            fontFamily: "'Fredoka', sans-serif", fontSize: 15, fontWeight: 600,
          }}>
            ↓ That's {expA} + {expB} = {expA + expB} copies of {base} multiplied together ↓
          </div>

          <div style={{
            display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap",
            padding: "14px 16px", background: C.g + "11", borderRadius: 16, border: `2px solid ${C.g}44`,
          }}>
            {Array.from({ length: expA + expB }).map((_, i) => (
              <span key={"c" + i} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <span style={{
                  background: C.g + "33", border: `2px solid ${C.g}`, borderRadius: 10,
                  padding: "4px 10px", fontFamily: "'Fredoka', sans-serif", fontWeight: 700,
                  fontSize: 18, color: C.g,
                }}>{base}</span>
                {i < expA + expB - 1 && <span style={{ color: C.muted, fontSize: 16 }}>×</span>}
              </span>
            ))}
          </div>

          <FunFact emoji="💡">
            The rule: <strong style={{ color: C.y }}>{base}<sup>a</sup> × {base}<sup>b</sup> = {base}<sup>a+b</sup></strong>. It works because exponents just count how many times you multiply. Combining two chains is the same as making one longer chain!
          </FunFact>
        </div>
      )}

      {activeRule === "divide" && (
        <div style={{ marginTop: 12 }}>
          <SectionTitle color={C.b}>Dividing = Subtracting Exponents</SectionTitle>
          <p style={{ color: C.muted, fontFamily: "'Nunito', sans-serif", fontSize: 14, lineHeight: 1.6, margin: "4px 0 14px" }}>
            When you divide, you're canceling out copies from the chain. Whatever's left is the answer!
          </p>

          <div style={{
            background: C.surface, borderRadius: 18, padding: "18px 16px", textAlign: "center",
            border: `2px solid ${C.b}33`, marginBottom: 14,
          }}>
            <div style={{ fontFamily: "'Fredoka', sans-serif", fontSize: 22, color: C.text, lineHeight: 1.8 }}>
              <span style={{ color: C.r }}>{base}<Sup color={C.r}>{expA}</Sup></span>
              <span style={{ color: C.muted }}> ÷ </span>
              <span style={{ color: C.cyan }}>{base}<Sup color={C.cyan}>{expB}</Sup></span>
              <span style={{ color: C.muted }}> = </span>
              <span style={{ color: C.b }}>{base}<Sup color={C.b}>{expA - expB}</Sup></span>
              <span style={{ color: C.muted }}> = </span>
              <span style={{ color: C.b, fontWeight: 700 }}>{Math.pow(base, expA - expB)}</span>
            </div>
          </div>

          <div style={{
            display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap",
            padding: "14px 16px", background: C.surface, borderRadius: 16,
          }}>
            {Array.from({ length: expA }).map((_, i) => {
              const cancelled = i >= expA - expB;
              return (
                <span key={i} style={{ position: "relative", display: "flex", alignItems: "center", gap: 6 }}>
                  <span style={{
                    background: cancelled ? C.r + "11" : C.r + "33",
                    border: `2px solid ${cancelled ? C.r + "44" : C.r}`,
                    borderRadius: 10, padding: "4px 10px",
                    fontFamily: "'Fredoka', sans-serif", fontWeight: 700, fontSize: 18,
                    color: cancelled ? C.r + "55" : C.r,
                    textDecoration: cancelled ? "line-through" : "none",
                  }}>{base}</span>
                  {cancelled && (
                    <span style={{
                      position: "absolute", top: -6, right: -2, fontSize: 14,
                      background: C.cyan, borderRadius: "50%", width: 18, height: 18,
                      display: "flex", alignItems: "center", justifyContent: "center", color: "#000",
                    }}>÷</span>
                  )}
                  {i < expA - 1 && <span style={{ color: C.muted, fontSize: 16 }}>×</span>}
                </span>
              );
            })}
          </div>

          <div style={{
            textAlign: "center", margin: "10px 0 4px", color: C.b,
            fontFamily: "'Fredoka', sans-serif", fontSize: 15, fontWeight: 600,
          }}>
            ↓ Cancel {expB} from the chain, leaving {expA} − {expB} = {expA - expB} ↓
          </div>

          <div style={{
            display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap",
            padding: "14px 16px", background: C.b + "11", borderRadius: 16, border: `2px solid ${C.b}44`,
          }}>
            {expA - expB === 0 ? (
              <span style={{ fontFamily: "'Fredoka', sans-serif", fontWeight: 700, fontSize: 22, color: C.b }}>
                1 (nothing left — everything cancelled!)
              </span>
            ) : Array.from({ length: expA - expB }).map((_, i) => (
              <span key={i} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <span style={{
                  background: C.b + "33", border: `2px solid ${C.b}`, borderRadius: 10,
                  padding: "4px 10px", fontFamily: "'Fredoka', sans-serif", fontWeight: 700,
                  fontSize: 18, color: C.b,
                }}>{base}</span>
                {i < expA - expB - 1 && <span style={{ color: C.muted, fontSize: 16 }}>×</span>}
              </span>
            ))}
          </div>

          <FunFact emoji="🧹">
            Division "cancels" matching pairs from top and bottom. That's why you subtract the exponents — you're removing copies from the chain!
          </FunFact>
        </div>
      )}

      {activeRule === "power" && (
        <div style={{ marginTop: 12 }}>
          <SectionTitle color={C.p}>Power of a Power = Multiply Exponents</SectionTitle>
          <p style={{ color: C.muted, fontFamily: "'Nunito', sans-serif", fontSize: 14, lineHeight: 1.6, margin: "4px 0 14px" }}>
            Taking a power to another power means you have groups of groups — so you multiply!
          </p>

          <div style={{
            background: C.surface, borderRadius: 18, padding: "18px 16px", textAlign: "center",
            border: `2px solid ${C.p}33`, marginBottom: 14,
          }}>
            <div style={{ fontFamily: "'Fredoka', sans-serif", fontSize: 22, color: C.text, lineHeight: 1.8 }}>
              <span style={{ color: C.p }}>({base}<Sup color={C.r}>{expA}</Sup>)<Sup color={C.cyan}>{expB}</Sup></span>
              <span style={{ color: C.muted }}> = </span>
              <span style={{ color: C.p }}>{base}<Sup color={C.p}>{expA * expB}</Sup></span>
              <span style={{ color: C.muted }}> = </span>
              <span style={{ color: C.p, fontWeight: 700 }}>{Math.pow(base, expA * expB).toLocaleString()}</span>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {Array.from({ length: expB }).map((_, g) => (
              <div key={g} style={{
                display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap",
                padding: "10px 14px", background: C.surface, borderRadius: 14,
                border: `2px solid ${[C.r, C.cyan, C.g, C.o, C.pk, C.b][g % 6]}44`,
              }}>
                <span style={{ color: C.muted, fontFamily: "'Nunito', sans-serif", fontSize: 12, minWidth: 60 }}>
                  Group {g + 1}:
                </span>
                {Array.from({ length: expA }).map((_, i) => (
                  <span key={i} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <span style={{
                      background: [C.r, C.cyan, C.g, C.o, C.pk, C.b][g % 6] + "33",
                      border: `2px solid ${[C.r, C.cyan, C.g, C.o, C.pk, C.b][g % 6]}`,
                      borderRadius: 10, padding: "4px 10px",
                      fontFamily: "'Fredoka', sans-serif", fontWeight: 700, fontSize: 18,
                      color: [C.r, C.cyan, C.g, C.o, C.pk, C.b][g % 6],
                    }}>{base}</span>
                    {i < expA - 1 && <span style={{ color: C.muted, fontSize: 16 }}>×</span>}
                  </span>
                ))}
              </div>
            ))}
          </div>

          <FunFact emoji="📦">
            ({base}<sup>{expA}</sup>)<sup>{expB}</sup> means "{expB} groups of {expA} copies" = {expA} × {expB} = {expA * expB} copies total. That's why you <strong style={{ color: C.p }}>multiply</strong> the exponents!
          </FunFact>
        </div>
      )}

      {activeRule === "zero" && (
        <div style={{ marginTop: 12 }}>
          <SectionTitle color={C.o}>Why Is Anything⁰ = 1?</SectionTitle>
          <p style={{ color: C.muted, fontFamily: "'Nunito', sans-serif", fontSize: 14, lineHeight: 1.6, margin: "4px 0 14px" }}>
            This one feels weird at first, but watch the pattern and it'll click!
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            {[4, 3, 2, 1, 0].map(exp => {
              const val = Math.pow(base, exp);
              const isZero = exp === 0;
              return (
                <div key={exp} style={{
                  display: "flex", alignItems: "center", gap: 14,
                  padding: "12px 16px", borderRadius: 14,
                  background: isZero ? C.o + "15" : C.surface,
                  border: isZero ? `2px solid ${C.o}66` : `2px solid transparent`,
                }}>
                  <span style={{
                    fontFamily: "'Fredoka', sans-serif", fontSize: 20, fontWeight: 700,
                    color: isZero ? C.o : C.y, minWidth: 60,
                  }}>
                    {base}<sup style={{ fontSize: 13 }}>{exp}</sup>
                  </span>
                  <span style={{ color: C.muted, fontSize: 16 }}>=</span>
                  <span style={{
                    fontFamily: "'Fredoka', sans-serif", fontSize: 20, fontWeight: 700,
                    color: isZero ? C.o : C.text,
                  }}>
                    {val}
                  </span>
                  {exp < 4 && (
                    <span style={{
                      marginLeft: "auto", color: C.muted, fontFamily: "'Nunito', sans-serif",
                      fontSize: 13, fontStyle: "italic",
                    }}>
                      ← {Math.pow(base, exp + 1)} ÷ {base}
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          <FunFact emoji="🔑">
            Each time the exponent goes down by 1, you divide by {base}. So {base}¹ = {base}, then {base}⁰ = {base} ÷ {base} = <strong style={{ color: C.o }}>1</strong>. The pattern demands it!
          </FunFact>

          <FunFact emoji="1️⃣">
            And {base}¹ = {base} — that one's simple. The exponent 1 just means "one copy," so you get the number itself. Try changing the base above to verify!
          </FunFact>
        </div>
      )}
    </div>
  );
}

import { useState } from 'react';
import { C } from '../theme.js';
import { TabButton, FunFact, Slider, SectionTitle } from '../components.jsx';

// ─── Small shared pieces ────────────────────────────────
const font = { fontFamily: "'Nunito', sans-serif" };
const fred = { fontFamily: "'Fredoka', sans-serif" };

const Para = ({ children, style }) => (
  <p style={{ ...font, color: C.muted, fontSize: 14, lineHeight: 1.65, margin: "4px 0 14px", ...style }}>{children}</p>
);

const Card = ({ color, children, style }) => (
  <div style={{
    background: C.surface, borderRadius: 18, padding: "16px 14px",
    border: `2px solid ${color}33`, marginBottom: 14, ...style,
  }}>{children}</div>
);

const Big = ({ children, color = C.text, size = 22 }) => (
  <div style={{ ...fred, fontSize: size, color, lineHeight: 1.7, textAlign: "center" }}>{children}</div>
);

const Frac = ({ n, d, color }) => (
  <span style={{ display: "inline-flex", flexDirection: "column", alignItems: "center", verticalAlign: "middle", lineHeight: 1, margin: "0 2px", color }}>
    <span style={{ fontSize: "0.75em" }}>{n}</span>
    <span style={{ borderTop: `2px solid ${color || C.text}`, width: "100%", margin: "2px 0" }} />
    <span style={{ fontSize: "0.75em" }}>{d}</span>
  </span>
);

// Digits drawn in fixed-width cells so columns line up for adding/subtracting.
const Digits = ({ text, color = C.text, highlight = -1, hiColor = C.r }) => (
  <span style={{ display: "inline-flex" }}>
    {text.split("").map((ch, i) => (
      <span key={i} style={{
        display: "inline-block", width: ch === "." ? "0.35em" : "0.62em", textAlign: "center",
        color: i === highlight ? hiColor : color,
        background: i === highlight ? hiColor + "33" : "transparent",
        borderRadius: 4,
      }}>{ch}</span>
    ))}
  </span>
);

// ─── 1. Thirds ──────────────────────────────────────────
function ThirdsArg() {
  const [count, setCount] = useState(1);
  const colors = [C.g, C.cyan, C.y];
  const dec = ["0.333333…", "0.666666…", "0.999999…"][count - 1];

  return (
    <div>
      <SectionTitle color={C.g}>Three Thirds Make a Whole</SectionTitle>
      <Para>
        You probably already believe that <strong style={{ color: C.text }}>⅓ = 0.333…</strong> (try 1 ÷ 3 on a calculator).
        Now let's stack thirds together, one at a time.
      </Para>

      <svg width="100%" viewBox="0 0 400 70" style={{ display: "block", maxWidth: 520, margin: "0 auto 10px" }}>
        {[0, 1, 2].map(i => (
          <g key={i}>
            <rect x={10 + i * 127} y={10} width={123} height={44} rx={10}
              fill={i < count ? colors[i] + "44" : "transparent"}
              stroke={i < count ? colors[i] : C.border} strokeWidth={2.5}
              strokeDasharray={i < count ? "0" : "5 4"}
              style={{ transition: "all 0.3s ease" }} />
            <text x={10 + i * 127 + 61} y={38} textAnchor="middle" fontFamily="Fredoka" fontSize="15" fontWeight="600"
              fill={i < count ? colors[i] : C.muted}>{i < count ? "0.333…" : "?"}</text>
          </g>
        ))}
      </svg>

      <div style={{ display: "flex", gap: 8, justifyContent: "center", marginBottom: 14 }}>
        <TabButton active={false} onClick={() => setCount(c => Math.max(1, c - 1))} color={C.g}>− Remove a third</TabButton>
        <TabButton active={count < 3} onClick={() => setCount(c => Math.min(3, c + 1))} color={C.g}>+ Add a third</TabButton>
      </div>

      <Card color={C.g}>
        <Big>
          <span style={{ color: C.g }}><Frac n={count} d={3} color={C.g} /></span>
          <span style={{ color: C.muted }}> = </span>
          <span style={{ color: count === 3 ? C.y : C.text }}>{dec}</span>
        </Big>
        {count === 3 && (
          <div style={{ animation: "fadeSlideIn 0.4s ease both" }}>
            <Big size={18} color={C.muted}>…but three thirds is the whole bar:</Big>
            <Big>
              <span style={{ color: C.g }}><Frac n={3} d={3} color={C.g} /></span>
              <span style={{ color: C.muted }}> = </span>
              <span style={{ color: C.y, fontWeight: 700 }}>1</span>
            </Big>
          </div>
        )}
      </Card>

      {count === 3 ? (
        <FunFact emoji="🎯">
          The same amount (a full bar) gets written two ways: <strong style={{ color: C.y }}>0.999…</strong> and <strong style={{ color: C.y }}>1</strong>.
          Each third adds 3 to every decimal place, so 3 + 3 + 3 = 9 in every place, forever. Nothing is missing from the bar — so nothing is missing from 0.999… either.
        </FunFact>
      ) : (
        <FunFact emoji="👉">Keep adding thirds until the bar is full. Watch what the decimal turns into.</FunFact>
      )}
    </div>
  );
}

// ─── 2. Ninths pattern ──────────────────────────────────
function NinthsArg() {
  const [k, setK] = useState(4);

  return (
    <div>
      <SectionTitle color={C.o}>Follow the Pattern</SectionTitle>
      <Para>
        Dividing by 9 makes a digit repeat forever. Slide to see the pattern grow — and what happens when it reaches the end.
      </Para>
      <Slider label="Ninths" value={k} onChange={setK} min={1} max={9} color={C.o} />

      <div style={{ display: "flex", flexDirection: "column", gap: 5, margin: "8px 0 14px" }}>
        {Array.from({ length: k }).map((_, i) => {
          const n = i + 1;
          const last = n === 9;
          return (
            <div key={n} style={{
              display: "flex", alignItems: "center", gap: 10, padding: "6px 14px", borderRadius: 12,
              background: last ? C.y + "18" : C.surface, border: `2px solid ${last ? C.y + "66" : "transparent"}`,
              ...fred, fontSize: 18, animation: "fadeSlideIn 0.3s ease both",
            }}>
              <span style={{ color: C.o, minWidth: 34 }}><Frac n={n} d={9} color={C.o} /></span>
              <span style={{ color: C.muted }}>=</span>
              <span style={{ color: last ? C.y : C.text, fontWeight: last ? 700 : 400 }}>0.{String(n).repeat(6)}…</span>
              {last && <span style={{ color: C.muted, marginLeft: "auto", fontSize: 15 }}>…and <Frac n={9} d={9} color={C.y} /> = <strong style={{ color: C.y }}>1</strong></span>}
            </div>
          );
        })}
      </div>

      {k === 9 ? (
        <FunFact emoji="🧩">
          1/9 → 0.111…, 2/9 → 0.222…, all the way up. The pattern says <strong style={{ color: C.y }}>9/9 = 0.999…</strong>. But 9/9 is obviously <strong style={{ color: C.y }}>1</strong>.
          The pattern didn't break — 0.999… is simply how the pattern spells "1".
        </FunFact>
      ) : (
        <FunFact emoji="🔮">Can you predict what {k + 1}/9 will be? Now guess 9/9…</FunFact>
      )}
    </div>
  );
}

// ─── 3. Algebra ─────────────────────────────────────────
function AlgebraArg() {
  const [step, setStep] = useState(1);
  const steps = [
    {
      title: "Give it a name",
      body: <>Call the number <strong style={{ color: C.b }}>x</strong>.</>,
      math: <><span style={{ color: C.b }}>x</span> = <Digits text="0.99999999" />…</>,
    },
    {
      title: "Multiply by 10",
      body: <>Multiplying by 10 just slides every digit one place left. There are still infinitely many 9s after the point.</>,
      math: <><span style={{ color: C.b }}>10x</span> = <Digits text="9.99999999" />…</>,
    },
    {
      title: "Subtract the two lines",
      body: <>Line them up. Every 9 after the point has a partner 9 directly below it, forever — so they all cancel. Only the 9 in front survives.</>,
      math: (
        <div style={{ display: "inline-block", textAlign: "right" }}>
          <div><span style={{ color: C.b }}>10x</span> = <Digits text="9.99999999" color={C.text} />…</div>
          <div><span style={{ color: C.muted }}>−</span> <span style={{ color: C.b }}>x</span> = <Digits text="0.99999999" color={C.muted} />…</div>
          <div style={{ borderTop: `2px solid ${C.muted}`, marginTop: 4 }}>
            <span style={{ color: C.b }}>9x</span> = <Digits text="9.00000000" color={C.g} />…
          </div>
        </div>
      ),
    },
    {
      title: "Simplify",
      body: <>9 copies of x equal 9.</>,
      math: <><span style={{ color: C.b }}>9x</span> = 9</>,
    },
    {
      title: "Divide by 9",
      body: <>So x — which was 0.999… all along — is exactly 1.</>,
      math: <><span style={{ color: C.b }}>x</span> = <strong style={{ color: C.y }}>1</strong></>,
    },
  ];

  return (
    <div>
      <SectionTitle color={C.b}>The Shift-and-Subtract Trick</SectionTitle>
      <Para>A five-line proof using nothing harder than "multiply by 10" and "subtract". Step through it.</Para>

      <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 12 }}>
        {steps.slice(0, step).map((s, i) => (
          <div key={i} style={{
            background: i === step - 1 ? C.b + "14" : C.surface, borderRadius: 16, padding: "12px 14px",
            border: `2px solid ${i === step - 1 ? C.b + "55" : "transparent"}`, animation: "fadeSlideIn 0.35s ease both",
          }}>
            <div style={{ ...fred, color: C.b, fontSize: 14, fontWeight: 600, marginBottom: 4 }}>Step {i + 1}: {s.title}</div>
            <div style={{ ...fred, fontSize: 21, color: C.text, textAlign: "center", margin: "6px 0" }}>{s.math}</div>
            <div style={{ ...font, color: C.muted, fontSize: 13.5, lineHeight: 1.55 }}>{s.body}</div>
          </div>
        ))}
      </div>

      <div style={{ display: "flex", gap: 8, justifyContent: "center" }}>
        {step < steps.length ? (
          <TabButton active onClick={() => setStep(s => s + 1)} color={C.b}>Next step →</TabButton>
        ) : (
          <TabButton active={false} onClick={() => setStep(1)} color={C.b}>↺ Start over</TabButton>
        )}
      </div>

      {step === steps.length && (
        <FunFact emoji="✅">
          Want to test the trick? Try it on <strong style={{ color: C.y }}>x = 0.333…</strong>: 10x = 3.333…, subtract to get 9x = 3, so x = 3/9 = ⅓. Correct! The trick is honest, and for 0.999… it gives exactly 1.
        </FunFact>
      )}
    </div>
  );
}

// ─── 4. Shrinking gap (zoom) ────────────────────────────
function ZoomArg() {
  const [n, setN] = useState(3);
  const W = 360, X0 = 20, BAR_H = 24, ROW = 62;
  const height = n * ROW + 8;
  const nines = (i) => (i === 0 ? "0" : "0." + "9".repeat(i));
  const piece = (i) => "+0." + "0".repeat(i) + "9";
  const gap = "0." + "0".repeat(n - 1) + "1";
  const gapNames = ["one tenth", "one hundredth", "one thousandth", "one ten-thousandth", "one hundred-thousandth", "one millionth", "one ten-millionth"];

  return (
    <div>
      <SectionTitle color={C.cyan}>Zoom Into the Gap</SectionTitle>
      <Para>
        Think of 0.999… as walking toward 1. The first 9 covers 9/10 of the way. The next 9 covers 9/10 of what's left. Each row below zooms in 10× on the leftover gap.
      </Para>
      <Slider label="Number of 9s" value={n} onChange={setN} min={1} max={7} color={C.cyan} />

      <svg width="100%" viewBox={`0 0 400 ${height}`} style={{ display: "block", maxWidth: 520, margin: "6px auto 10px" }}>
        {Array.from({ length: n }).map((_, i) => {
          const y = 18 + i * ROW;
          const fillW = W * 0.9;
          return (
            <g key={i} style={{ animation: "fadeSlideIn 0.3s ease both" }}>
              {i > 0 && (
                <polygon
                  points={`${X0 + fillW},${y - ROW + BAR_H} ${X0 + W},${y - ROW + BAR_H} ${X0 + W},${y} ${X0},${y}`}
                  fill={C.cyan + "1c"} stroke={C.cyan + "88"} strokeWidth={1.2} strokeDasharray="3 3" />
              )}
              {i > 0 && (
                <text x={X0 + W * 0.68} y={y - 6} textAnchor="middle" fill={C.muted} fontFamily="Nunito" fontSize="11">zoom ×10</text>
              )}
              <text x={X0} y={y - 3} fill={C.muted} fontFamily="Fredoka" fontSize="13">{nines(i)}</text>
              <text x={X0 + W} y={y - 3} textAnchor="end" fill={C.muted} fontFamily="Fredoka" fontSize="13">1</text>
              <rect x={X0} y={y} width={fillW} height={BAR_H} rx={4} fill={C.cyan + "55"} stroke={C.cyan} strokeWidth={1.5} />
              <rect x={X0 + fillW} y={y} width={W - fillW} height={BAR_H} rx={3}
                fill={i === n - 1 ? C.r + "33" : "transparent"} stroke={i === n - 1 ? C.r : C.cyan + "66"} strokeWidth={1.5} />
              <text x={X0 + fillW / 2} y={y + 17} textAnchor="middle" fill={C.text} fontFamily="Fredoka" fontSize="14">{piece(i)}</text>
            </g>
          );
        })}
      </svg>

      <Card color={C.cyan}>
        <Big size={19}>
          <span style={{ color: C.cyan }}>{"0." + "9".repeat(n)}</span>
          <span style={{ color: C.muted }}> + </span>
          <span style={{ color: C.r }}>{gap}</span>
          <span style={{ color: C.muted }}> = </span>
          <span style={{ color: C.y }}>1</span>
        </Big>
        <div style={{ ...font, textAlign: "center", color: C.muted, fontSize: 13 }}>
          With {n} nine{n > 1 ? "s" : ""}, the gap is <strong style={{ color: C.r }}>{gapNames[n - 1]}</strong>. Every new 9 makes it 10× smaller.
        </div>
      </Card>

      <FunFact emoji="🔍">
        Stopping after any number of 9s leaves a gap. But 0.999… <strong style={{ color: C.y }}>never stops</strong>. So its gap would have to be smaller than a tenth, smaller than a millionth, smaller than a trillionth… smaller than <em>every</em> positive number you can name.
        The only amount that small is <strong style={{ color: C.y }}>zero</strong>. No gap means 0.999… is sitting exactly on 1.
      </FunFact>
    </div>
  );
}

// ─── 5. Squeeze a number in between ─────────────────────
function judge(raw) {
  const s = raw.trim().replace(/,/g, "");
  if (s === "") return { status: "empty" };
  if (/(\.\.\.|…)$/.test(s)) return { status: "dots" };
  if (!/^\d*\.?\d*$/.test(s) || s === ".") return { status: "invalid" };
  const [intRaw, frac = ""] = s.split(".");
  const intPart = intRaw.replace(/^0+/, "");
  if (intPart !== "") {
    if (intPart === "1" && /^0*$/.test(frac)) return { status: "one" };
    return { status: "above" };
  }
  const k = frac.split("").findIndex(ch => ch !== "9");
  return k === -1
    ? { status: "below", allNines: true, frac, place: frac.length }
    : { status: "below", allNines: false, frac, place: k, digit: frac[k] };
}

function SqueezeArg() {
  const [input, setInput] = useState("0.99999");
  const [tried, setTried] = useState(() => new Set(["0.99999"]));
  const result = judge(input);
  // Count distinct numbers once the reader commits to them (Enter, leaving the box, or a preset).
  const commit = (v) => {
    const r = judge(v);
    if (["below", "one", "above"].includes(r.status)) setTried(prev => new Set(prev).add(v.trim()));
  };
  const presets = ["0.99999", "0.9999999999999999", "0.999999999999999999999999999999", "0.99999999999999999998", "1.000000001"];

  const update = (v) => { setInput(v); commit(v); };

  let message = null;
  if (result.status === "invalid") message = <>Type a plain decimal like 0.9999.</>;
  else if (result.status === "dots") message = <>No "…" allowed — type out every digit so your number actually ends. (A number that never ends with 9s <em>is</em> 0.999….)</>;
  else if (result.status === "one") message = <>That's exactly 1 — it's the right edge, not in between.</>;
  else if (result.status === "above") message = <>That's bigger than 1. Too far!</>;
  else if (result.status === "below") {
    message = result.allNines ? (
      <>Your number has <strong style={{ color: C.text }}>{result.place}</strong> nine{result.place === 1 ? "" : "s"} and then stops. 0.999… keeps going, so in place #{result.place + 1} it has a 9 where you have nothing (a 0). <strong style={{ color: C.r }}>Yours is smaller than 0.999…</strong></>
    ) : (
      <>In decimal place #{result.place + 1}, your number has a <strong style={{ color: C.r }}>{result.digit}</strong> but 0.999… has a <strong style={{ color: C.g }}>9</strong>. <strong style={{ color: C.r }}>Yours is smaller than 0.999…</strong></>
    );
  }

  // Build an aligned comparison row for "below" results.
  let compare = null;
  if (result.status === "below") {
    const len = Math.min(Math.max(result.place + 3, 6), 34);
    const yours = "0." + result.frac.padEnd(len, "0").slice(0, len);
    const ours = "0." + "9".repeat(len);
    const hi = result.place + 2;
    compare = (
      <div style={{ overflowX: "auto", ...fred, fontSize: 17, lineHeight: 1.7, padding: "4px 0" }}>
        <div style={{ whiteSpace: "nowrap" }}><span style={{ color: C.muted, display: "inline-block", width: 74, fontSize: 13 }}>0.999…</span><Digits text={ours} color={C.g} highlight={hi} hiColor={C.g} />…</div>
        <div style={{ whiteSpace: "nowrap" }}><span style={{ color: C.muted, display: "inline-block", width: 74, fontSize: 13 }}>yours</span><Digits text={yours} color={C.text} highlight={hi} hiColor={C.r} /></div>
      </div>
    );
  }

  return (
    <div>
      <SectionTitle color={C.pk}>Squeeze a Number In Between</SectionTitle>
      <Para>
        Any two <em>different</em> numbers have room between them. Between 0.5 and 0.6 sits 0.55; between any two numbers you can always find their average.
        So if 0.999… and 1 were different, some number would fit between them. <strong style={{ color: C.text }}>Can you find one?</strong>
      </Para>

      <input type="text" value={input} onChange={e => setInput(e.target.value)} inputMode="decimal"
        onBlur={() => commit(input)} onKeyDown={e => { if (e.key === "Enter") commit(input); }}
        placeholder="Type a number…" spellCheck={false}
        style={{
          width: "100%", padding: "12px 14px", borderRadius: 14, border: `2px solid ${C.pk}66`,
          background: C.bg, color: C.text, ...fred, fontSize: 18, outline: "none", marginBottom: 8,
        }} />
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 12 }}>
        {presets.map(p => (
          <button key={p} onClick={() => update(p)} style={{
            padding: "5px 10px", borderRadius: 10, border: `1.5px solid ${C.border}`, background: "transparent",
            color: C.muted, ...font, fontSize: 12, cursor: "pointer", maxWidth: "100%", overflow: "hidden", textOverflow: "ellipsis",
          }}>{p.length > 18 ? p.slice(0, 16) + "…" + p.slice(-2) : p}</button>
        ))}
      </div>

      {result.status !== "empty" && (
        <Card color={result.status === "below" ? C.r : C.pk}>
          {compare}
          <div style={{ ...font, color: C.muted, fontSize: 14, lineHeight: 1.6, marginTop: compare ? 6 : 0 }}>
            {result.status === "below" || result.status === "one" || result.status === "above" ? "❌ Not between. " : ""}{message}
          </div>
        </Card>
      )}

      <div style={{ ...fred, textAlign: "center", color: C.muted, fontSize: 14, margin: "4px 0" }}>
        Numbers tried: <span style={{ color: C.pk }}>{tried.size}</span> · Found in between: <span style={{ color: C.pk }}>0</span>
      </div>

      <FunFact emoji="🧩">
        Every number below 1 runs out of 9s somewhere — and 0.999… never does, so it always pulls ahead. There is <strong style={{ color: C.y }}>no room at all</strong> between 0.999… and 1.
        Two "different" numbers with nothing between them aren't different. They're the <strong style={{ color: C.y }}>same number</strong>.
      </FunFact>
    </div>
  );
}

// ─── 6. Common doubts ───────────────────────────────────
function DoubtsArg() {
  const [open, setOpen] = useState(0);
  const doubts = [
    {
      q: "\"But it's always just a tiny bit less than 1!\"",
      a: <>That's true for <strong style={{ color: C.text }}>0.9</strong>, <strong style={{ color: C.text }}>0.99</strong>, <strong style={{ color: C.text }}>0.999999</strong> — any version that stops. But the "…" means the 9s <em>never</em> stop. 0.999… isn't a process that's still creeping toward 1; all infinitely many 9s are already there. It's not "almost there" — it has arrived.</>,
    },
    {
      q: "\"What about 1 − 0.999… = 0.000…1?\"",
      a: <>Where would that final 1 go? After the last 0. But there is <strong style={{ color: C.text }}>no last 0</strong> — the zeros go on forever, so there's never a spot to put the 1. What you're left with is 0.000… with zeros forever, which is just <strong style={{ color: C.y }}>0</strong>.</>,
    },
    {
      q: "\"How can one number have two different names?\"",
      a: <>Numbers do this all the time! <strong style={{ color: C.text }}>½ = 0.5 = 2/4 = 50%</strong>. Those are four ways to write the same amount. 0.999… is just a sneaky second name for 1. It happens with others too: <strong style={{ color: C.text }}>0.4999… = 0.5</strong> and <strong style={{ color: C.text }}>2.999… = 3</strong>.</>,
    },
    {
      q: "\"Isn't this just a trick of decimals?\"",
      a: <>Sort of — and that's the point. The amount "one whole" doesn't care how you write it. Decimals happen to have two spellings for some numbers. Other bases do it too: in base 3, ⅓ is simply <strong style={{ color: C.text }}>0.1</strong>, and there it's <strong style={{ color: C.text }}>0.222…</strong> that equals 1.</>,
    },
    {
      q: "\"Isn't infinity just a really, really big number?\"",
      a: <>No — and that's where the confusion comes from. "A billion 9s" leaves a gap. "Infinitely many 9s" means <em>more 9s than any count you can name</em>, so any gap you name gets beaten. That's why the gap can't be anything except zero.</>,
    },
  ];

  return (
    <div>
      <SectionTitle color={C.y}>"But Wait…"</SectionTitle>
      <Para>Even after seeing the proofs, it can feel wrong. Here are the most common objections — tap one.</Para>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {doubts.map((d, i) => (
          <div key={i} style={{
            background: open === i ? C.y + "10" : C.surface, borderRadius: 16,
            border: `2px solid ${open === i ? C.y + "55" : "transparent"}`, transition: "all 0.25s ease",
          }}>
            <button onClick={() => setOpen(open === i ? -1 : i)} style={{
              width: "100%", textAlign: "left", background: "transparent", border: "none", cursor: "pointer",
              padding: "12px 14px", ...fred, fontSize: 15.5, fontWeight: 600, color: open === i ? C.y : C.text,
              display: "flex", justifyContent: "space-between", gap: 10,
            }}>
              <span>{d.q}</span><span style={{ color: C.muted }}>{open === i ? "−" : "+"}</span>
            </button>
            {open === i && (
              <div style={{ ...font, padding: "0 14px 14px", color: C.muted, fontSize: 14, lineHeight: 1.65, animation: "fadeSlideIn 0.3s ease both" }}>{d.a}</div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Tab ────────────────────────────────────────────────
const ARGS = [
  { id: "thirds", label: "Thirds", icon: "⅓", color: C.g, component: ThirdsArg },
  { id: "ninths", label: "Pattern", icon: "🎨", color: C.o, component: NinthsArg },
  { id: "algebra", label: "Algebra", icon: "🧮", color: C.b, component: AlgebraArg },
  { id: "zoom", label: "Zoom", icon: "🔍", color: C.cyan, component: ZoomArg },
  { id: "squeeze", label: "Squeeze", icon: "🧩", color: C.pk, component: SqueezeArg },
  { id: "doubts", label: "But…", icon: "🤔", color: C.y, component: DoubtsArg },
];

export default function PointNineTab() {
  const [arg, setArg] = useState("thirds");
  const Active = ARGS.find(a => a.id === arg).component;

  return (
    <div>
      <div style={{ textAlign: "center", margin: "0 0 10px" }}>
        <span style={{
          ...fred, fontSize: 34, fontWeight: 700,
          background: `linear-gradient(135deg, ${C.p}, ${C.pk}, ${C.y})`,
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
        }}>0.999… = 1</span>
      </div>
      <p style={{ ...font, color: C.muted, fontSize: 14.5, lineHeight: 1.7, marginBottom: 12 }}>
        Not "almost 1". Not "rounds to 1". <strong style={{ color: C.text }}>Exactly 1.</strong> Most people's first reaction is "no way!" —
        so here are five different arguments, each simple on its own, that all land on the same answer. Then we tackle the doubts.
      </p>

      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 16 }}>
        {ARGS.map((a, i) => (
          <TabButton key={a.id} active={arg === a.id} onClick={() => setArg(a.id)} color={a.color}>
            {a.id === "doubts" ? a.icon : `${i + 1}.`} {a.label}
          </TabButton>
        ))}
      </div>

      <div key={arg} style={{ animation: "fadeSlideIn 0.3s ease both" }}>
        <Active />
      </div>
    </div>
  );
}

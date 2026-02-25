import { C } from './theme.js';

export const TabButton = ({ active, onClick, children, color }) => (
  <button onClick={onClick} style={{
    padding: "10px 18px", border: `2.5px solid ${active ? color : "transparent"}`,
    borderRadius: 14, background: active ? color + "22" : "transparent",
    color: active ? color : C.muted, fontFamily: "'Fredoka', sans-serif",
    fontWeight: 600, fontSize: 14, cursor: "pointer", transition: "all 0.3s ease",
    transform: active ? "scale(1.05)" : "scale(1)", letterSpacing: 0.3, whiteSpace: "nowrap",
  }}>{children}</button>
);

export const FunFact = ({ emoji, children }) => (
  <div style={{
    background: "linear-gradient(135deg, #232147 0%, #1a1932 100%)",
    border: "2px solid #3a3870", borderRadius: 20, padding: "14px 18px",
    margin: "14px 0", display: "flex", gap: 12, alignItems: "flex-start", lineHeight: 1.6,
  }}>
    <span style={{ fontSize: 26, flexShrink: 0, marginTop: 1 }}>{emoji}</span>
    <span style={{ color: C.text, fontFamily: "'Nunito', sans-serif", fontSize: 14.5 }}>{children}</span>
  </div>
);

export const Slider = ({ label, value, onChange, min, max, color }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 12, margin: "10px 0" }}>
    <span style={{ color: C.muted, fontFamily: "'Nunito', sans-serif", fontSize: 13, minWidth: 80 }}>{label}</span>
    <input type="range" min={min} max={max} value={value} onChange={e => onChange(Number(e.target.value))}
      style={{ flex: 1, accentColor: color, height: 6, cursor: "pointer" }} />
    <span style={{ color, fontFamily: "'Fredoka', sans-serif", fontWeight: 700, fontSize: 20, minWidth: 30, textAlign: "center" }}>{value}</span>
  </div>
);

export const Toggle = ({ label, checked, onChange, color }) => (
  <button onClick={() => onChange(!checked)} style={{
    display: "flex", alignItems: "center", gap: 8, padding: "7px 16px",
    border: `2px solid ${checked ? color : "#3a3870"}`, borderRadius: 30,
    background: checked ? color + "22" : "transparent",
    color: checked ? color : C.muted, fontFamily: "'Nunito', sans-serif",
    fontSize: 13, fontWeight: 600, cursor: "pointer", transition: "all 0.25s ease",
  }}>
    <span style={{
      width: 16, height: 16, borderRadius: 5, border: `2px solid ${checked ? color : "#555"}`,
      background: checked ? color : "transparent", display: "flex", alignItems: "center",
      justifyContent: "center", fontSize: 10, color: "#fff", transition: "all 0.25s ease",
    }}>{checked ? "✓" : ""}</span>
    {label}
  </button>
);

export const SectionTitle = ({ children, color }) => (
  <h3 style={{
    fontFamily: "'Fredoka', sans-serif", fontWeight: 700, fontSize: 20,
    color, margin: "0 0 8px", letterSpacing: -0.3,
  }}>{children}</h3>
);

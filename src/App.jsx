import { useState } from 'react';
import { C } from './theme.js';
import { TabButton } from './components.jsx';

import ExponentRulesTab from './tabs/ExponentRulesTab.jsx';
import ScientificNotationTab from './tabs/ScientificNotationTab.jsx';
import PascalTab from './tabs/PascalTab.jsx';
import SierpinskiTab from './tabs/SierpinskiTab.jsx';
import MersenneTab from './tabs/MersenneTab.jsx';
import ConnectionsTab from './tabs/ConnectionsTab.jsx';
import PointNineTab from './tabs/PointNineTab.jsx';

// ─── Tab Registry ───────────────────────────────────────
// To add a new topic:
// 1. Create a new file in src/tabs/YourTopicTab.jsx
// 2. Import it above
// 3. Add an entry to this TABS array
// That's it!
const TABS = [
  { id: "exponents", label: "Exponent Rules", color: C.o, icon: "⚡", component: ExponentRulesTab },
  { id: "scientific", label: "Sci. Notation", color: C.cyan, icon: "🔬", component: ScientificNotationTab },
  { id: "pascal", label: "Pascal", color: C.r, icon: "🔺", component: PascalTab },
  { id: "sierpinski", label: "Sierpinski", color: C.g, icon: "📐", component: SierpinskiTab },
  { id: "mersenne", label: "Mersenne", color: C.pk, icon: "🔢", component: MersenneTab },
  { id: "connections", label: "Connections", color: C.y, icon: "🔗", component: ConnectionsTab },
  { id: "point-nine", label: "0.999… = 1", color: C.p, icon: "♾️", component: PointNineTab },
];

export default function App() {
  const [tab, setTab] = useState("exponents");
  const ActiveTab = TABS.find(t => t.id === tab)?.component || ExponentRulesTab;

  return (
    <div style={{
      minHeight: "100vh",
      background: `linear-gradient(160deg, ${C.bg} 0%, #150f28 50%, #0d1117 100%)`,
      color: C.text, fontFamily: "'Nunito', sans-serif", padding: "20px 14px",
    }}>
      <link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@400;600;700&family=Nunito:wght@400;600;700&display=swap" rel="stylesheet" />
      <style>{`
        @keyframes fadeSlideIn { from { opacity:0; transform:translateY(8px); } to { opacity:1; transform:translateY(0); } }
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { height: 6px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #3a3870; border-radius: 3px; }
        input[type="text"]::placeholder { color: #555; }
      `}</style>

      <div style={{ maxWidth: 680, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 22 }}>
          <h1 style={{
            fontFamily: "'Fredoka', sans-serif", fontSize: 30, fontWeight: 700, margin: 0,
            background: `linear-gradient(135deg, ${C.r}, ${C.y}, ${C.g}, ${C.b}, ${C.p})`,
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", letterSpacing: -0.5,
          }}>Math Magic Explorer ✨</h1>
          <p style={{ color: C.muted, fontSize: 13, margin: "5px 0 0" }}>Discover hidden connections between amazing math ideas</p>
        </div>

        {/* Tabs */}
        <div style={{
          display: "flex", gap: 5, overflowX: "auto", paddingBottom: 4,
          marginBottom: 16, justifyContent: "center", flexWrap: "wrap",
        }}>
          {TABS.map(t => (
            <TabButton key={t.id} active={tab === t.id} onClick={() => setTab(t.id)} color={t.color}>
              {t.icon} {t.label}
            </TabButton>
          ))}
        </div>

        {/* Content */}
        <div style={{
          background: C.surface + "aa", borderRadius: 22, padding: "22px 18px",
          border: `1px solid ${C.border}`, backdropFilter: "blur(10px)",
        }}>
          <ActiveTab />
        </div>
      </div>
    </div>
  );
}

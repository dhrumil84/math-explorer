import { C } from '../theme.js';
import { FunFact } from '../components.jsx';

export default function ConnectionsTab() {
  return (
    <div>
      <p style={{ color: C.muted, fontFamily: "'Nunito', sans-serif", fontSize: 14.5, lineHeight: 1.7, marginBottom: 16 }}>
        All five topics are secretly linked. Powers of 10, powers of 2, exponent rules — they're all part of the same story!
      </p>
      <svg width="100%" viewBox="0 0 400 380" style={{ maxWidth: 500, display: "block", margin: "0 auto" }}>
        {/* Connection lines */}
        <line x1="200" y1="60" x2="80" y2="180" stroke={C.y} strokeWidth="2.5" strokeDasharray="6 3" opacity={0.4} />
        <line x1="200" y1="60" x2="320" y2="180" stroke={C.b} strokeWidth="2.5" strokeDasharray="6 3" opacity={0.4} />
        <line x1="80" y1="180" x2="320" y2="180" stroke={C.pk} strokeWidth="2.5" strokeDasharray="6 3" opacity={0.4} />
        <line x1="200" y1="60" x2="120" y2="310" stroke={C.g} strokeWidth="2.5" strokeDasharray="6 3" opacity={0.4} />
        <line x1="200" y1="60" x2="280" y2="310" stroke={C.o} strokeWidth="2.5" strokeDasharray="6 3" opacity={0.4} />
        <line x1="320" y1="180" x2="120" y2="310" stroke={C.p} strokeWidth="2.5" strokeDasharray="6 3" opacity={0.4} />
        <line x1="320" y1="180" x2="280" y2="310" stroke={C.cyan} strokeWidth="2.5" strokeDasharray="6 3" opacity={0.4} />

        {/* Original 3 */}
        <circle cx="200" cy="50" r="36" fill={C.r + "33"} stroke={C.r} strokeWidth="2.5" />
        <text x="200" y="46" textAnchor="middle" fill={C.r} fontFamily="Fredoka" fontSize="11" fontWeight="600">Pascal's</text>
        <text x="200" y="60" textAnchor="middle" fill={C.r} fontFamily="Fredoka" fontSize="11" fontWeight="600">Triangle</text>

        <circle cx="80" cy="180" r="36" fill={C.g + "33"} stroke={C.g} strokeWidth="2.5" />
        <text x="80" y="176" textAnchor="middle" fill={C.g} fontFamily="Fredoka" fontSize="11" fontWeight="600">Sierpinski</text>
        <text x="80" y="190" textAnchor="middle" fill={C.g} fontFamily="Fredoka" fontSize="11" fontWeight="600">Triangle</text>

        <circle cx="320" cy="180" r="36" fill={C.pk + "33"} stroke={C.pk} strokeWidth="2.5" />
        <text x="320" y="176" textAnchor="middle" fill={C.pk} fontFamily="Fredoka" fontSize="11" fontWeight="600">Mersenne</text>
        <text x="320" y="190" textAnchor="middle" fill={C.pk} fontFamily="Fredoka" fontSize="11" fontWeight="600">Primes</text>

        {/* New 2 */}
        <circle cx="120" cy="310" r="36" fill={C.o + "33"} stroke={C.o} strokeWidth="2.5" />
        <text x="120" y="306" textAnchor="middle" fill={C.o} fontFamily="Fredoka" fontSize="11" fontWeight="600">Exponent</text>
        <text x="120" y="320" textAnchor="middle" fill={C.o} fontFamily="Fredoka" fontSize="11" fontWeight="600">Rules</text>

        <circle cx="280" cy="310" r="36" fill={C.cyan + "33"} stroke={C.cyan} strokeWidth="2.5" />
        <text x="280" y="306" textAnchor="middle" fill={C.cyan} fontFamily="Fredoka" fontSize="11" fontWeight="600">Scientific</text>
        <text x="280" y="320" textAnchor="middle" fill={C.cyan} fontFamily="Fredoka" fontSize="11" fontWeight="600">Notation</text>

        {/* Center */}
        <text x="200" y="220" textAnchor="middle" fill={C.y} fontFamily="Fredoka" fontSize="14" fontWeight="700">Powers &</text>
        <text x="200" y="240" textAnchor="middle" fill={C.y} fontFamily="Fredoka" fontSize="14" fontWeight="700">Exponents</text>
      </svg>

      <FunFact emoji="🔺">
        <strong style={{ color: C.r }}>Pascal → Sierpinski:</strong> Color the odd numbers and the fractal appears. It's the same mod-2 pattern at every scale.
      </FunFact>
      <FunFact emoji="🔢">
        <strong style={{ color: C.b }}>Pascal → Mersenne:</strong> Each row sums to 2ⁿ. Mersenne primes are 2ᵖ − 1 — just one step away.
      </FunFact>
      <FunFact emoji="⚡">
        <strong style={{ color: C.g }}>Exponents → Everything:</strong> The rule aⁿ × aᵐ = aⁿ⁺ᵐ is the engine behind all of this. Pascal's rows double (multiply by 2¹) each time. Mersenne numbers are built from 2ᵖ. Scientific notation uses 10ⁿ.
      </FunFact>
      <FunFact emoji="🔬">
        <strong style={{ color: C.cyan }}>Scientific Notation → Mersenne:</strong> The largest known Mersenne prime has over 41 million digits. The only way to even write it down is scientific notation!
      </FunFact>
      <FunFact emoji="🧠">
        The big idea: <strong style={{ color: C.y }}>exponents are the universal language of scale</strong>. From atoms to galaxies, from fractal patterns to prime numbers — powers let us navigate the entire universe.
      </FunFact>
    </div>
  );
}

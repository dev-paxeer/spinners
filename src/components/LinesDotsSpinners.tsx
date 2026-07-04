import { useEffect, useState } from 'react';

/* ─── 1. Dot Pulse Grid ─── */
export function DotPulseGrid() {
  const rows = 3;
  const cols = 5;
  return (
    <div className="flex items-center justify-center h-32">
      <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}>
        {Array.from({ length: rows * cols }).map((_, i) => (
          <div
            key={i}
            className="w-2 h-2 bg-[#99bd9c]"
            style={{
              borderRadius: '50%',
              animation: `dotPulse 1.5s ease-in-out ${(i * 0.1)}s infinite`,
              opacity: 0.3,
            }}
          />
        ))}
      </div>
    </div>
  );
}

/* ─── 2. Wave Bars ─── */
export function WaveBars() {
  const bars = 7;
  return (
    <div className="flex items-center justify-center h-32 gap-1">
      {Array.from({ length: bars }).map((_, i) => (
        <div
          key={i}
          className="w-1.5 bg-gradient-to-t from-[#99bd9c] to-[#e3d9d4]"
          style={{
            height: '30px',
            animation: `waveBar 1s ease-in-out ${(i * 0.1)}s infinite`,
          }}
        />
      ))}
    </div>
  );
}

/* ─── 3. Radar Scan ─── */
export function RadarScan() {
  return (
    <div className="flex items-center justify-center h-32">
      <div className="relative w-20 h-20">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="absolute border border-[#99bd9c]/20"
            style={{
              inset: `${(3 - i) * 12}%`,
              borderRadius: '50%',
            }}
          />
        ))}
        <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-[#99bd9c]/10" />
        <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-[#99bd9c]/10" />
        <div
          className="absolute top-1/2 left-1/2 w-[50%] h-[1px] bg-gradient-to-r from-[#99bd9c] to-transparent origin-left"
          style={{ animation: 'radarScan 2s linear infinite' }}
        />
        <div className="absolute top-1/2 left-1/2 w-1 h-1 bg-[#99bd9c] -translate-x-1/2 -translate-y-1/2" style={{ borderRadius: '50%' }} />
        <div
          className="absolute w-1.5 h-1.5 bg-[#99bd9c]"
          style={{
            top: '30%',
            left: '60%',
            borderRadius: '50%',
            animation: 'dotPulse 2s ease-in-out 0.5s infinite',
          }}
        />
      </div>
    </div>
  );
}

/* ─── 4. Infinite Progress Bar ─── */
export function InfiniteProgressBar() {
  return (
    <div className="flex items-center justify-center h-32 px-8">
      <div className="relative w-full h-[2px] bg-[#2a2a27] overflow-hidden">
        <div
          className="absolute h-full bg-gradient-to-r from-transparent via-[#99bd9c] to-transparent"
          style={{ animation: 'progressBar 2s ease-in-out infinite' }}
        />
      </div>
    </div>
  );
}

/* ─── 5. Stagger Dots ─── */
export function StaggerDots() {
  return (
    <div className="flex items-center justify-center h-32 gap-3">
      {[0, 1, 2, 3, 4].map((i) => (
        <div
          key={i}
          className="w-3 h-3 bg-[#e3d9d4]"
          style={{
            borderRadius: '50%',
            animation: `staggerDot 1s ease-in-out ${(i * 0.15)}s infinite`,
          }}
        />
      ))}
    </div>
  );
}

/* ─── 6. Glitch Lines ─── */
export function GlitchLines() {
  return (
    <div className="flex flex-col items-center justify-center h-32 gap-3 px-8">
      <span className="font-space text-xs tracking-[0.3em] text-[#96918e]">LOADING</span>
      {[0, 1, 2].map((i) => (
        <div key={i} className="relative w-full h-[1px] bg-[#2a2a27] overflow-hidden">
          <div
            className="absolute h-full"
            style={{
              width: '30%',
              background: i === 1 ? '#99bd9c' : '#e3d9d4',
              animation: `glitchLine ${1.5 + i * 0.3}s linear ${i * 0.2}s infinite`,
            }}
          />
        </div>
      ))}
    </div>
  );
}

/* ─── 7. DNA Helix ─── */
export function DNAHelix() {
  const pairs = 8;
  return (
    <div className="flex items-center justify-center h-32">
      <div className="flex gap-1">
        {Array.from({ length: pairs }).map((_, i) => (
          <div key={i} className="flex flex-col items-center gap-2">
            <div
              className="w-2 h-2 bg-[#99bd9c]"
              style={{
                borderRadius: '50%',
                animation: `dnaHelix 1.5s ease-in-out ${(i * 0.15)}s infinite`,
              }}
            />
            <div
              className="w-2 h-2 bg-[#e3d9d4]"
              style={{
                borderRadius: '50%',
                animation: `dnaHelix 1.5s ease-in-out ${(i * 0.15) + 0.75}s infinite`,
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── 8. Circuit Trace ─── */
export function CircuitTrace() {
  return (
    <div className="flex items-center justify-center h-32 px-8">
      <svg width="200" height="40" viewBox="0 0 200 40" className="overflow-visible">
        <path
          d="M 0 20 L 40 20 L 50 10 L 80 10 L 90 20 L 120 20 L 130 30 L 160 30 L 170 20 L 200 20"
          fill="none"
          stroke="#2a2a27"
          strokeWidth="1"
        />
        <path
          d="M 0 20 L 40 20 L 50 10 L 80 10 L 90 20 L 120 20 L 130 30 L 160 30 L 170 20 L 200 20"
          fill="none"
          stroke="#99bd9c"
          strokeWidth="2"
          strokeDasharray="200"
          strokeDashoffset="200"
          style={{ animation: 'circuitTrace 2s linear infinite' }}
        />
        {[[40, 20], [50, 10], [80, 10], [90, 20], [120, 20], [130, 30], [160, 30], [170, 20]].map(([cx, cy], i) => (
          <circle
            key={i}
            cx={cx} cy={cy} r="2"
            fill="#99bd9c"
            style={{ animation: `dotPulse 1s ease-in-out ${i * 0.2}s infinite` }}
          />
        ))}
      </svg>
    </div>
  );
}

/* ─── 9. Bouncing Arrows ─── */
export function BouncingArrows() {
  return (
    <div className="flex items-center justify-center h-32 gap-1">
      {['◀', '◀', '◀'].map((arrow, i) => (
        <span
          key={i}
          className="font-space text-lg text-[#99bd9c]"
          style={{
            animation: `typingDot 1s ease-in-out ${i * 0.15}s infinite`,
          }}
        >
          {arrow}
        </span>
      ))}
      <span className="font-space text-xs text-[#96918e] mx-2">LOADING</span>
      {['▶', '▶', '▶'].map((arrow, i) => (
        <span
          key={i}
          className="font-space text-lg text-[#99bd9c]"
          style={{
            animation: `typingDot 1s ease-in-out ${i * 0.15}s infinite`,
          }}
        >
          {arrow}
        </span>
      ))}
    </div>
  );
}

/* ─── 10. Percentage Counter ─── */
export function PercentageCounter() {
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setPercent((prev) => (prev >= 100 ? 0 : prev + 1));
    }, 30);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex items-center justify-center h-32">
      <div className="relative">
        <span className="font-space text-4xl font-medium text-[#e3d9d4] tabular-nums">
          {percent.toString().padStart(3, '0')}
        </span>
        <span className="font-space text-lg text-[#99bd9c] ml-1">%</span>
      </div>
    </div>
  );
}

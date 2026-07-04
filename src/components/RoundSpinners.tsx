/* ─── 1. Dual Ring Orbit ─── */
export function DualRingOrbit() {
  return (
    <div className="flex items-center justify-center h-32">
      <div className="relative w-16 h-16">
        <div
          className="absolute inset-0 border-2 border-transparent border-t-[#e3d9d4] border-r-[#e3d9d4]/30"
          style={{ animation: 'spin 1.5s linear infinite', borderRadius: '50%' }}
        />
        <div
          className="absolute inset-2 border-2 border-transparent border-b-[#99bd9c] border-l-[#99bd9c]/30"
          style={{ animation: 'counterSpin 1s linear infinite', borderRadius: '50%' }}
        />
      </div>
    </div>
  );
}

/* ─── 2. Stroke Dash Ring ─── */
export function StrokeDashRing() {
  return (
    <div className="flex items-center justify-center h-32">
      <svg width="60" height="60" viewBox="0 0 60 60">
        <circle
          cx="30" cy="30" r="24"
          fill="none"
          stroke="#2a2a27"
          strokeWidth="3"
        />
        <circle
          cx="30" cy="30" r="24"
          fill="none"
          stroke="#99bd9c"
          strokeWidth="3"
          strokeLinecap="square"
          strokeDasharray="80 70"
          style={{ animation: 'spin 1.2s linear infinite', transformOrigin: 'center' }}
        />
      </svg>
    </div>
  );
}

/* ─── 3. Pulse Rings ─── */
export function PulseRings() {
  return (
    <div className="flex items-center justify-center h-32">
      <div className="relative w-16 h-16 flex items-center justify-center">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="absolute w-full h-full border border-[#99bd9c]"
            style={{
              borderRadius: '50%',
              animation: `pulseRing 2s ease-out ${i * 0.6}s infinite`,
            }}
          />
        ))}
        <div className="w-2 h-2 bg-[#99bd9c]" style={{ borderRadius: '50%' }} />
      </div>
    </div>
  );
}

/* ─── 4. Segment Spinner ─── */
export function SegmentSpinner() {
  const segments = 12;
  return (
    <div className="flex items-center justify-center h-32">
      <div className="relative w-14 h-14">
        {Array.from({ length: segments }).map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-3 bg-[#e3d9d4]"
            style={{
              top: '0',
              left: '50%',
              transformOrigin: '50% 28px',
              transform: `rotate(${(360 / segments) * i}deg)`,
              opacity: 0.1 + (i / segments) * 0.9,
              animation: `dotPulse 1.2s linear ${(i / segments) * 1.2}s infinite`,
            }}
          />
        ))}
      </div>
    </div>
  );
}

/* ─── 5. Orbital Dots ─── */
export function OrbitalDots() {
  return (
    <div className="flex items-center justify-center h-32">
      <div className="relative w-20 h-20">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="absolute top-1/2 left-1/2 w-2 h-2 bg-[#e3d9d4]"
            style={{
              marginTop: '-4px',
              marginLeft: '-4px',
              borderRadius: '50%',
              animation: `orbit ${2 + i * 0.5}s linear ${i * 0.3}s infinite`,
            }}
          />
        ))}
        <div className="absolute top-1/2 left-1/2 w-3 h-3 bg-[#99bd9c] -translate-x-1/2 -translate-y-1/2" style={{ borderRadius: '50%' }} />
      </div>
    </div>
  );
}

/* ─── 6. Multi Ring ─── */
export function MultiRing() {
  return (
    <div className="flex items-center justify-center h-32">
      <div className="relative w-20 h-20">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className="absolute"
            style={{
              inset: `${i * 6}px`,
              borderRadius: '50%',
              border: '1px solid',
              borderColor: i % 2 === 0 ? '#e3d9d4' : '#4a463f',
              animation: i % 2 === 0 ? 'spin 2s linear infinite' : 'counterSpin 2.5s linear infinite',
            }}
          />
        ))}
      </div>
    </div>
  );
}

/* ─── 7. Dashed Orbit ─── */
export function DashedOrbit() {
  return (
    <div className="flex items-center justify-center h-32">
      <div className="relative w-16 h-16">
        <svg width="64" height="64" viewBox="0 0 64 64">
          <circle
            cx="32" cy="32" r="26"
            fill="none"
            stroke="#4a463f"
            strokeWidth="1"
            strokeDasharray="4 6"
          />
          <circle
            cx="32" cy="32" r="20"
            fill="none"
            stroke="#99bd9c"
            strokeWidth="1.5"
            strokeDasharray="8 12"
            strokeLinecap="square"
            style={{ animation: 'spin 3s linear infinite', transformOrigin: 'center' }}
          />
          <circle
            cx="32" cy="32" r="14"
            fill="none"
            stroke="#e3d9d4"
            strokeWidth="1"
            strokeDasharray="2 8"
            style={{ animation: 'counterSpin 2s linear infinite', transformOrigin: 'center' }}
          />
        </svg>
        <div
          className="absolute w-2 h-2 bg-[#99bd9c]"
          style={{
            top: '4px',
            left: '50%',
            marginLeft: '-4px',
            borderRadius: '50%',
            animation: 'orbit 3s linear infinite',
          }}
        />
      </div>
    </div>
  );
}

/* ─── 8. Concentric Pulse ─── */
export function ConcentricPulse() {
  return (
    <div className="flex items-center justify-center h-32">
      <div className="relative w-16 h-16 flex items-center justify-center">
        <div
          className="absolute w-full h-full border border-[#99bd9c]/40"
          style={{ borderRadius: '50%', animation: 'pulseRing 2s ease-out infinite' }}
        />
        <div
          className="absolute w-10 h-10 border border-[#e3d9d4]/60"
          style={{ borderRadius: '50%', animation: 'pulseRing 2s ease-out 0.5s infinite' }}
        />
        <div
          className="absolute w-4 h-4 bg-[#99bd9c]"
          style={{ borderRadius: '50%', animation: 'dotPulse 1.5s ease-in-out infinite' }}
        />
      </div>
    </div>
  );
}

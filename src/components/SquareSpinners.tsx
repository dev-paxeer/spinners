// Square spinners - pure CSS animation components

/* ─── 1. Counter Box ─── */
export function CounterBox() {
  const digits = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
  return (
    <div className="flex items-center justify-center h-32">
      <div className="flex gap-1">
        {[0, 1, 2].map((boxIdx) => (
          <div key={boxIdx} className="w-10 h-14 border border-[#4a463f] overflow-hidden relative bg-[#161615]">
            <div
              className="flex flex-col items-center"
              style={{
                animation: `digitRoll ${2 + boxIdx * 0.5}s linear ${boxIdx * 0.3}s infinite`,
              }}
            >
              {digits.map((d) => (
                <div key={d} className="w-10 h-14 flex items-center justify-center font-space text-2xl font-medium text-[#e3d9d4]">
                  {d}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── 2. 3D Wireframe Cube ─── */
export function WireframeCube() {
  return (
    <div className="flex items-center justify-center h-32" style={{ perspective: '200px' }}>
      <div
        className="relative w-12 h-12"
        style={{
          transformStyle: 'preserve-3d',
          animation: 'cubeRotate 4s linear infinite',
        }}
      >
        <div className="absolute inset-0 border border-[#99bd9c]" style={{ transform: 'translateZ(24px)' }} />
        <div className="absolute inset-0 border border-[#99bd9c]/30" style={{ transform: 'translateZ(-24px)' }} />
        <div className="absolute inset-0 border border-[#99bd9c]/50" style={{ transform: 'rotateY(-90deg) translateZ(24px)' }} />
        <div className="absolute inset-0 border border-[#99bd9c]/50" style={{ transform: 'rotateY(90deg) translateZ(24px)' }} />
        <div className="absolute inset-0 border border-[#e3d9d4]/30" style={{ transform: 'rotateX(90deg) translateZ(24px)' }} />
        <div className="absolute inset-0 border border-[#e3d9d4]/30" style={{ transform: 'rotateX(-90deg) translateZ(24px)' }} />
      </div>
    </div>
  );
}

/* ─── 3. Checkerboard Flip ─── */
export function CheckerboardFlip() {
  const size = 4;
  return (
    <div className="flex items-center justify-center h-32">
      <div className="grid grid-cols-4 gap-0.5">
        {Array.from({ length: size * size }).map((_, i) => {
          const row = Math.floor(i / size);
          const col = i % size;
          const isActive = (row + col) % 2 === 0;
          return (
            <div
              key={i}
              className="w-4 h-4"
              style={{
                background: isActive ? '#99bd9c' : '#4a463f',
                animation: `checkerboard 2s ease-in-out ${(row + col) * 0.1}s infinite`,
              }}
            />
          );
        })}
      </div>
    </div>
  );
}

/* ─── 4. Morphing Shape ─── */
export function MorphingShape() {
  return (
    <div className="flex items-center justify-center h-32">
      <div
        className="w-12 h-12 bg-gradient-to-br from-[#99bd9c] to-[#e3d9d4]"
        style={{ animation: 'morph 3s ease-in-out infinite' }}
      />
    </div>
  );
}

/* ─── 5. Folding Square ─── */
export function FoldingSquare() {
  return (
    <div className="flex items-center justify-center h-32">
      <div className="relative w-12 h-12">
        <div
          className="absolute top-0 left-0 w-6 h-6 bg-[#99bd9c] origin-bottom-right"
          style={{ animation: 'cubeRotate 2s ease-in-out infinite' }}
        />
        <div
          className="absolute top-0 right-0 w-6 h-6 bg-[#e3d9d4] origin-bottom-left"
          style={{ animation: 'cubeRotate 2s ease-in-out 0.5s infinite' }}
        />
        <div
          className="absolute bottom-0 left-0 w-6 h-6 bg-[#e3d9d4]/50 origin-top-right"
          style={{ animation: 'cubeRotate 2s ease-in-out 1s infinite' }}
        />
        <div
          className="absolute bottom-0 right-0 w-6 h-6 bg-[#99bd9c]/50 origin-top-left"
          style={{ animation: 'cubeRotate 2s ease-in-out 1.5s infinite' }}
        />
      </div>
    </div>
  );
}

/* ─── 6. Pixel Grid ─── */
export function PixelGrid() {
  const grid = 5;
  return (
    <div className="flex items-center justify-center h-32">
      <div className="grid grid-cols-5 gap-1">
        {Array.from({ length: grid * grid }).map((_, i) => {
          const row = Math.floor(i / grid);
          const col = i % grid;
          const centerDist = Math.abs(2 - row) + Math.abs(2 - col);
          return (
            <div
              key={i}
              className="w-2.5 h-2.5 bg-[#99bd9c]"
              style={{
                animation: `dotPulse 1.5s ease-in-out ${centerDist * 0.1}s infinite`,
                opacity: 0.2 + (1 - centerDist / 4) * 0.8,
              }}
            />
          );
        })}
      </div>
    </div>
  );
}

/* ─── 7. Starburst ─── */
export function Starburst() {
  const rays = 12;
  return (
    <div className="flex items-center justify-center h-32">
      <div className="relative w-16 h-16" style={{ animation: 'spin 4s linear infinite' }}>
        {Array.from({ length: rays }).map((_, i) => (
          <div
            key={i}
            className="absolute top-1/2 left-1/2 w-[1px] h-4 bg-gradient-to-t from-transparent to-[#99bd9c]"
            style={{
              transformOrigin: '50% 0',
              transform: `rotate(${(360 / rays) * i}deg) translateY(8px)`,
              opacity: 0.3 + (i % 3) * 0.2,
            }}
          />
        ))}
        <div className="absolute top-1/2 left-1/2 w-2 h-2 bg-[#99bd9c] -translate-x-1/2 -translate-y-1/2" style={{ borderRadius: '50%' }} />
      </div>
    </div>
  );
}

/* ─── 8. Grid Scan ─── */
export function GridScan() {
  const cols = 6;
  const rows = 4;
  return (
    <div className="flex items-center justify-center h-32">
      <div className="grid gap-1" style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}>
        {Array.from({ length: cols * rows }).map((_, i) => (
          <div
            key={i}
            className="w-3 h-3 border border-[#4a463f]"
            style={{
              animation: `gridPulse 2s ease-in-out ${(i * 0.05)}s infinite`,
              background: 'transparent',
            }}
          />
        ))}
      </div>
    </div>
  );
}

/* ─── 9. Hourglass Flip ─── */
export function HourglassFlip() {
  return (
    <div className="flex items-center justify-center h-32">
      <div
        className="relative w-10 h-14"
        style={{ animation: 'spin 3s ease-in-out infinite' }}
      >
        <div
          className="absolute top-0 left-0 w-full h-1/2 border-l border-r border-t border-[#99bd9c]"
          style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }}
        />
        <div
          className="absolute bottom-0 left-0 w-full h-1/2 border-l border-r border-b border-[#99bd9c]"
          style={{ clipPath: 'polygon(50% 0, 100% 100%, 0 100%)' }}
        />
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-[#99bd9c]"
            style={{
              left: '50%',
              top: '50%',
              marginLeft: '-2px',
              animation: `typingDot 1.5s ease-in-out ${i * 0.3}s infinite`,
            }}
          />
        ))}
      </div>
    </div>
  );
}

/* ─── 10. Swinging Pendulum ─── */
export function SwingingPendulum() {
  return (
    <div className="flex items-center justify-center h-32">
      <div className="relative w-24 h-16">
        <div className="absolute top-0 left-1/2 w-[1px] h-10 bg-[#4a463f] -translate-x-1/2 origin-top"
          style={{ animation: 'dnaHelix 1.5s ease-in-out infinite' }}
        >
          <div className="absolute bottom-0 left-1/2 w-3 h-3 bg-[#99bd9c] -translate-x-1/2 translate-y-1/2" style={{ borderRadius: '50%' }} />
        </div>
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="absolute bottom-0 w-1 h-1 bg-[#99bd9c]/30"
            style={{
              left: `${30 + i * 20}%`,
              borderRadius: '50%',
              animation: `dotPulse 1.5s ease-in-out ${i * 0.2}s infinite`,
            }}
          />
        ))}
      </div>
    </div>
  );
}

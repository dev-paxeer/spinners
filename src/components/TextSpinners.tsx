import { useEffect, useState } from 'react';

/* ─── 1. Scanning Line Loading ─── */
export function ScanningLine() {
  return (
    <div className="relative flex items-center justify-center h-32 overflow-hidden">
      <span className="font-space text-3xl md:text-4xl font-medium tracking-[0.3em] text-[#e3d9d4]">
        LOADING
      </span>
      <div
        className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#e3d9d4] to-transparent"
        style={{ animation: 'scanLine 2s linear infinite' }}
      />
      <div
        className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#99bd9c]/50 to-transparent"
        style={{ animation: 'scanLine 2s linear infinite 0.5s' }}
      />
    </div>
  );
}

/* ─── 2. Rolling Letters ─── */
export function RollingLetters() {
  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setOffset((prev) => (prev + 1) % letters.length);
    }, 100);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex items-center justify-center h-32 overflow-hidden">
      <div className="font-mono text-xs md:text-sm tracking-[0.2em] text-[#96918e]">
        {letters.split('').map((char, i) => (
          <span
            key={i}
            className="inline-block transition-all duration-100"
            style={{
              color: i === offset ? '#99bd9c' : '#4a463f',
              transform: i === offset ? 'scale(1.3)' : 'scale(1)',
            }}
          >
            {char}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ─── 3. Neon Glow Loading ─── */
export function NeonGlow() {
  return (
    <div className="flex items-center justify-center h-32">
      <span
        className="font-space text-2xl md:text-3xl font-medium tracking-[0.25em]"
        style={{
          color: '#99bd9c',
          animation: 'neonGlow 2s ease-in-out infinite',
        }}
      >
        LOADING
      </span>
    </div>
  );
}

/* ─── 4. Typing Dots ─── */
export function TypingDots() {
  return (
    <div className="flex items-center justify-center h-32 gap-2">
      <span className="font-space text-sm text-[#96918e] mr-2">LOADING</span>
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className="w-2 h-2 bg-[#99bd9c]"
          style={{
            animation: `typingDot 1.4s ease-in-out ${i * 0.2}s infinite`,
          }}
        />
      ))}
    </div>
  );
}

/* ─── 5. Terminal Typing ─── */
export function TerminalTyping() {
  const text = 'Initializing system...';
  const [displayed, setDisplayed] = useState('');

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index <= text.length) {
        setDisplayed(text.slice(0, index));
        index++;
      } else {
        setTimeout(() => { index = 0; }, 2000);
      }
    }, 80);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex items-center justify-center h-32">
      <div className="font-mono text-sm text-[#99bd9c]">
        <span>{displayed}</span>
        <span
          className="inline-block w-[8px] h-[15px] bg-[#99bd9c] ml-1"
          style={{ animation: 'terminalBlink 1s step-end infinite' }}
        />
      </div>
    </div>
  );
}

/* ─── 6. Glitch Text ─── */
export function GlitchText() {
  return (
    <div className="flex items-center justify-center h-32 relative">
      <span className="font-space text-2xl font-medium tracking-[0.2em] text-[#e3d9d4] relative">
        LOADING
        <span
          className="absolute top-0 left-0 text-[#99bd9c] opacity-70"
          style={{
            clipPath: 'inset(20% 0 60% 0)',
            animation: 'glitchLine 0.3s linear infinite reverse',
          }}
        >
          LOADING
        </span>
        <span
          className="absolute top-0 left-0 text-[#fe9a00] opacity-40"
          style={{
            clipPath: 'inset(60% 0 20% 0)',
            animation: 'glitchLine 0.5s linear infinite',
          }}
        >
          LOADING
        </span>
      </span>
    </div>
  );
}

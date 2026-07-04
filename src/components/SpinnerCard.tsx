import { useRef, useEffect } from 'react';
import gsap from 'gsap';

interface SpinnerCardProps {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  index: number;
}

export function SpinnerCard({ title, subtitle, children, index }: SpinnerCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (cardRef.current) {
      gsap.fromTo(
        cardRef.current,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          delay: index * 0.08,
          ease: 'power2.out',
        }
      );
    }
  }, [index]);

  return (
    <div
      ref={cardRef}
      className="relative border border-[#2a2a27] bg-[#161615] group hover:border-[#353530] transition-colors duration-300"
    >
      {/* Corner accent — sage on hover */}
      <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-[#99bd9c]/0 group-hover:border-[#99bd9c] transition-colors duration-300" />
      <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-[#99bd9c]/0 group-hover:border-[#99bd9c] transition-colors duration-300" />
      <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-[#99bd9c]/0 group-hover:border-[#99bd9c] transition-colors duration-300" />
      <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-[#99bd9c]/0 group-hover:border-[#99bd9c] transition-colors duration-300" />

      {/* Content */}
      <div className="p-6">
        {children}
      </div>

      {/* Label */}
      <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between">
        <div>
          <span className="block font-space text-[10px] tracking-[0.2em] text-[#99bd9c] uppercase">
            {subtitle}
          </span>
          <span className="block font-inter text-[10px] tracking-wider text-[#96918e]/60 mt-0.5">
            {title}
          </span>
        </div>
        <span className="font-space text-[10px] text-[#4a463f]">
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>
    </div>
  );
}

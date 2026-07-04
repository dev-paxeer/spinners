import { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';

interface IconCardProps {
  name: string;
  category: string;
  children: React.ReactNode;
  index: number;
}

export function IconCard({ name, category, children, index }: IconCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (cardRef.current) {
      gsap.fromTo(
        cardRef.current,
        { opacity: 0, y: 12 },
        {
          opacity: 1,
          y: 0,
          duration: 0.4,
          delay: index * 0.03,
          ease: 'power2.out',
        }
      );
    }
  }, [index]);

  const handleCopy = () => {
    const componentName = `Icon${name.replace(/\s+/g, '')}`;
    navigator.clipboard.writeText(`<${componentName} />`).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    });
  };

  return (
    <div
      ref={cardRef}
      onClick={handleCopy}
      className="relative border border-[#2a2a27] bg-[#161615] group hover:border-[#99bd9c]/40 hover:bg-[#1b1b19] transition-all duration-200 cursor-pointer"
      title={`Click to copy: <Icon${name.replace(/\s+/g, '')} />`}
    >
      {/* Icon display */}
      <div className="flex items-center justify-center py-8 px-4">
        <div className="text-[#96918e] group-hover:text-[#e3d9d4] transition-colors duration-200">
          {children}
        </div>
      </div>

      {/* Label */}
      <div className="px-3 pb-3">
        <span className="block font-space text-[10px] tracking-[0.15em] text-[#e3d9d4] uppercase truncate">
          {name}
        </span>
        <span className="block font-inter text-[9px] tracking-wider text-[#4a463f] mt-0.5">
          {category}
        </span>
      </div>

      {/* Copy feedback */}
      {copied && (
        <div className="absolute inset-0 bg-[#99bd9c]/10 flex items-center justify-center backdrop-blur-[1px]">
          <span className="font-space text-[10px] tracking-[0.2em] text-[#99bd9c] uppercase bg-[#161615] px-3 py-1.5 border border-[#99bd9c]/30">
            Copied
          </span>
        </div>
      )}
    </div>
  );
}

interface EmptyStateCardProps {
  title: string;
  description: string;
  children: React.ReactNode;
  index: number;
}

export function EmptyStateCard({ title, description, children, index }: EmptyStateCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (cardRef.current) {
      gsap.fromTo(
        cardRef.current,
        { opacity: 0, y: 16 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          delay: index * 0.06,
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
      {/* Illustration */}
      <div className="flex items-center justify-center py-8 px-6">
        <div className="text-[#96918e]">
          {children}
        </div>
      </div>

      {/* Label */}
      <div className="px-4 pb-4">
        <span className="block font-space text-[10px] tracking-[0.2em] text-[#99bd9c] uppercase">
          {title}
        </span>
        <span className="block font-inter text-[10px] text-[#96918e]/60 mt-1 leading-relaxed">
          {description}
        </span>
      </div>
    </div>
  );
}

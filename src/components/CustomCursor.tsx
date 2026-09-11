'use client';

import { useEffect, useState } from 'react';

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [hovered, setHovered] = useState(false);
  const [cursorText, setCursorText] = useState('');
  const [isTouch, setIsTouch] = useState(true);

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) {
      setIsTouch(true);
      return;
    }
    setIsTouch(false);

    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const projectCard = target.closest('[data-cursor-text]');
      if (projectCard) {
        setHovered(true);
        setCursorText(projectCard.getAttribute('data-cursor-text') || 'Voir ↗');
      } else if (target.closest('a') || target.closest('button')) {
        setHovered(true);
        setCursorText('');
      } else {
        setHovered(false);
        setCursorText('');
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  if (isTouch) return null;

  return (
    <div
      className={`fixed pointer-events-none z-[9999] transition-transform duration-75 ease-out -translate-x-1/2 -translate-y-1/2 flex items-center justify-center rounded-full ${
        cursorText
          ? 'bg-[#07d88d] text-[#0a1b24] px-4 py-2 font-black text-xs uppercase tracking-wider shadow-xl scale-100'
          : hovered
          ? 'w-10 h-10 bg-[#07d88d]/20 border border-[#07d88d] backdrop-blur-sm'
          : 'w-3.5 h-3.5 bg-[#07d88d]'
      }`}
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
      }}
    >
      {cursorText && <span>{cursorText}</span>}
    </div>
  );
}

import React, { useEffect, useRef } from 'react';
import './CursorGlow.css';

function CursorGlow() {
  const cursorRef = useRef(null);
  const cursorDotRef = useRef(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const dot = cursorDotRef.current;

    const move = (e) => {
      const x = e.clientX;
      const y = e.clientY;
      if (cursor) {
        cursor.style.left = x + 'px';
        cursor.style.top = y + 'px';
      }
      if (dot) {
        dot.style.left = x + 'px';
        dot.style.top = y + 'px';
      }
    };

    const handleMouseOver = (e) => {
      if (e.target.closest('a, button, .card, [role="button"]')) {
        cursor?.classList.add('cursor-hover');
      }
    };

    const handleMouseOut = (e) => {
      if (e.target.closest('a, button, .card, [role="button"]')) {
        cursor?.classList.remove('cursor-hover');
      }
    };

    window.addEventListener('mousemove', move);
    document.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseout', handleMouseOut);

    return () => {
      window.removeEventListener('mousemove', move);
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseout', handleMouseOut);
    };
  }, []);

  // Only show on desktop
  if (window.innerWidth < 768) return null;

  return (
    <>
      <div ref={cursorRef} className="cursor-glow" id="cursor-glow" />
      <div ref={cursorDotRef} className="cursor-dot" id="cursor-dot" />
    </>
  );
}

export default CursorGlow;

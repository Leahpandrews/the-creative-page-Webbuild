import { useEffect, useRef, useState } from 'react';

export default function CustomCursor() {
  const cursorRef = useRef(null);
  const dotRef = useRef(null);
  const [isHovering, setIsHovering] = useState(false);
  const [isOnImage, setIsOnImage] = useState(false);

  useEffect(() => {
    const cursor = cursorRef.current;
    const dot = dotRef.current;
    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;

    const onMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (dot) {
        dot.style.left = `${mouseX}px`;
        dot.style.top = `${mouseY}px`;
      }
    };

    const animate = () => {
      cursorX += (mouseX - cursorX) * 0.12;
      cursorY += (mouseY - cursorY) * 0.12;
      if (cursor) {
        cursor.style.left = `${cursorX}px`;
        cursor.style.top = `${cursorY}px`;
      }
      requestAnimationFrame(animate);
    };

    const onMouseOver = (e) => {
      const target = e.target;
      if (target.tagName === 'A' || target.tagName === 'BUTTON' || target.closest('a') || target.closest('button')) {
        setIsHovering(true);
      } else if (target.tagName === 'IMG' || target.closest('.img-zoom')) {
        setIsOnImage(true);
      } else {
        setIsHovering(false);
        setIsOnImage(false);
      }
    };

    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseover', onMouseOver);
    animate();

    return () => {
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseover', onMouseOver);
    };
  }, []);

  return (
    <>
      {/* Trailing circle */}
      <div
        ref={cursorRef}
        className="fixed pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2 transition-all duration-150"
        style={{
          width: isOnImage ? '48px' : isHovering ? '40px' : '32px',
          height: isOnImage ? '48px' : isHovering ? '40px' : '32px',
          border: `1.5px solid ${isOnImage ? '#D8B46A' : '#CA9698'}`,
          borderRadius: '50%',
          opacity: 0.7,
          mixBlendMode: 'multiply',
        }}
      />
      {/* Center dot */}
      <div
        ref={dotRef}
        className="fixed pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2"
        style={{
          width: '4px',
          height: '4px',
          backgroundColor: '#688288',
          borderRadius: '50%',
        }}
      />
    </>
  );
}
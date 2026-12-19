import { useEffect, useRef, useState } from "react";

export function CursorEffect() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isPointer, setIsPointer] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isCoarse, setIsCoarse] = useState(false);
  const visibleRef = useRef(false);

  useEffect(() => {
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    if (coarse) {
      setIsCoarse(true);
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      if (!visibleRef.current) {
        visibleRef.current = true;
        setIsVisible(true);
      }
      setPosition({ x: e.clientX, y: e.clientY });
      const target = e.target as HTMLElement | null;
      setIsPointer(Boolean(target?.closest("a, button, [role='button'], [role='menuitem']")));
    };

    const handleMouseLeave = () => {
      visibleRef.current = false;
      setIsVisible(false);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  if (isCoarse || !isVisible) return null;

  return (
    <>
      {/* Subtle flashlight effect that follows cursor */}
      <div
        className="pointer-events-none fixed inset-0 z-[-1] transition-opacity duration-300 print:hidden"
        style={{
          background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, var(--color-primary) 0%, transparent 80%)`,
          opacity: 0.05
        }}
      />
      
      {/* Outer ring cursor */}
      <div
        className={`pointer-events-none fixed z-[100] rounded-full border border-primary/50 transition-all duration-200 ease-out print:hidden ${
          isPointer ? "h-12 w-12 bg-primary/20 scale-110" : "h-8 w-8"
        }`}
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          transform: `translate(-50%, -50%) ${isPointer ? 'scale(1.1)' : 'scale(1)'}`
        }}
      />
      
      {/* Inner dot cursor */}
      <div
        className="pointer-events-none fixed z-[100] h-2 w-2 rounded-full bg-primary transition-all duration-75 print:hidden"
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          transform: "translate(-50%, -50%)"
        }}
      />
    </>
  );
}

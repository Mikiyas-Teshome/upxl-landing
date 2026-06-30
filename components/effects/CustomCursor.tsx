"use client";

import { useEffect, useRef, useState } from "react";

import { useFinePointer } from "@/hooks/useFinePointer";

export function CustomCursor() {
  const finePointer = useFinePointer();
  const posRef = useRef({ x: 0, y: 0 });
  const [dot, setDot] = useState({ x: 0, y: 0 });
  const [ring, setRing] = useState({ x: 0, y: 0 });
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    if (!finePointer) return;

    document.body.classList.add("custom-cursor-active");

    const onMove = (e: MouseEvent) => {
      posRef.current = { x: e.clientX, y: e.clientY };
      setDot({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", onMove);

    const interactiveSelector =
      "a, button, input, [role='button'], [data-interactive]";

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest(interactiveSelector)) setHovering(true);
    };

    const onOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest(interactiveSelector)) setHovering(false);
    };

    document.addEventListener("mouseover", onOver);
    document.addEventListener("mouseout", onOut);

    let frame = 0;
    const animateRing = () => {
      setRing((prev) => ({
        x: prev.x + (posRef.current.x - prev.x) * 0.12,
        y: prev.y + (posRef.current.y - prev.y) * 0.12,
      }));
      frame = requestAnimationFrame(animateRing);
    };
    frame = requestAnimationFrame(animateRing);

    return () => {
      document.body.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseout", onOut);
      cancelAnimationFrame(frame);
    };
  }, [finePointer]);

  if (!finePointer) return null;

  return (
    <>
      <div
        aria-hidden
        className="pointer-events-none fixed z-[9999] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary mix-blend-screen transition-[width,height] duration-150"
        style={{
          left: dot.x,
          top: dot.y,
          width: hovering ? 12 : 8,
          height: hovering ? 12 : 8,
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none fixed z-[9998] -translate-x-1/2 -translate-y-1/2 rounded-full border-[1.5px] transition-[width,height,border-color] duration-300"
        style={{
          left: ring.x,
          top: ring.y,
          width: hovering ? 48 : 32,
          height: hovering ? 48 : 32,
          borderColor: hovering ? "rgba(21,128,61,0.9)" : "rgba(21,128,61,0.6)",
        }}
      />
    </>
  );
}

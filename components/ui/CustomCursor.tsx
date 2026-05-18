"use client";
import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const ring = ringRef.current;
    if (!cursor || !ring) return;

    let mouseX = 0, mouseY = 0;
    let ringX = 0, ringY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursor.style.left = `${mouseX - 6}px`;
      cursor.style.top = `${mouseY - 6}px`;
    };

    const animate = () => {
      ringX += (mouseX - ringX - 20) * 0.12;
      ringY += (mouseY - ringY - 20) * 0.12;
      ring.style.left = `${ringX}px`;
      ring.style.top = `${ringY}px`;
      requestAnimationFrame(animate);
    };

    const handleEnter = () => {
      cursor.style.transform = "scale(2)";
      ring.style.width = "60px";
      ring.style.height = "60px";
    };

    const handleLeave = () => {
      cursor.style.transform = "scale(1)";
      ring.style.width = "40px";
      ring.style.height = "40px";
    };

    document.addEventListener("mousemove", handleMouseMove);
    animate();

    const updateLinks = () => {
      document.querySelectorAll("a, button").forEach((l) => {
        l.addEventListener("mouseenter", handleEnter);
        l.addEventListener("mouseleave", handleLeave);
      });
    };

    updateLinks();
    const observer = new MutationObserver(updateLinks);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <div
        ref={cursorRef}
        className="fixed w-3 h-3 bg-[#00C9A7] rounded-full pointer-events-none z-[99999] transition-transform duration-100 mix-blend-difference hidden md:block"
      />
      <div
        ref={ringRef}
        className="fixed rounded-full pointer-events-none z-[99998] hidden md:block"
        style={{
          width: 40,
          height: 40,
          border: "2px solid rgba(0,201,167,0.5)",
          transition: "width 0.3s, height 0.3s",
        }}
      />
    </>
  );
}

"use client";
import { useEffect, useRef } from "react";
export default function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (matchMedia("(pointer:coarse)").matches) return;
    const el = ref.current!;
    const move = (e: MouseEvent) => {
      el.animate(
        { transform: `translate3d(${e.clientX - 8}px,${e.clientY - 8}px,0)` },
        { duration: 120, fill: "forwards" },
      );
    };
    const over = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      if (t.closest("a,button,.visual,.lab-card")) el.classList.add("active");
    };
    const out = () => el.classList.remove("active");
    addEventListener("mousemove", move);
    addEventListener("mouseover", over);
    addEventListener("mouseout", out);
    return () => {
      removeEventListener("mousemove", move);
      removeEventListener("mouseover", over);
      removeEventListener("mouseout", out);
    };
  }, []);
  return <div ref={ref} className="custom-cursor" />;
}

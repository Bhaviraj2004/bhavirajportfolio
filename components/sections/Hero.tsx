"use client";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useEffect, useRef } from "react";
import gsap from "gsap";
export default function Hero() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-reveal", {
        y: 120,
        opacity: 0,
        duration: 1.15,
        stagger: 0.12,
        ease: "power4.out",
        delay: 0.15,
      });
      gsap.from(".hero-meta", { opacity: 0, y: 20, duration: 0.8, delay: 1 });
    }, root);
    return () => ctx.revert();
  }, []);
  return (
    <section ref={root} id="top" className="hero grid-bg">
      <div className="hero-orb" />
      <div className="container hero-copy">
        <div className="eyebrow hero-reveal">FULL-STACK / PRODUCT ENGINEER</div>
        <h1 className="hero-title display">
          <span className="hero-reveal">I BUILD</span>
          <span className="hero-reveal indent">DIGITAL</span>
          <span className="hero-reveal">PRODUCTS.</span>
        </h1>
        <div className="hero-sub hero-meta">
          <p>
            Full-stack engineer focused on scalable web products, developer
            tools and real-world digital systems — from interface to
            infrastructure.
          </p>
          <div className="actions">
            <a className="btn primary" href="#work">
              View selected work <ArrowDown size={15} />
            </a>
            <a className="btn" href="mailto:bhaviraj439@gmail.com">
              Let&apos;s talk <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      </div>
      <div className="scroll-note">SCROLL TO EXPLORE ↓</div>
    </section>
  );
}

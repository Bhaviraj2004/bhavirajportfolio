"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
export default function About() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".statement-word", {
        scrollTrigger: { trigger: ".statement", start: "top 75%" },
        y: 70,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: "power3.out",
      });
    }, ref);
    return () => ctx.revert();
  }, []);
  return (
    <>
      <section id="about" ref={ref} className="statement">
        <div className="container">
          <div className="eyebrow">01 / ABOUT</div>
          <h2 className="display">
            <span className="statement-word">I DON&apos;T JUST</span>{" "}
            <span className="statement-word">WRITE CODE.</span>{" "}
            <span className="statement-word">
              I <span>BUILD</span> PRODUCTS.
            </span>
          </h2>
        </div>
      </section>
      <div className="marquee">
        <div className="marquee-track">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="marquee-content">
              React <i className="dot">✦</i> Next.js <i className="dot">✦</i>{" "}
              Node.js <i className="dot">✦</i> NestJS <i className="dot">✦</i>{" "}
              PostgreSQL <i className="dot">✦</i> Redis <i className="dot">✦</i>{" "}
              Docker <i className="dot">✦</i> AI <i className="dot">✦</i>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

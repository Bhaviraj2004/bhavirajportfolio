"use client";
import { roles } from "@/lib/data";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
export default function Experience() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".role", {
        scrollTrigger: { trigger: ".timeline", start: "top 75%" },
        opacity: 0,
        x: -30,
        duration: 0.7,
        stagger: 0.2,
      });
    }, ref);
    return () => ctx.revert();
  }, []);
  return (
    <section id="experience" ref={ref} className="section">
      <div className="container experience">
        <div>
          <div className="eyebrow">03 / EXPERIENCE</div>
          <h2 className="section-title" style={{ marginTop: 28 }}>
            WHERE I&apos;VE
            <br />
            BUILT.
          </h2>
        </div>
        <div className="timeline">
          {roles.map((r) => (
            <article className="role" key={r.company}>
              <div className="year">{r.year}</div>
              <h3>{r.role}</h3>
              <div className="company">{r.company}</div>
              <p>{r.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

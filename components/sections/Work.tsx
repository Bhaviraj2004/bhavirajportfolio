"use client";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { projects } from "@/lib/data";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
export default function Work() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".project").forEach((p) => {
        const img = p.querySelector("img");
        if (img)
          gsap.fromTo(
            img,
            { scale: 1.16 },
            {
              scale: 1,
              duration: 1.4,
              ease: "none",
              scrollTrigger: {
                trigger: p,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            },
          );
      });
    }, ref);
    return () => ctx.revert();
  }, []);
  return (
    <section id="work" ref={ref} className="section">
      <div className="container">
        <div className="section-head">
          <h2 className="section-title">
            SELECTED
            <br />
            WORK
          </h2>
          <span className="eyebrow">03 / PROJECTS</span>
        </div>
        {projects.map((p) => (
          <article className="project" key={p.num}>
            <div className="project-info">
              <div className="project-num">{p.num} / FEATURED PROJECT</div>
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
              <div className="tags">
                {p.tags.map((t) => (
                  <span className="tag" key={t}>
                    {t}
                  </span>
                ))}
              </div>
              <a className="project-link" href="#contact">
                DISCUSS A SIMILAR PROJECT <ArrowUpRight size={15} />
              </a>
            </div>
            <div className="visual">
              <Image
                src={p.image}
                alt={p.title}
                fill
                sizes="(max-width:800px) 100vw, 60vw"
              />
              <div className="visual-label">{p.label}</div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

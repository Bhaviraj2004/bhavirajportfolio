import { labs } from "@/lib/data";
import { ArrowUpRight } from "lucide-react";
export default function Lab() {
  return (
    <section id="lab" className="section">
      <div className="container">
        <div className="section-head">
          <h2 className="section-title">
            LAB /<br />
            EXPERIMENTS
          </h2>
          <span className="eyebrow">SMALL BUILDS / BIG CURIOSITY</span>
        </div>
        <div className="lab-grid">
          {labs.map(([title, desc, tags], i) => (
            <article className="lab-card" key={title}>
              <div>
                <span>0{i + 1}</span>
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <span>{tags}</span>
                <ArrowUpRight size={16} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";
export default function Beyond() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-head">
          <h2 className="section-title">
            BEYOND
            <br />
            CODE.
          </h2>
          <span className="eyebrow">VISUAL / CREATIVE</span>
        </div>
        <div className="about-grid">
          <p className="about-copy">
            I build. I design. <span>I capture.</span>
          </p>
          <div
            style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}
          >
            <div className="visual" style={{ aspectRatio: "1" }}>
              <Image
                src="https://images.unsplash.com/photo-1492724441997-5dc865305da7?auto=format&fit=crop&w=1000&q=80"
                alt="Creative visual"
                fill
                sizes="50vw"
              />
            </div>
            <div className="visual" style={{ aspectRatio: "1" }}>
              <Image
                src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=80"
                alt="Creative workspace"
                fill
                sizes="50vw"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

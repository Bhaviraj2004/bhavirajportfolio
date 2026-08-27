export default function Thinking() {
  return (
    <section className="section">
      <div className="container">
        <div className="about-grid">
          <div>
            <div className="eyebrow">05 / HOW I THINK</div>
          </div>
          <div>
            <p className="about-copy">
              Code is the output. <span>Thinking is the work.</span>
            </p>
            <div style={{ marginTop: 55 }}>
              <div className="line" />
              <div style={{ padding: "28px 0" }}>
                <span className="eyebrow">01 — UNDERSTAND THE PROBLEM</span>
                <p className="muted" style={{ lineHeight: 1.7 }}>
                  Before choosing a stack, understand what actually needs to be
                  solved.
                </p>
              </div>
              <div className="line" />
              <div style={{ padding: "28px 0" }}>
                <span className="eyebrow">02 — BUILD FOR THE REAL WORLD</span>
                <p className="muted" style={{ lineHeight: 1.7 }}>
                  Authentication, performance, scalability and deployment matter
                  as much as the UI.
                </p>
              </div>
              <div className="line" />
              <div style={{ padding: "28px 0" }}>
                <span className="eyebrow">03 — KEEP EXPERIMENTING</span>
                <p className="muted" style={{ lineHeight: 1.7 }}>
                  Build small. Learn fast. Ship often.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

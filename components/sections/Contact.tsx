"use client";
import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [loading, setLoading] = useState(false);
  const [showPopup, setShowPopup] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      message: formData.get("message"),
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        setShowPopup(true);
        (e.target as HTMLFormElement).reset();
      } else {
        alert("Something went wrong. Please try again.");
      }
    } catch (err) {
      alert("Something went wrong. Please try again.");
    }
    setLoading(false);
  };

  return (
    <>
      <section id="contact" className="contact">
        <div className="container contact-grid">
          <div>
            <div className="eyebrow">06 / CONTACT</div>
            <h2 className="contact-title display">
              <span>READY</span>
              <span>TO</span>
              <span>CONNECT.</span>
            </h2>
            <div className="actions">
              <a className="btn primary" href="mailto:bhaviraj439@gmail.com">
                bhaviraj439@gmail.com <Mail size={15} />
              </a>
              <a
                className="btn"
                href="https://github.com/Bhaviraj2004"
                target="_blank"
                rel="noreferrer"
              >
                <Github size={15} /> GitHub <ArrowUpRight size={13} />
              </a>
              <a
                className="btn"
                href="https://in.linkedin.com/in/bhaviraj-chundawat"
                target="_blank"
                rel="noreferrer"
              >
                <Linkedin size={15} /> LinkedIn <ArrowUpRight size={13} />
              </a>
            </div>
          </div>
          <div>
            <form className="contact-form" onSubmit={handleSubmit}>
              <input type="text" name="name" placeholder="Your Name" required />
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                required
              />
              <textarea
                name="message"
                placeholder="Tell me about your project..."
                required
              ></textarea>
              <button type="submit" className="btn primary" disabled={loading}>
                {loading ? "SENDING..." : "SEND MESSAGE"}{" "}
                <ArrowUpRight size={15} />
              </button>
            </form>
          </div>
        </div>
      </section>

      {showPopup && (
        <div className="popup-overlay" onClick={() => setShowPopup(false)}>
          <div className="popup-content" onClick={(e) => e.stopPropagation()}>
            <h3>Thank You!</h3>
            <p>
              Your message has been sent successfully. I will get back to you
              soon.
            </p>
            <button className="popup-close" onClick={() => setShowPopup(false)}>
              CLOSE
            </button>
          </div>
        </div>
      )}
    </>
  );
}

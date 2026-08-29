"use client";
import { ArrowUpRight } from "lucide-react";
import LanguageSwitcher from "./LanguageSwitcher";

export default function Nav() {
  return (
    <header className="nav">
      <div className="container nav-inner">
        <a href="#top" className="brand">
          BHAVIRAJ CHUNDAWAT
        </a>
        <nav className="nav-links">
          <a href="#work">01 WORK</a>
          <a href="#about">02 ABOUT</a>
          <a href="#experience">03 EXPERIENCE</a>
          <a href="#lab">04 LAB</a>
        </nav>
        <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
          <LanguageSwitcher />
          <a
            className="talk mobile-hidden"
            href="https://drive.google.com/file/d/1DqYdb-gkLTHXEzerJ6N4PLOrfJM77fcL/view?usp=sharing"
            target="_blank"
            rel="noreferrer"
          >
            RESUME <ArrowUpRight size={13} />
          </a>
          <a className="talk" href="#contact">
            LET&apos;S TALK <ArrowUpRight size={13} />
          </a>
        </div>
      </div>
    </header>
  );
}

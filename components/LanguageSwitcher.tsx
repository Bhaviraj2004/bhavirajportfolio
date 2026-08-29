"use client";

import { useEffect, useState, useRef } from "react";
import { Globe, ChevronDown, Check, Search } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

const languages = [
  { code: "af", name: "Afrikaans" },
  { code: "sq", name: "Albanian" },
  { code: "am", name: "Amharic" },
  { code: "ar", name: "Arabic" },
  { code: "hy", name: "Armenian" },
  { code: "az", name: "Azerbaijani" },
  { code: "eu", name: "Basque" },
  { code: "be", name: "Belarusian" },
  { code: "bn", name: "Bengali" },
  { code: "bs", name: "Bosnian" },
  { code: "bg", name: "Bulgarian" },
  { code: "ca", name: "Catalan" },
  { code: "ceb", name: "Cebuano" },
  { code: "ny", name: "Chichewa" },
  { code: "zh-CN", name: "Chinese (Simplified)" },
  { code: "zh-TW", name: "Chinese (Traditional)" },
  { code: "co", name: "Corsican" },
  { code: "hr", name: "Croatian" },
  { code: "cs", name: "Czech" },
  { code: "da", name: "Danish" },
  { code: "nl", name: "Dutch" },
  { code: "en", name: "English" },
  { code: "eo", name: "Esperanto" },
  { code: "et", name: "Estonian" },
  { code: "tl", name: "Filipino" },
  { code: "fi", name: "Finnish" },
  { code: "fr", name: "French" },
  { code: "fy", name: "Frisian" },
  { code: "gl", name: "Galician" },
  { code: "ka", name: "Georgian" },
  { code: "de", name: "German" },
  { code: "el", name: "Greek" },
  { code: "gu", name: "Gujarati" },
  { code: "ht", name: "Haitian Creole" },
  { code: "ha", name: "Hausa" },
  { code: "haw", name: "Hawaiian" },
  { code: "iw", name: "Hebrew" },
  { code: "hi", name: "Hindi" },
  { code: "hmn", name: "Hmong" },
  { code: "hu", name: "Hungarian" },
  { code: "is", name: "Icelandic" },
  { code: "ig", name: "Igbo" },
  { code: "id", name: "Indonesian" },
  { code: "ga", name: "Irish" },
  { code: "it", name: "Italian" },
  { code: "ja", name: "Japanese" },
  { code: "jw", name: "Javanese" },
  { code: "kn", name: "Kannada" },
  { code: "kk", name: "Kazakh" },
  { code: "km", name: "Khmer" },
  { code: "rw", name: "Kinyarwanda" },
  { code: "ko", name: "Korean" },
  { code: "ku", name: "Kurdish (Kurmanji)" },
  { code: "ky", name: "Kyrgyz" },
  { code: "lo", name: "Lao" },
  { code: "la", name: "Latin" },
  { code: "lv", name: "Latvian" },
  { code: "lt", name: "Lithuanian" },
  { code: "lb", name: "Luxembourgish" },
  { code: "mk", name: "Macedonian" },
  { code: "mg", name: "Malagasy" },
  { code: "ms", name: "Malay" },
  { code: "ml", name: "Malayalam" },
  { code: "mt", name: "Maltese" },
  { code: "mi", name: "Maori" },
  { code: "mr", name: "Marathi" },
  { code: "mn", name: "Mongolian" },
  { code: "my", name: "Myanmar (Burmese)" },
  { code: "ne", name: "Nepali" },
  { code: "no", name: "Norwegian" },
  { code: "or", name: "Odia (Oriya)" },
  { code: "ps", name: "Pashto" },
  { code: "fa", name: "Persian" },
  { code: "pl", name: "Polish" },
  { code: "pt", name: "Portuguese" },
  { code: "pa", name: "Punjabi" },
  { code: "ro", name: "Romanian" },
  { code: "ru", name: "Russian" },
  { code: "sm", name: "Samoan" },
  { code: "gd", name: "Scots Gaelic" },
  { code: "sr", name: "Serbian" },
  { code: "st", name: "Sesotho" },
  { code: "sn", name: "Shona" },
  { code: "sd", name: "Sindhi" },
  { code: "si", name: "Sinhala" },
  { code: "sk", name: "Slovak" },
  { code: "sl", name: "Slovenian" },
  { code: "so", name: "Somali" },
  { code: "es", name: "Spanish" },
  { code: "su", name: "Sundanese" },
  { code: "sw", name: "Swahili" },
  { code: "sv", name: "Swedish" },
  { code: "tg", name: "Tajik" },
  { code: "ta", name: "Tamil" },
  { code: "tt", name: "Tatar" },
  { code: "te", name: "Telugu" },
  { code: "th", name: "Thai" },
  { code: "tr", name: "Turkish" },
  { code: "tk", name: "Turkmen" },
  { code: "uk", name: "Ukrainian" },
  { code: "ur", name: "Urdu" },
  { code: "ug", name: "Uyghur" },
  { code: "uz", name: "Uzbek" },
  { code: "vi", name: "Vietnamese" },
  { code: "cy", name: "Welsh" },
  { code: "xh", name: "Xhosa" },
  { code: "yi", name: "Yiddish" },
  { code: "yo", name: "Yoruba" },
  { code: "zu", name: "Zulu" },
];

export default function LanguageSwitcher() {
  const [isOpen, setIsOpen] = useState(false);
  const [isTranslating, setIsTranslating] = useState(false);
  const [currentLang, setCurrentLang] = useState("en");
  const [search, setSearch] = useState("");
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Check if a language cookie exists
    const match = document.cookie.match(/(^|;) ?googtrans=([^;]*)(;|$)/);
    if (match) {
      const lang = match[2].split("/")[2];
      if (lang) setCurrentLang(lang);
    }

    // Preconnect hints
    const preconnect1 = document.createElement("link");
    preconnect1.rel = "preconnect";
    preconnect1.href = "https://translate.googleapis.com";
    document.head.appendChild(preconnect1);

    const preconnect2 = document.createElement("link");
    preconnect2.rel = "preconnect";
    preconnect2.href = "https://translate.google.com";
    document.head.appendChild(preconnect2);

    // Provide the initialization callback for Google Translate
    (window as any).googleTranslateElementInit = () => {
      new (window as any).google.translate.TranslateElement(
        { pageLanguage: "en", autoDisplay: false },
        "google_translate_element"
      );
    };

    // Inject Google Translate Script
    const script = document.createElement("script");
    script.src =
      "//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
    script.async = true;
    document.body.appendChild(script);

    // Close dropdown on click outside
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Clear search input smoothly when dropdown closes
  useEffect(() => {
    if (!isOpen) {
      const timer = setTimeout(() => setSearch(""), 200); // Wait for close animation
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  const changeLanguage = (langCode: string) => {
    if (langCode === currentLang) {
      setIsOpen(false);
      return;
    }

    setIsOpen(false);
    setIsTranslating(true); // Show hardware-accelerated overlay

    setTimeout(() => {
      setCurrentLang(langCode);

      if (langCode === "en") {
        // Clear cookies
        document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
        document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; domain=" + window.location.hostname + "; path=/;";
        
        const select = document.querySelector(".goog-te-combo") as HTMLSelectElement;
        if (select) {
          select.value = "en";
          select.dispatchEvent(new Event("change", { bubbles: true }));
          select.value = "";
          select.dispatchEvent(new Event("change", { bubbles: true }));
        }
      } else {
        const select = document.querySelector(".goog-te-combo") as HTMLSelectElement;
        if (select) {
          select.value = langCode;
          select.dispatchEvent(new Event("change", { bubbles: true }));
        } else {
          setTimeout(() => {
            const retrySelect = document.querySelector(".goog-te-combo") as HTMLSelectElement;
            if (retrySelect) {
              retrySelect.value = langCode;
              retrySelect.dispatchEvent(new Event("change", { bubbles: true }));
            }
          }, 500);
        }
      }
      
      // Hide overlay after translation fetches
      setTimeout(() => {
        setIsTranslating(false);
      }, 800);

    }, 300); // Wait for overlay to fade in completely before heavy DOM manipulation
  };

  const filteredLangs = languages.filter((l) =>
    l.name.toLowerCase().includes(search.toLowerCase())
  );

  const currentLangName = languages.find((l) => l.code === currentLang)?.name || "English";

  return (
    <>
      <div 
        style={{
          position: 'fixed',
          top: 0, left: 0, right: 0, bottom: 0,
          backgroundColor: '#080808',
          zIndex: 999999,
          pointerEvents: 'none',
          opacity: isTranslating ? 1 : 0,
          transition: 'opacity 0.4s ease-in-out'
        }}
      />
      <div className="lang-switcher-container" ref={dropdownRef}>
        <style dangerouslySetInnerHTML={{__html: `
          .skiptranslate iframe,
          .goog-te-banner-frame.skiptranslate,
          #goog-gt-tt,
          .goog-te-spinner-pos,
          .goog-te-spinner-animation,
          .goog-tooltip,
          .goog-tooltip:hover,
          .VIpgJd-Zvi9od-aZ2wEe-wvrH-eb,
          .VIpgJd-Zvi9od-ORHb-OEVmcd,
          #goog-gt-vt,
          body > .skiptranslate {
            display: none !important;
            opacity: 0 !important;
            visibility: hidden !important;
            pointer-events: none !important;
          }
          body {
            top: 0px !important;
            position: static !important;
          }
        `}} />
      <div id="google_translate_element" style={{ display: "none" }}></div>
      
      {/* Add notranslate class to prevent language names from being translated */}
      <button className="lang-btn notranslate" onClick={() => setIsOpen(!isOpen)}>
        <Globe size={13} />
        <span className="mobile-hidden">{currentLangName.toUpperCase()}</span>
        <ChevronDown size={13} style={{ transform: isOpen ? 'rotate(180deg)' : 'none', transition: '0.3s' }} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="lang-dropdown notranslate"
          >
            <div className="lang-search">
              <Search size={12} style={{ position: 'absolute', top: '19px', left: '20px', color: '#8c8c87' }} />
              <input
                type="text"
                placeholder="Search..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{ paddingLeft: '28px' }}
                autoFocus
                className="notranslate"
              />
            </div>
            <div className="lang-list" data-lenis-prevent="true">
              {filteredLangs.length > 0 ? (
                filteredLangs.map((lang) => (
                  <div
                    key={lang.code}
                    className={`lang-item ${currentLang === lang.code ? "active" : ""}`}
                    onClick={() => changeLanguage(lang.code)}
                  >
                    <span>{lang.name}</span>
                    {currentLang === lang.code && <Check size={14} />}
                  </div>
                ))
              ) : (
                <div style={{ padding: '10px 15px', color: '#8c8c87' }}>No results</div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
    </>
  );
}

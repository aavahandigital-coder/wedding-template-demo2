"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { AppStage } from "@/app/page";
import Navbar from "@/components/Navbar";

interface EndingPageProps {
  onHome: () => void;
  onNavigate?: (stage: AppStage) => void;
  currentStage?: AppStage;
}

// ── Typewriter Hook ───────────────────────────────────────────────────────────
function useTypewriter(text: string, trigger: boolean, delay: number = 0) {
  const [displayed, setDisplayed] = useState("");
  const hasRun = useRef(false);

  useEffect(() => {
    if (!trigger || hasRun.current) return;
    hasRun.current = true;
    let i = 0;
    const timeout = setTimeout(() => {
      const interval = setInterval(() => {
        i++;
        setDisplayed(text.slice(0, i));
        if (i >= text.length) clearInterval(interval);
      }, 48);
      return () => clearInterval(interval);
    }, delay * 1000);
    return () => clearTimeout(timeout);
  }, [trigger, text, delay]);

  return displayed;
}

// ── Word by Word Text ─────────────────────────────────────────────────────────
function WordByWord({
  text,
  trigger,
  baseDelay,
  style,
}: {
  text: string;
  trigger: boolean;
  baseDelay: number;
  style?: React.CSSProperties;
}) {
  const words = text.split(" ");
  return (
    <span style={{ display: "inline", ...style }}>
      {words.map((word, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 12 }}
          animate={trigger ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{
            duration: 0.5,
            delay: baseDelay + i * 0.12,
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{ display: "inline-block", marginRight: "0.28em" }}
        >
          {word}
        </motion.span>
      ))}
    </span>
  );
}

// ── Section Divider ───────────────────────────────────────────────────────────
function LotusDiv({ delay = 0 }: { delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, scaleX: 0.3 }}
      whileInView={{ opacity: 1, scaleX: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "10px",
        margin: "clamp(12px,2.5vw,20px) 0",
      }}
    >
      <div
        style={{
          width: "clamp(40px,8vw,90px)",
          height: "1px",
          background: "linear-gradient(to right, transparent, #C9A84C)",
        }}
      />
      <span style={{ fontSize: "16px" }}>🪷</span>
      <div
        style={{
          width: "clamp(40px,8vw,90px)",
          height: "1px",
          background: "linear-gradient(to left, transparent, #C9A84C)",
        }}
      />
    </motion.div>
  );
}

// ── RSVP Card ─────────────────────────────────────────────────────────────────
function RSVPCard({ trigger }: { trigger: boolean }) {
  return (
    <motion.div
      initial={{ y: 80, opacity: 0 }}
      animate={trigger ? { y: 0, opacity: 1 } : { y: 80, opacity: 0 }}
      transition={{ duration: 0.85, delay: 1.4, ease: [0.22, 1, 0.36, 1] }}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "clamp(12px,3vw,24px)",
        background: "linear-gradient(135deg,#8B1A3C 0%,#6B0F2A 100%)",
        border: "2px solid #C9A84C",
        borderRadius: "clamp(4px,1vw,8px)",
        padding: "clamp(14px,2.5vw,22px) clamp(20px,4vw,40px)",
        boxShadow:
          "0 8px 40px rgba(139,26,60,0.5), inset 0 0 0 1px rgba(201,168,76,0.2)",
        cursor: "pointer",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Inner border */}
      <div
        style={{
          position: "absolute",
          inset: "5px",
          border: "1px solid rgba(201,168,76,0.25)",
          borderRadius: "4px",
          pointerEvents: "none",
        }}
      />

      {/* Left gold decorative line */}
      <div
        style={{
          position: "absolute",
          left: "10px",
          top: "50%",
          transform: "translateY(-50%)",
          width: "3px",
          height: "60%",
          background:
            "linear-gradient(to bottom, transparent, #C9A84C, transparent)",
          borderRadius: "2px",
        }}
      />
      <div
        style={{
          position: "absolute",
          right: "10px",
          top: "50%",
          transform: "translateY(-50%)",
          width: "3px",
          height: "60%",
          background:
            "linear-gradient(to bottom, transparent, #C9A84C, transparent)",
          borderRadius: "2px",
        }}
      />

      {/* Rings icon */}
      <div
        style={{
          width: "clamp(44px,7vw,64px)",
          height: "clamp(44px,7vw,64px)",
          borderRadius: "50%",
          background: "rgba(255,255,255,0.1)",
          border: "1.5px solid rgba(201,168,76,0.5)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "clamp(20px,3.5vw,28px)",
          flexShrink: 0,
        }}
      >
        💍
      </div>

      {/* Text */}
      <div>
        <p
          style={{
            fontFamily: "'Cinzel', serif",
            fontSize: "clamp(15px,2.8vw,22px)",
            color: "white",
            letterSpacing: "0.18em",
            fontWeight: 600,
            lineHeight: 1.2,
            marginBottom: "4px",
          }}
        >
          RSVP
        </p>
        <p
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontStyle: "italic",
            fontSize: "clamp(12px,1.8vw,15px)",
            color: "rgba(232,213,163,0.9)",
            lineHeight: 1.4,
          }}
        >
          We'd be honored to
          <br />
          have you with us
        </p>
      </div>
    </motion.div>
  );
}

// ── Contact Card ──────────────────────────────────────────────────────────────
function ContactCard({
  name,
  phone,
  email,
  side,
  trigger,
}: {
  name: string;
  phone: string;
  email: string;
  side: "left" | "right";
  trigger: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: side === "left" ? -60 : 60 }}
      animate={trigger ? { opacity: 1, x: 0 } : { opacity: 0, x: side === "left" ? -60 : 60 }}
      transition={{ duration: 0.75, delay: side === "left" ? 0.1 : 0.25, ease: [0.22, 1, 0.36, 1] }}
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "clamp(6px,1.2vw,10px)",
        flex: "1 1 clamp(140px,20vw,220px)",
        maxWidth: "220px",
      }}
    >
      <p
        style={{
          fontFamily: "'Cinzel', serif",
          fontSize: "clamp(13px,2.2vw,18px)",
          color: "white",
          letterSpacing: "0.1em",
          fontWeight: 600,
          textAlign: "center",
        }}
      >
        {name}
      </p>

      {/* Gold divider */}
      <div
        style={{
          width: "clamp(30px,6vw,60px)",
          height: "1px",
          background: "linear-gradient(to right, transparent, #C9A84C, transparent)",
        }}
      />

      {/* Phone */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
        }}
      >
        <span style={{ fontSize: "13px", opacity: 0.8 }}>📞</span>
        <p
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(12px,1.8vw,14px)",
            color: "rgba(232,213,163,0.85)",
            letterSpacing: "0.04em",
          }}
        >
          {phone}
        </p>
      </div>

      {/* Email */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
        }}
      >
        <span style={{ fontSize: "13px", opacity: 0.8 }}>✉</span>
        <p
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(11px,1.7vw,13px)",
            color: "rgba(232,213,163,0.75)",
            letterSpacing: "0.03em",
          }}
        >
          {email}
        </p>
      </div>
    </motion.div>
  );
}

// ── RA Monogram ───────────────────────────────────────────────────────────────
function RAMonogram({ trigger }: { trigger: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.7 }}
      animate={trigger ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.7 }}
      transition={{ duration: 0.7, delay: 0.4, ease: [0.34, 1.4, 0.64, 1] }}
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "6px",
        flex: "0 0 auto",
      }}
    >
      <div
        style={{
          width: "clamp(64px,10vw,90px)",
          height: "clamp(64px,10vw,90px)",
          borderRadius: "50%",
          border: "2px solid #C9A84C",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "rgba(253,246,236,0.08)",
          boxShadow: "0 4px 20px rgba(201,168,76,0.25)",
        }}
      >
        <span
          style={{
            fontFamily: "'Great Vibes', cursive",
            fontSize: "clamp(22px,4vw,34px)",
            color: "#E8D5A3",
            lineHeight: 1,
          }}
        >
          R
        </span>
        <div
          style={{
            width: "clamp(28px,5vw,40px)",
            height: "1px",
            background: "#C9A84C",
            margin: "2px 0",
          }}
        />
        <span
          style={{
            fontFamily: "'Great Vibes', cursive",
            fontSize: "clamp(22px,4vw,34px)",
            color: "#E8D5A3",
            lineHeight: 1,
          }}
        >
          A
        </span>
      </div>
      {/* Small lotus below monogram */}
      <span style={{ fontSize: "14px", opacity: 0.7 }}>🪷</span>
    </motion.div>
  );
}

// ── Main EndingPage ───────────────────────────────────────────────────────────
export default function EndingPage({
  onHome,
  onNavigate,
  currentStage = "ending",
}: EndingPageProps) {
  const heroRef = useRef<HTMLDivElement>(null);
  const rsvpRef = useRef<HTMLDivElement>(null);
  const locationRef = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLDivElement>(null);
  const footerRef = useRef<HTMLDivElement>(null);

  const heroInView = useInView(heroRef, { once: true, margin: "-40px" });
  const rsvpInView = useInView(rsvpRef, { once: true, margin: "-40px" });
  const locationInView = useInView(locationRef, { once: true, margin: "-60px" });
  const contactInView = useInView(contactRef, { once: true, margin: "-60px" });
  const footerInView = useInView(footerRef, { once: true, margin: "-40px" });

  const footerTyped = useTypewriter(
    "We can't wait to celebrate with you!",
    footerInView,
    0.4
  );

  const handleNavigate = (stage: AppStage) => {
    if (onNavigate) onNavigate(stage);
    else if (stage === "home") onHome();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      style={{
      minHeight: "100vh",
      overflowX: "hidden",

      backgroundImage: "url('/images/ending-bg.png')",
      backgroundSize: "100% auto",
      backgroundPosition: "center top",
      backgroundRepeat: "repeat-y",
    }}
      >
      <style>{`
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
      `}</style>

      {/* ── Navbar ── */}
      <Navbar active={currentStage} onNavigate={handleNavigate} />

      {/* ══════════════════════════════════════════
          HERO — dark temple interior + blessing text
      ══════════════════════════════════════════ */}
      <section
        ref={heroRef}
        style={{
          position: "relative",
          width: "100%",
          minHeight: "100svh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
        }}
      >
        {/* Hero background */}
       

        {/* Lotus top ornament */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={heroInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          style={{
            position: "relative",
            zIndex: 5,
            display: "flex",
            alignItems: "center",
            gap: "10px",
            marginBottom: "clamp(16px,3vw,28px)",
          }}
        >
          <div
            style={{
              width: "clamp(30px,6vw,60px)",
              height: "1px",
              background: "linear-gradient(to right, transparent, #C9A84C)",
            }}
          />
          <span style={{ fontSize: "18px" }}>🪷</span>
          <div
            style={{
              width: "clamp(30px,6vw,60px)",
              height: "1px",
              background: "linear-gradient(to left, transparent, #C9A84C)",
            }}
          />
        </motion.div>

        {/* HERO TEXT — word by word, line by line */}
        <div
          style={{
            position: "relative",
            zIndex: 5,
            textAlign: "center",
            padding: "0 clamp(16px,5vw,60px)",
            paddingTop: "72px",
          }}
        >
          {/* Line 1 — "With the blessings" */}
          <div
            style={{
              fontFamily: "'Great Vibes', cursive",
              fontSize: "clamp(36px,6.5vw,72px)",
              color: "#FDF6EC",
              lineHeight: 1.15,
              textShadow: "0 2px 28px rgba(201,168,76,0.3)",
              marginBottom: "clamp(6px,1.2vw,12px)",
            }}
          >
            <WordByWord
              text="With the blessings"
              trigger={heroInView}
              baseDelay={0.8}
            />
          </div>

          {/* Line 2 — "of the divine, we begin our" */}
          <div
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(18px,3vw,32px)",
              color: "rgba(253,246,236,0.9)",
              lineHeight: 1.5,
              letterSpacing: "0.02em",
              marginBottom: "clamp(4px,0.8vw,8px)",
            }}
          >
            <WordByWord
              text="of the divine, we begin our"
              trigger={heroInView}
              baseDelay={1.5}
            />
          </div>

          {/* Line 3 — "journey together." */}
          <div
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(18px,3vw,32px)",
              color: "rgba(253,246,236,0.9)",
              lineHeight: 1.5,
              letterSpacing: "0.02em",
              marginBottom: "clamp(16px,3vw,28px)",
            }}
          >
            <WordByWord
              text="journey together."
              trigger={heroInView}
              baseDelay={2.1}
            />
          </div>

          {/* Heart divider */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={heroInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 2.6 }}
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: "8px",
              marginBottom: "clamp(20px,4vw,40px)",
            }}
          >
            <div
              style={{
                width: "clamp(20px,4vw,44px)",
                height: "1px",
                background: "linear-gradient(to right, transparent, #C9A84C)",
              }}
            />
            <span style={{ fontSize: "10px", color: "#8B1A3C" }}>♥</span>
            <div
              style={{
                width: "clamp(20px,4vw,44px)",
                height: "1px",
                background: "linear-gradient(to left, transparent, #C9A84C)",
              }}
            />
          </motion.div>
        </div>

        {/* RSVP card */}
        <div
          ref={rsvpRef}
          style={{
            position: "relative",
            zIndex: 5,
            display: "flex",
            justifyContent: "center",
            paddingBottom: "clamp(32px,6vw,64px)",
          }}
        >
          <RSVPCard trigger={rsvpInView} />
        </div>
      </section>

      {/* ══════════════════════════════════════════
          LOCATION SECTION
      ══════════════════════════════════════════ */}
      <section
        ref={locationRef}
        style={{
          background: "rgba(26,10,14,0.55)",
            padding:
              "clamp(28px,5vw,52px) clamp(16px,5vw,60px) clamp(32px,5vw,56px)",
        }}
      >
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={locationInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "clamp(12px,3vw,24px)",
            marginBottom: "clamp(16px,3vw,28px)",
          }}
        >
          <div
            style={{
              flex: 1,
              height: "1px",
              maxWidth: "200px",
              background: "linear-gradient(to right, transparent, rgba(201,168,76,0.5))",
            }}
          />
          <p
            style={{
              fontFamily: "'Cinzel', serif",
              fontSize: "clamp(10px,1.6vw,13px)",
              color: "#C9A84C",
              letterSpacing: "0.28em",
              textTransform: "uppercase",
              fontWeight: 500,
            }}
          >
            Location
          </p>
          <div
            style={{
              flex: 1,
              height: "1px",
              maxWidth: "200px",
              background: "linear-gradient(to left, transparent, rgba(201,168,76,0.5))",
            }}
          />
        </motion.div>

        {/* Map + Address row */}
        <div
          style={{
            maxWidth: "820px",
            margin: "0 auto",
            display: "flex",
            gap: "clamp(12px,2.5vw,24px)",
            flexWrap: "wrap",
            alignItems: "stretch",
          }}
        >
          {/* Map — slides in from left */}
          <motion.div
            initial={{ opacity: 0, x: -70 }}
            animate={locationInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.85, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            style={{
              flex: "1 1 clamp(220px,45%,420px)",
              borderRadius: "6px",
              overflow: "hidden",
              border: "1.5px solid rgba(201,168,76,0.35)",
              boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
              minHeight: "clamp(180px,28vw,280px)",
              background: "#2C1810",
            }}
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3878.123!2d79.3700!3d13.6300!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zU3JpIFZlbmthdGVzd2FyYSBUZW1wbGU!5e0!3m2!1sen!2sin!4v1234567890"
              width="100%"
              height="100%"
              style={{
                border: "none",
                display: "block",
                minHeight: "clamp(180px,28vw,280px)",
                filter: "sepia(0.2) saturate(0.9)",
              }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Wedding venue location"
            />
          </motion.div>

          {/* Address card — slides in from right */}
          <motion.div
            initial={{ opacity: 0, x: 70 }}
            animate={locationInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.85, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
            style={{
              flex: "1 1 clamp(200px,40%,340px)",
              background: "rgba(253,246,236,0.06)",
              border: "1.5px solid rgba(201,168,76,0.3)",
              borderRadius: "6px",
              padding: "clamp(16px,3vw,28px)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              gap: "clamp(10px,2vw,16px)",
              position: "relative",
            }}
          >
            {/* Inner border */}
            <div
              style={{
                position: "absolute",
                inset: "6px",
                border: "1px solid rgba(201,168,76,0.15)",
                borderRadius: "4px",
                pointerEvents: "none",
              }}
            />

            {/* Pin icon */}
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <span style={{ fontSize: "clamp(20px,3vw,28px)" }}>📍</span>
              <p
                style={{
                  fontFamily: "'Cinzel', serif",
                  fontSize: "clamp(12px,2vw,16px)",
                  color: "#E8D5A3",
                  letterSpacing: "0.06em",
                  fontWeight: 600,
                  lineHeight: 1.35,
                }}
              >
                Sri Venkateswara
                <br />
                Swamy Temple
              </p>
            </div>

            <div
              style={{
                width: "clamp(40px,8vw,80px)",
                height: "1px",
                background: "linear-gradient(to right, #C9A84C, transparent)",
              }}
            />

            <p
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "clamp(12px,1.8vw,14px)",
                color: "rgba(232,213,163,0.75)",
                lineHeight: 1.75,
              }}
            >
              123 Temple Road,
              <br />
              Tirupati, Andhra Pradesh 517501
            </p>

            {/* Get directions button */}
            <motion.a
              href="https://maps.google.com"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                background: "rgba(139,26,60,0.75)",
                border: "1px solid rgba(201,168,76,0.4)",
                color: "white",
                fontFamily: "'Cinzel', serif",
                fontSize: "clamp(9px,1.4vw,11px)",
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                padding: "clamp(9px,1.6vw,12px) clamp(16px,3vw,24px)",
                borderRadius: "50px",
                cursor: "pointer",
                textDecoration: "none",
                width: "fit-content",
                boxShadow: "0 4px 16px rgba(139,26,60,0.3)",
              }}
            >
              <span style={{ fontSize: "12px" }}>🗺</span>
              Get Directions
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          CONTACT SECTION
      ══════════════════════════════════════════ */}
      <section
        ref={contactRef}
        style={{
          background: "rgba(16,6,8,0.55)",
          padding:
            "clamp(28px,5vw,52px) clamp(16px,5vw,60px) clamp(32px,5vw,56px)",
          borderTop: "1px solid rgba(201,168,76,0.15)",
        }}
      >
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={contactInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "clamp(12px,3vw,24px)",
            marginBottom: "clamp(20px,4vw,36px)",
          }}
        >
          <div
            style={{
              flex: 1,
              height: "1px",
              maxWidth: "200px",
              background: "linear-gradient(to right, transparent, rgba(201,168,76,0.5))",
            }}
          />
          <p
            style={{
              fontFamily: "'Cinzel', serif",
              fontSize: "clamp(10px,1.6vw,13px)",
              color: "#C9A84C",
              letterSpacing: "0.28em",
              textTransform: "uppercase",
              fontWeight: 500,
            }}
          >
            Contact
          </p>
          <div
            style={{
              flex: 1,
              height: "1px",
              maxWidth: "200px",
              background: "linear-gradient(to left, transparent, rgba(201,168,76,0.5))",
            }}
          />
        </motion.div>

        {/* Three column: Rohit | RA | Ananya */}
        <div
          style={{
            maxWidth: "720px",
            margin: "0 auto",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "clamp(20px,5vw,56px)",
            flexWrap: "wrap",
          }}
        >
          <ContactCard
            name="Rohit"
            phone="+91 98765 43210"
            email="rohit@example.com"
            side="left"
            trigger={contactInView}
          />

          <RAMonogram trigger={contactInView} />

          <ContactCard
            name="Ananya"
            phone="+91 91234 56789"
            email="ananya@example.com"
            side="right"
            trigger={contactInView}
          />
        </div>
      </section>

      {/* ══════════════════════════════════════════
          FOOTER
      ══════════════════════════════════════════ */}
      <footer
        ref={footerRef}
        style={{
          background: "rgba(10,3,5,0.65)",
          borderTop: "1px solid rgba(201,168,76,0.15)",
          padding: "clamp(24px,4vw,44px) clamp(16px,5vw,60px)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "clamp(12px,2.5vw,20px)",
        }}
      >
        {/* Lotus ornament line */}
        <LotusDiv />

        {/* Typewriter footer text */}
        <div
          style={{
            fontFamily: "'Great Vibes', cursive",
            fontSize: "clamp(22px,4vw,40px)",
            color: "#E8D5A3",
            textAlign: "center",
            lineHeight: 1.4,
            minHeight: "clamp(32px,5vw,56px)",
          }}
        >
          {footerTyped}
          {footerTyped.length === "We can't wait to celebrate with you!".length &&
            footerInView && (
              <span
                style={{
                  display: "inline-block",
                  width: "2px",
                  height: "0.9em",
                  background: "#C9A84C",
                  marginLeft: "2px",
                  verticalAlign: "middle",
                  animation: "blink 0.7s step-end infinite",
                }}
              />
            )}
        </div>

        {/* Heart ornament */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={footerInView ? { opacity: 1, scale: 1 } : {}}
          transition={{
            duration: 0.5,
            delay: 2.5,
            ease: [0.34, 1.56, 0.64, 1],
          }}
          style={{ display: "flex", alignItems: "center", gap: "10px" }}
        >
          <div
            style={{
              width: "clamp(30px,6vw,60px)",
              height: "1px",
              background: "linear-gradient(to right, transparent, #C9A84C)",
            }}
          />
          <span style={{ fontSize: "16px", color: "#8B1A3C" }}>♥</span>
          <div
            style={{
              width: "clamp(30px,6vw,60px)",
              height: "1px",
              background: "linear-gradient(to left, transparent, #C9A84C)",
            }}
          />
        </motion.div>

        {/* Back to home */}
        <motion.button
          initial={{ opacity: 0, y: 12 }}
          animate={footerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, delay: 2.8 }}
          whileHover={{ scale: 1.04, background: "#6B0F2A" }}
          whileTap={{ scale: 0.97 }}
          onClick={() => handleNavigate("home")}
          style={{
            background: "transparent",
            border: "1.5px solid rgba(201,168,76,0.45)",
            color: "rgba(232,213,163,0.8)",
            fontFamily: "'Cinzel', serif",
            fontSize: "clamp(9px,1.4vw,11px)",
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            padding: "clamp(10px,2vw,13px) clamp(22px,4vw,36px)",
            borderRadius: "50px",
            cursor: "pointer",
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            transition: "background 0.3s, color 0.3s",
            marginTop: "clamp(4px,1vw,8px)",
          }}
        >
          ⌂ Back to Home
        </motion.button>

        {/* Tiny bottom credit */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={footerInView ? { opacity: 0.35 } : {}}
          transition={{ duration: 0.5, delay: 3.2 }}
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(9px,1.3vw,11px)",
            color: "rgba(232,213,163,0.5)",
            letterSpacing: "0.12em",
            textAlign: "center",
            marginTop: "clamp(4px,1vw,8px)",
          }}
        >
          Rashmika &amp; Arjun · 24th May 2025 · Chennai
        </motion.p>
      </footer>
    </motion.div>
  );
}
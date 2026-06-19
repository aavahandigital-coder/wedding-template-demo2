"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AppStage } from "@/app/page";
import Navbar from "@/components/Navbar";

interface HomePageProps {
  onNext: () => void;
  onNavigate?: (stage: AppStage) => void;
  currentStage?: AppStage;
}

// ── Countdown Timer with flip animation ──────────────────────────────────────
function FlipDigit({ value, label }: { value: number; label: string }) {
  const [displayed, setDisplayed] = useState(value);
  const [flipping, setFlipping] = useState(false);
  const prev = useRef(value);

  useEffect(() => {
    if (prev.current !== value) {
      setFlipping(true);
      const t = setTimeout(() => {
        setDisplayed(value);
        setFlipping(false);
        prev.current = value;
      }, 200);
      return () => clearTimeout(t);
    }
  }, [value]);

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "6px" }}>
      <div
        style={{
          position: "relative",
          width: "clamp(52px,10vw,80px)",
          height: "clamp(56px,11vw,86px)",
          perspective: "300px",
        }}
      >
        {/* Back card */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(to bottom, #f5e6d0 50%, #efe0c8 50%)",
            borderRadius: "8px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 4px 12px rgba(0,0,0,0.12)",
            border: "1px solid rgba(201,168,76,0.3)",
          }}
        >
          <span
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(26px,6vw,46px)",
              fontWeight: 600,
              color: "#8B1A3C",
              lineHeight: 1,
            }}
          >
            {String(displayed).padStart(2, "0")}
          </span>
        </div>
        {/* Flipping top half */}
        <motion.div
          animate={{ rotateX: flipping ? -90 : 0 }}
          transition={{ duration: 0.18, ease: "easeIn" }}
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "50%",
            background: "linear-gradient(to bottom, #fdf6ec, #f5e6d0)",
            borderRadius: "8px 8px 0 0",
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "center",
            overflow: "hidden",
            transformOrigin: "bottom center",
            transformStyle: "preserve-3d",
            backfaceVisibility: "hidden",
            zIndex: 2,
            borderBottom: "1px solid rgba(201,168,76,0.25)",
          }}
        >
          <span
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(26px,6vw,46px)",
              fontWeight: 600,
              color: "#8B1A3C",
              lineHeight: 1,
              paddingBottom: "2px",
            }}
          >
            {String(displayed).padStart(2, "0")}
          </span>
        </motion.div>
        {/* Center line */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: 0,
            right: 0,
            height: "1px",
            background: "rgba(201,168,76,0.35)",
            zIndex: 3,
            transform: "translateY(-0.5px)",
          }}
        />
      </div>
      <span
        style={{
          fontFamily: "'Cinzel', serif",
          fontSize: "clamp(8px,1.5vw,11px)",
          letterSpacing: "0.18em",
          color: "#5C3D2E",
          textTransform: "uppercase",
          fontWeight: 500,
        }}
      >
        {label}
      </span>
    </div>
  );
}

function CountdownTimer({ weddingDate }: { weddingDate: string }) {
  const getRemaining = () => {
    const now = new Date().getTime();
    const target = new Date(weddingDate).getTime();
    const diff = Math.max(0, target - now);
    return {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
      minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
      seconds: Math.floor((diff % (1000 * 60)) / 1000),
    };
  };

  const [time, setTime] = useState(getRemaining());

  useEffect(() => {
    const interval = setInterval(() => setTime(getRemaining()), 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      style={{
        background: "rgba(253,246,236,0.92)",
        backdropFilter: "blur(12px)",
        borderTop: "1px solid rgba(201,168,76,0.35)",
        borderBottom: "1px solid rgba(201,168,76,0.35)",
        padding: "clamp(16px,3vw,24px) clamp(20px,5vw,48px)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "16px",
      }}
    >
      <p
        style={{
          fontFamily: "'Cinzel', serif",
          fontSize: "clamp(9px,1.6vw,12px)",
          letterSpacing: "0.22em",
          color: "#8B1A3C",
          textTransform: "uppercase",
          fontWeight: 500,
        }}
      >
        Countdown to Our Big Day
      </p>
      <div style={{ display: "flex", gap: "clamp(16px,4vw,40px)", alignItems: "center" }}>
        <FlipDigit value={time.days} label="Days" />
        <span style={{ fontFamily: "'Playfair Display'", fontSize: "clamp(20px,4vw,36px)", color: "#8B1A3C", marginTop: "-20px", fontWeight: 300 }}>:</span>
        <FlipDigit value={time.hours} label="Hours" />
        <span style={{ fontFamily: "'Playfair Display'", fontSize: "clamp(20px,4vw,36px)", color: "#8B1A3C", marginTop: "-20px", fontWeight: 300 }}>:</span>
        <FlipDigit value={time.minutes} label="Minutes" />
        <span style={{ fontFamily: "'Playfair Display'", fontSize: "clamp(20px,4vw,36px)", color: "#8B1A3C", marginTop: "-20px", fontWeight: 300 }}>:</span>
        <FlipDigit value={time.seconds} label="Seconds" />
      </div>
    </div>
  );
}

// ── Info Card with slide-in animation ────────────────────────────────────────
function InfoCard({
  icon,
  title,
  line1,
  line2,
  delay,
  direction,
}: {
  icon: React.ReactNode;
  title: string;
  line1: string;
  line2?: string;
  delay: number;
  direction: "left" | "right" | "up";
}) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        x: direction === "left" ? -60 : direction === "right" ? 60 : 0,
        y: direction === "up" ? 40 : 0,
      }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      style={{
        flex: "1 1 160px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "10px",
        padding: "clamp(16px,3vw,24px) clamp(12px,2vw,20px)",
        borderRight: "1px solid rgba(201,168,76,0.22)",
      }}
    >
      <div style={{ color: "#8B1A3C", fontSize: "clamp(22px,4vw,32px)" }}>{icon}</div>
      <p
        style={{
          fontFamily: "'Cinzel', serif",
          fontSize: "clamp(9px,1.6vw,11px)",
          letterSpacing: "0.2em",
          color: "#8B1A3C",
          textTransform: "uppercase",
          fontWeight: 600,
          textAlign: "center",
        }}
      >
        {title}
      </p>
      <div
        style={{
          width: "30px",
          height: "1px",
          background: "linear-gradient(to right, transparent, #C9A84C, transparent)",
        }}
      />
      <p
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "clamp(11px,2vw,14px)",
          color: "#5C3D2E",
          textAlign: "center",
          lineHeight: 1.6,
          fontWeight: 500,
        }}
      >
        {line1}
        {line2 && (
          <>
            <br />
            {line2}
          </>
        )}
      </p>
    </motion.div>
  );
}

// ── SVG Icons ─────────────────────────────────────────────────────────────────
const CalendarIcon = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
    <rect x="2" y="6" width="28" height="24" rx="3" stroke="#8B1A3C" strokeWidth="1.8" fill="none"/>
    <path d="M2 12h28" stroke="#8B1A3C" strokeWidth="1.5"/>
    <path d="M10 2v8M22 2v8" stroke="#8B1A3C" strokeWidth="1.8" strokeLinecap="round"/>
    <circle cx="10" cy="19" r="1.5" fill="#8B1A3C"/>
    <circle cx="16" cy="19" r="1.5" fill="#8B1A3C"/>
    <circle cx="22" cy="19" r="1.5" fill="#8B1A3C"/>
    <circle cx="10" cy="25" r="1.5" fill="#8B1A3C"/>
    <circle cx="16" cy="25" r="1.5" fill="#8B1A3C"/>
  </svg>
);

const ClockIcon = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
    <circle cx="16" cy="16" r="13" stroke="#8B1A3C" strokeWidth="1.8" fill="none"/>
    <path d="M16 8v8l5 3" stroke="#8B1A3C" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
    <circle cx="16" cy="16" r="1.5" fill="#8B1A3C"/>
    <path d="M4 10a13 13 0 0 1 2-3M28 10a13 13 0 0 0-2-3" stroke="#8B1A3C" strokeWidth="1.2" strokeLinecap="round" opacity="0.4"/>
  </svg>
);

const TempleIcon = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
    <path d="M16 2l2 4h4l-3 3 1 4-4-2-4 2 1-4-3-3h4z" stroke="#8B1A3C" strokeWidth="1.5" fill="none"/>
    <rect x="6" y="18" width="20" height="12" rx="1" stroke="#8B1A3C" strokeWidth="1.5" fill="none"/>
    <rect x="13" y="22" width="6" height="8" rx="1" stroke="#8B1A3C" strokeWidth="1.3" fill="none"/>
    <path d="M6 18l4-5h12l4 5" stroke="#8B1A3C" strokeWidth="1.5" fill="none"/>
    <path d="M10 18v-2M22 18v-2" stroke="#8B1A3C" strokeWidth="1.2" strokeLinecap="round"/>
  </svg>
);

const SareeIcon = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
    <path d="M12 2c0 0 2 3 2 6s-2 5-2 8 3 5 3 5" stroke="#8B1A3C" strokeWidth="1.6" strokeLinecap="round" fill="none"/>
    <path d="M12 6c2-1 6-1 8 1s3 5 2 8-4 5-4 8" stroke="#8B1A3C" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
    <path d="M8 28c1-3 3-5 6-6s6 0 8 2" stroke="#8B1A3C" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
    <path d="M14 2c1 0 4 1 5 3" stroke="#8B1A3C" strokeWidth="1.3" strokeLinecap="round" fill="none"/>
    <ellipse cx="16" cy="7" rx="4" ry="3" stroke="#8B1A3C" strokeWidth="1.3" fill="none"/>
  </svg>
);

// ── Main HomePage ─────────────────────────────────────────────────────────────
export default function HomePage({ onNext, onNavigate, currentStage = "home" }: HomePageProps) {
  const handleNavigate = (stage: AppStage) => {
    if (onNavigate) onNavigate(stage);
    else if (stage === "story") onNext();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      style={{ minHeight: "100vh", background: "#FDF6EC", overflowX: "hidden" }}
    >
      {/* ── Navbar ── */}
      <Navbar active={currentStage} onNavigate={handleNavigate} />

      {/* ── HERO SECTION ── */}
      <section
        style={{
          position: "relative",
          width: "100%",
          height: "100svh",
          minHeight: "600px",
          maxHeight: "900px",
          overflow: "hidden",
        }}
      >
        {/* Hero Background — Ken Burns fade+zoom */}
        <motion.div
          initial={{ scale: 1.08, opacity: 0 }}
          animate={{ scale: 1.0, opacity: 1 }}
          transition={{ duration: 2.2, ease: "easeOut", delay: 0.2 }}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
          }}
        >
          <img
            src="/images/hero-bg.png"
            alt="Temple background"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "50% 60%",
              display: "block",
            }}
          />
          {/* Warm overlay */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(to right, rgba(253,246,236,0.72) 0%, rgba(253,246,236,0.18) 50%, rgba(253,246,236,0.05) 100%)",
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(to bottom, rgba(253,246,236,0.0) 0%, rgba(253,246,236,0.0) 70%, rgba(253,246,236,0.95) 100%)",
            }}
          />
        </motion.div>

        {/* Hero Content — left side text */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            paddingLeft: "clamp(24px,7vw,100px)",
            paddingTop: "80px",
          }}
        >
          <div style={{ maxWidth: "clamp(280px,45vw,480px)" }}>
            {/* Together with our families */}
            <motion.p
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.0, duration: 0.7 }}
              style={{
                fontFamily: "'Cinzel', serif",
                fontSize: "clamp(8px,1.4vw,11px)",
                letterSpacing: "0.25em",
                color: "#5C3D2E",
                textTransform: "uppercase",
                lineHeight: 1.8,
                marginBottom: "clamp(12px,2vw,20px)",
              }}
            >
              Together with our families
              <br />
              we invite you to
              <br />
              celebrate our wedding
            </motion.p>

            {/* Rashmika — drop + bounce */}
            <div style={{ overflow: "hidden", lineHeight: 1 }}>
              <motion.h1
                initial={{ y: -80, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  delay: 1.4,
                  duration: 0.8,
                  type: "spring",
                  stiffness: 120,
                  damping: 10,
                }}
                style={{
                  fontFamily: "'Great Vibes', cursive",
                  fontSize: "clamp(48px,9vw,100px)",
                  color: "#8B1A3C",
                  lineHeight: 1.05,
                  display: "block",
                }}
              >
                Rashmika
              </motion.h1>
            </div>

            {/* & — drop + bounce */}
            <div style={{ overflow: "hidden", lineHeight: 1, marginLeft: "8px" }}>
              <motion.span
                initial={{ y: -80, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  delay: 1.75,
                  duration: 0.8,
                  type: "spring",
                  stiffness: 120,
                  damping: 10,
                }}
                style={{
                  fontFamily: "'Great Vibes', cursive",
                  fontSize: "clamp(38px,7vw,80px)",
                  color: "#8B1A3C",
                  display: "block",
                  lineHeight: 1.1,
                }}
              >
                &amp;
              </motion.span>
            </div>

            {/* Arjun — drop + bounce */}
            <div style={{ overflow: "hidden", lineHeight: 1 }}>
              <motion.h1
                initial={{ y: -80, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  delay: 2.1,
                  duration: 0.8,
                  type: "spring",
                  stiffness: 120,
                  damping: 10,
                }}
                style={{
                  fontFamily: "'Great Vibes', cursive",
                  fontSize: "clamp(48px,9vw,100px)",
                  color: "#8B1A3C",
                  lineHeight: 1.05,
                  display: "block",
                }}
              >
                Arjun
              </motion.h1>
            </div>

            {/* Gold divider */}
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ delay: 2.5, duration: 0.6 }}
              style={{
                transformOrigin: "left center",
                display: "flex",
                alignItems: "center",
                gap: "8px",
                margin: "clamp(10px,2vw,16px) 0",
              }}
            >
              <div style={{ width: "clamp(40px,8vw,70px)", height: "1px", background: "linear-gradient(to right, transparent, #C9A84C)" }} />
              <span style={{ fontSize: "12px", color: "#C9A84C" }}>✦</span>
              <div style={{ width: "clamp(30px,5vw,50px)", height: "1px", background: "#C9A84C" }} />
            </motion.div>

            {/* Date & City */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.7, duration: 1.5 }}
            >
              <p
                style={{
                  fontFamily: "'Cinzel', serif",
                  fontSize: "clamp(10px,1.8vw,14px)",
                  letterSpacing: "0.2em",
                  color: "#5C3D2E",
                  textTransform: "uppercase",
                  lineHeight: 1.8,
                  fontWeight: 500,
                }}
              >
                24th May 2025
                <br />
                Chennai, Tamil Nadu
              </p>
            </motion.div>

            {/* You're Invited button */}
            <motion.button
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 3.0, duration: 0.6 }}
              whileHover={{ scale: 1.04, background: "#6B0F2A" }}
              whileTap={{ scale: 0.97 }}
              style={{
                marginTop: "clamp(16px,3vw,28px)",
                background: "#8B1A3C",
                border: "none",
                color: "white",
                fontFamily: "'Cinzel', serif",
                fontSize: "clamp(9px,1.5vw,12px)",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                padding: "clamp(11px,2vw,14px) clamp(22px,4vw,36px)",
                borderRadius: "50px",
                cursor: "pointer",
                display: "inline-flex",
                alignItems: "center",
                gap: "10px",
                boxShadow: "0 6px 24px rgba(139,26,60,0.35)",
                transition: "background 0.3s",
              }}
            >
              <span style={{ fontSize: "14px" }}>✉</span>
              You're Invited
            </motion.button>
          </div>
        </div>
      </section>

      {/* ── COUNTDOWN TIMER ── */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, delay: 0.2 }}
      >
        <CountdownTimer weddingDate="2025-05-24T06:30:00" />
      </motion.div>

      {/* ── WE ARE GETTING MARRIED SECTION ── */}
      <section
        style={{
          background: "#FDF6EC",
          padding: "clamp(40px,7vw,80px) clamp(16px,5vw,60px)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Lotus divider top */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "clamp(20px,4vw,36px)" }}
        >
          <div style={{ width: "clamp(30px,6vw,60px)", height: "1px", background: "linear-gradient(to right, transparent, #C9A84C)" }} />
          <span style={{ fontSize: "18px" }}>🪷</span>
          <div style={{ width: "clamp(30px,6vw,60px)", height: "1px", background: "linear-gradient(to left, transparent, #C9A84C)" }} />
        </motion.div>

        {/* Three-column layout: left circle | center text | right circle */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "clamp(20px,4vw,56px)",
            width: "100%",
            maxWidth: "900px",
            flexWrap: "wrap",
          }}
        >
          {/* Left circle — slides in from left */}
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            style={{
              width: "clamp(160px,22vw,230px)",
              height: "clamp(160px,22vw,230px)",
              borderRadius: "50%",
              overflow: "hidden",
              border: "3px solid #C9A84C",
              boxShadow: "0 8px 32px rgba(139,26,60,0.18)",
              flexShrink: 0,
              position: "relative",
            }}
          >
            <img
              src="/images/couple-circle-1.png"
              alt="Couple photo"
              style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top" }}
              onError={(e) => {
                (e.target as HTMLImageElement).style.background = "linear-gradient(135deg,#f5c6d0,#fde8ec)";
                (e.target as HTMLImageElement).style.display = "block";
              }}
            />
            {/* Floral ring overlay */}
            <div style={{
              position: "absolute", inset: 0, borderRadius: "50%",
              background: "radial-gradient(ellipse at center, transparent 65%, rgba(201,168,76,0.12) 100%)",
              pointerEvents: "none",
            }} />
          </motion.div>

          {/* Center text — fades in slowly after sides */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 1.0, delay: 0.55, ease: "easeOut" }}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
              flex: "1 1 220px",
              maxWidth: "320px",
            }}
          >
            <h2
              style={{
                fontFamily: "'Great Vibes', cursive",
                fontSize: "clamp(26px,5vw,46px)",
                color: "#8B1A3C",
                lineHeight: 1.2,
                marginBottom: "12px",
              }}
            >
              We are Getting Married
            </h2>
            <p
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontStyle: "italic",
                fontSize: "clamp(13px,2.2vw,16px)",
                color: "#5C3D2E",
                lineHeight: 1.7,
                marginBottom: "20px",
              }}
            >
              Every love story is beautiful,
              <br />
              but ours is my favorite.
            </p>
            {/* Small lotus divider */}
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "20px" }}>
              <div style={{ width: "30px", height: "1px", background: "linear-gradient(to right, transparent, #C9A84C)" }} />
              <span style={{ fontSize: "14px" }}>🌸</span>
              <div style={{ width: "30px", height: "1px", background: "linear-gradient(to left, transparent, #C9A84C)" }} />
            </div>
            {/* Our Story button */}
            <motion.button
              whileHover={{ scale: 1.04, background: "#6B0F2A" }}
              whileTap={{ scale: 0.97 }}
              onClick={() => handleNavigate("story")}
              style={{
                background: "#8B1A3C",
                border: "none",
                color: "white",
                fontFamily: "'Cinzel', serif",
                fontSize: "clamp(9px,1.5vw,12px)",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                padding: "clamp(11px,2vw,14px) clamp(24px,4vw,38px)",
                borderRadius: "50px",
                cursor: "pointer",
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                boxShadow: "0 6px 24px rgba(139,26,60,0.3)",
                transition: "background 0.3s",
              }}
            >
              <span style={{ fontSize: "13px" }}>♥</span>
              Our Story
            </motion.button>
          </motion.div>

          {/* Right circle — slides in from right */}
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            style={{
              width: "clamp(160px,22vw,230px)",
              height: "clamp(160px,22vw,230px)",
              borderRadius: "50%",
              overflow: "hidden",
              border: "3px solid #C9A84C",
              boxShadow: "0 8px 32px rgba(139,26,60,0.18)",
              flexShrink: 0,
              position: "relative",
            }}
          >
            <img
              src="/images/couple-circle-2.png"
              alt="Couple photo"
              style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top" }}
              onError={(e) => {
                (e.target as HTMLImageElement).style.background = "linear-gradient(135deg,#f5c6d0,#fde8ec)";
                (e.target as HTMLImageElement).style.display = "block";
              }}
            />
            <div style={{
              position: "absolute", inset: 0, borderRadius: "50%",
              background: "radial-gradient(ellipse at center, transparent 65%, rgba(201,168,76,0.12) 100%)",
              pointerEvents: "none",
            }} />
          </motion.div>
        </div>
      </section>

      {/* ── INFO CARDS SECTION ── */}
      <section
        style={{
          background: "#FDF6EC",
          padding: "0 clamp(16px,4vw,40px) clamp(40px,6vw,64px)",
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{
            maxWidth: "900px",
            margin: "0 auto",
            border: "1px solid rgba(201,168,76,0.35)",
            borderRadius: "4px",
            background: "rgba(253,246,236,0.9)",
            display: "flex",
            flexWrap: "wrap",
            overflow: "hidden",
            boxShadow: "0 4px 24px rgba(139,26,60,0.06)",
          }}
        >
          <InfoCard
            icon={<CalendarIcon />}
            title="Date"
            line1="24th May 2025"
            line2="Saturday"
            delay={0.0}
            direction="left"
          />
          <InfoCard
            icon={<ClockIcon />}
            title="Muhurtham"
            line1="6:30 AM - 7:30 AM"
            delay={0.18}
            direction="left"
          />
          <InfoCard
            icon={<TempleIcon />}
            title="Venue"
            line1="Sri Venkateswara Kalyana"
            line2="Mandapam, Chennai"
            delay={0.36}
            direction="right"
          />
          <InfoCard
            icon={<SareeIcon />}
            title="Dress Code"
            line1="Traditional"
            line2="Ethnic Wear"
            delay={0.54}
            direction="right"
          />
        </motion.div>
      </section>

      {/* ── NEXT PAGE NAVIGATION ── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
        style={{
          display: "flex",
          justifyContent: "center",
          paddingBottom: "clamp(40px,6vw,64px)",
          paddingTop: "clamp(8px,2vw,16px)",
        }}
      >
        <motion.button
          whileHover={{ scale: 1.04, background: "#6B0F2A" }}
          whileTap={{ scale: 0.97 }}
          onClick={() => handleNavigate("story")}
          style={{
            background: "#8B1A3C",
            border: "none",
            color: "white",
            fontFamily: "'Cinzel', serif",
            fontSize: "clamp(9px,1.5vw,12px)",
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            padding: "clamp(13px,2.5vw,16px) clamp(28px,5vw,52px)",
            borderRadius: "50px",
            cursor: "pointer",
            display: "inline-flex",
            alignItems: "center",
            gap: "10px",
            boxShadow: "0 6px 28px rgba(139,26,60,0.32)",
            transition: "background 0.3s",
          }}
        >
          Next — Our Story
          <span style={{ fontSize: "16px" }}>→</span>
        </motion.button>
      </motion.div>

      {/* ── RESPONSIVE STYLES ── */}
      <style>{`
        @media (max-width: 768px) {
          /* Stack circles vertically on mobile */
        }
        @media (max-width: 520px) {
          /* Info cards wrap to 2x2 on small screens */
        }
      `}</style>
    </motion.div>
  );
}
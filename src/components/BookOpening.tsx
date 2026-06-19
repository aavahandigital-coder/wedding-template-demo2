"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface BookOpeningProps {
  onEnter: () => void;
}

// Falling petal component
function Petal({ delay, left, duration }: { delay: number; left: number; duration: number }) {
  return (
    <motion.div
      initial={{ y: -40, x: 0, rotate: 0, opacity: 1 }}
      animate={{
        y: "105vh",
        x: [0, 20, -15, 25, -10, 0],
        rotate: [0, 45, 90, 180, 270, 360],
        opacity: [1, 1, 1, 0.6, 0.3, 0],
      }}
      transition={{
        duration,
        delay,
        ease: "linear",
        repeat: Infinity,
        repeatDelay: Math.random() * 4 + 2,
      }}
      style={{
        position: "fixed",
        left: `${left}%`,
        top: 0,
        zIndex: 9998,
        pointerEvents: "none",
        fontSize: "clamp(10px, 2vw, 16px)",
      }}
    >
      🌸
    </motion.div>
  );
}

const PETALS = [
  { delay: 0, left: 8, duration: 5.5 },
  { delay: 1.2, left: 18, duration: 6.2 },
  { delay: 0.5, left: 32, duration: 5.8 },
  { delay: 2.1, left: 48, duration: 6.5 },
  { delay: 0.8, left: 62, duration: 5.2 },
  { delay: 1.7, left: 75, duration: 6.8 },
  { delay: 3.0, left: 88, duration: 5.6 },
  { delay: 0.3, left: 95, duration: 6.1 },
];

// Left page lines
const LEFT_LINES = [
  { text: "वक्रतुंड महाकाय सूर्यकोटि समप्रभ ।", italic: false, size: "clamp(9px,2vw,13px)", color: "#5C3D2E", spacing: "0.05em" },
  { text: "निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥", italic: false, size: "clamp(9px,2vw,13px)", color: "#5C3D2E", spacing: "0.05em" },
];

// Right page lines
const RIGHT_LINES = [
  { text: "|| श्री गणेशाय नमः ||", italic: false, size: "clamp(9px,1.8vw,12px)", color: "#8B1A3C", spacing: "0.12em", weight: 500 },
  { text: "Together with their families", italic: true, size: "clamp(10px,2vw,14px)", color: "#5C3D2E", spacing: "0.04em", weight: 400 },
  { text: "we invite you to celebrate", italic: true, size: "clamp(10px,2vw,14px)", color: "#5C3D2E", spacing: "0.04em", weight: 400 },
  { text: "the wedding of", italic: true, size: "clamp(10px,2vw,14px)", color: "#5C3D2E", spacing: "0.04em", weight: 400 },
  { text: "Rashmika", script: true, size: "clamp(28px,5vw,46px)", color: "#8B1A3C", spacing: "0.02em", weight: 400 },
  { text: "&", script: true, size: "clamp(22px,4vw,36px)", color: "#8B1A3C", spacing: "0.02em", weight: 400 },
  { text: "Arjun", script: true, size: "clamp(28px,5vw,46px)", color: "#8B1A3C", spacing: "0.02em", weight: 400 },
  { text: "Your presence will make our", italic: false, size: "clamp(9px,1.8vw,12px)", color: "#5C3D2E", spacing: "0.03em", weight: 400 },
  { text: "celebration complete", italic: false, size: "clamp(9px,1.8vw,12px)", color: "#5C3D2E", spacing: "0.03em", weight: 400 },
];

export default function BookOpening({ onEnter }: BookOpeningProps) {
  const [phase, setPhase] = useState<
    | "appear"
    | "zoom"
    | "opening"
    | "open"
    | "lines"
    | "button"
    | "exiting"
  >("appear");
  const [visibleLines, setVisibleLines] = useState<number>(0);
  const [exiting, setExiting] = useState(false);

  // Phase sequencing
  useEffect(() => {
    // appear → zoom
    const t1 = setTimeout(() => setPhase("zoom"), 800);
    // zoom → opening
    const t2 = setTimeout(() => setPhase("opening"), 2000);
    // opening → open
    const t3 = setTimeout(() => setPhase("open"), 3400);
    // open → start lines
    const t4 = setTimeout(() => setPhase("lines"), 3800);
    return () => [t1, t2, t3, t4].forEach(clearTimeout);
  }, []);

  // Line-by-line reveal after "lines" phase
  useEffect(() => {
    if (phase !== "lines") return;
    const totalLines = LEFT_LINES.length + RIGHT_LINES.length;
    let current = 0;
    const interval = setInterval(() => {
      current++;
      setVisibleLines(current);
      if (current >= totalLines) {
        clearInterval(interval);
        setTimeout(() => setPhase("button"), 400);
      }
    }, 300);
    return () => clearInterval(interval);
  }, [phase]);

  const handleEnter = () => {
    setExiting(true);
    setTimeout(() => onEnter(), 900);
  };

  const isOpen = phase === "open" || phase === "lines" || phase === "button";
  const showButton = phase === "button";

  // Book scale per phase
  const bookScale =
    phase === "appear" ? 0.35 :
    phase === "zoom" ? 0.72 :
    phase === "opening" || isOpen ? 1 : 1;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: exiting ? 0 : 1 }}
      transition={{ duration: 0.9, ease: "easeInOut" }}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9000,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        background: "#1A0A0E",
      }}
    >
      {/* Background image — temple corridor */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: "url('public/images/hero-bg.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          filter: "brightness(0.35) saturate(0.8)",
        }}
      />

      {/* Warm golden vignette overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at center, rgba(201,168,76,0.08) 0%, rgba(26,10,14,0.65) 70%)",
          pointerEvents: "none",
        }}
      />

      {/* Petals */}
      {PETALS.map((p, i) => (
        <Petal key={i} {...p} />
      ))}

      {/* Gold top/bottom borders */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "3px", background: "linear-gradient(to right, transparent, #C9A84C, #E8D5A3, #C9A84C, transparent)" }} />
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "3px", background: "linear-gradient(to right, transparent, #C9A84C, #E8D5A3, #C9A84C, transparent)" }} />

      {/* ── BOOK WRAPPER ── */}
      <motion.div
        animate={{ scale: bookScale, opacity: 1 }}
        initial={{ scale: 0.2, opacity: 0 }}
        transition={{
          scale: { duration: phase === "appear" ? 0.7 : 1.0, ease: [0.34, 1.56, 0.64, 1] },
          opacity: { duration: 0.6 },
        }}
        style={{
          position: "relative",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transformStyle: "preserve-3d",
          perspective: "1200px",
          zIndex: 10,
          width: "min(90vw, 740px)",
          height: "auto",
        }}
      >
       {/* ────── CLOSED BOOK (shown when not open) ────── */}
<AnimatePresence>
  {!isOpen && phase !== "opening" && (
    <motion.div
      key="closed-book"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3 }}
      style={{
        width: "min(72vw, 380px)",
        aspectRatio: "3/4",
        borderRadius: "8px 16px 16px 8px",
        background: "#9B1B4B",
        boxShadow:
          "0 30px 80px rgba(0,0,0,0.7), inset 0 0 60px rgba(0,0,0,0.25), inset 0 2px 4px rgba(255,200,180,0.08)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "visible",
      }}
    >
      {/* ── Velvet texture overlay ── */}
      <div style={{
        position: "absolute",
        inset: 0,
        borderRadius: "8px 16px 16px 8px",
        background:
          "repeating-linear-gradient(45deg, rgba(255,255,255,0.012) 0px, rgba(255,255,255,0.012) 1px, transparent 1px, transparent 6px), repeating-linear-gradient(-45deg, rgba(0,0,0,0.03) 0px, rgba(0,0,0,0.03) 1px, transparent 1px, transparent 6px)",
        pointerEvents: "none",
      }} />

      {/* ── Outer gold border ── */}
      <div style={{
        position: "absolute",
        inset: "6px",
        border: "1.5px solid rgba(212,175,90,0.7)",
        borderRadius: "5px 12px 12px 5px",
        pointerEvents: "none",
      }} />

      {/* ── Ornate SVG corner pieces ── */}
      {/* Top-left */}
      <svg style={{ position:"absolute", top:4, left:4, width:64, height:64 }} viewBox="0 0 64 64" fill="none">
        <path d="M4 32 L4 8 Q4 4 8 4 L32 4" stroke="#D4AF5A" strokeWidth="1.5" fill="none"/>
        <path d="M4 18 Q12 14 18 4" stroke="#D4AF5A" strokeWidth="1" fill="none"/>
        <path d="M18 4 Q14 12 4 18" stroke="#C9A84C" strokeWidth="0.8" fill="none" opacity="0.6"/>
        <circle cx="8" cy="8" r="3" fill="#D4AF5A"/>
        <path d="M12 4 L8 8 L4 12" stroke="#D4AF5A" strokeWidth="1.2" fill="none"/>
        <path d="M20 4 Q18 10 12 12 Q6 14 4 20" stroke="#C9A84C" strokeWidth="0.7" fill="none" opacity="0.5"/>
        <circle cx="14" cy="4" r="1.5" fill="#C9A84C"/>
        <circle cx="4" cy="14" r="1.5" fill="#C9A84C"/>
        <path d="M8 16 Q10 10 16 8" stroke="#D4AF5A" strokeWidth="0.9" fill="none"/>
        <circle cx="10" cy="10" r="2" fill="none" stroke="#D4AF5A" strokeWidth="1"/>
        <path d="M6 6 Q10 8 8 12 Q6 16 10 18" stroke="#C9A84C" strokeWidth="0.7" fill="none" opacity="0.6"/>
      </svg>

      {/* Top-right */}
      <svg style={{ position:"absolute", top:4, right:4, width:64, height:64, transform:"scaleX(-1)" }} viewBox="0 0 64 64" fill="none">
        <path d="M4 32 L4 8 Q4 4 8 4 L32 4" stroke="#D4AF5A" strokeWidth="1.5" fill="none"/>
        <path d="M4 18 Q12 14 18 4" stroke="#D4AF5A" strokeWidth="1" fill="none"/>
        <circle cx="8" cy="8" r="3" fill="#D4AF5A"/>
        <path d="M12 4 L8 8 L4 12" stroke="#D4AF5A" strokeWidth="1.2" fill="none"/>
        <circle cx="14" cy="4" r="1.5" fill="#C9A84C"/>
        <circle cx="4" cy="14" r="1.5" fill="#C9A84C"/>
        <path d="M8 16 Q10 10 16 8" stroke="#D4AF5A" strokeWidth="0.9" fill="none"/>
        <circle cx="10" cy="10" r="2" fill="none" stroke="#D4AF5A" strokeWidth="1"/>
      </svg>

      {/* Bottom-left */}
      <svg style={{ position:"absolute", bottom:4, left:4, width:64, height:64, transform:"scaleY(-1)" }} viewBox="0 0 64 64" fill="none">
        <path d="M4 32 L4 8 Q4 4 8 4 L32 4" stroke="#D4AF5A" strokeWidth="1.5" fill="none"/>
        <path d="M4 18 Q12 14 18 4" stroke="#D4AF5A" strokeWidth="1" fill="none"/>
        <circle cx="8" cy="8" r="3" fill="#D4AF5A"/>
        <path d="M12 4 L8 8 L4 12" stroke="#D4AF5A" strokeWidth="1.2" fill="none"/>
        <circle cx="14" cy="4" r="1.5" fill="#C9A84C"/>
        <circle cx="4" cy="14" r="1.5" fill="#C9A84C"/>
        <path d="M8 16 Q10 10 16 8" stroke="#D4AF5A" strokeWidth="0.9" fill="none"/>
        <circle cx="10" cy="10" r="2" fill="none" stroke="#D4AF5A" strokeWidth="1"/>
      </svg>

      {/* Bottom-right */}
      <svg style={{ position:"absolute", bottom:4, right:4, width:64, height:64, transform:"scale(-1,-1)" }} viewBox="0 0 64 64" fill="none">
        <path d="M4 32 L4 8 Q4 4 8 4 L32 4" stroke="#D4AF5A" strokeWidth="1.5" fill="none"/>
        <path d="M4 18 Q12 14 18 4" stroke="#D4AF5A" strokeWidth="1" fill="none"/>
        <circle cx="8" cy="8" r="3" fill="#D4AF5A"/>
        <path d="M12 4 L8 8 L4 12" stroke="#D4AF5A" strokeWidth="1.2" fill="none"/>
        <circle cx="14" cy="4" r="1.5" fill="#C9A84C"/>
        <circle cx="4" cy="14" r="1.5" fill="#C9A84C"/>
        <path d="M8 16 Q10 10 16 8" stroke="#D4AF5A" strokeWidth="0.9" fill="none"/>
        <circle cx="10" cy="10" r="2" fill="none" stroke="#D4AF5A" strokeWidth="1"/>
      </svg>

      {/* ── Central floral wreath + medallion ── */}
      <div style={{
        position: "relative",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "clamp(200px, 54vw, 280px)",
        height: "clamp(200px, 54vw, 280px)",
      }}>
        {/* Floral wreath SVG */}
        <svg
          viewBox="0 0 280 280"
          style={{ position:"absolute", inset:0, width:"100%", height:"100%" }}
          fill="none"
        >
          {/* Outer decorative ring */}
          <circle cx="140" cy="140" r="130" stroke="#D4AF5A" strokeWidth="0.8" opacity="0.5"/>
          <circle cx="140" cy="140" r="125" stroke="#C9A84C" strokeWidth="0.5" opacity="0.3"/>

          {/* Cardinal lotus flowers at N/S/E/W */}
          {/* Top lotus */}
          <g transform="translate(140,20)">
            <ellipse cx="0" cy="0" rx="7" ry="12" fill="#E8A0B0" opacity="0.9"/>
            <ellipse cx="-8" cy="4" rx="5" ry="10" fill="#D4607A" opacity="0.8" transform="rotate(-25)"/>
            <ellipse cx="8" cy="4" rx="5" ry="10" fill="#D4607A" opacity="0.8" transform="rotate(25)"/>
            <ellipse cx="-14" cy="8" rx="4" ry="8" fill="#C9A84C" opacity="0.6" transform="rotate(-45)"/>
            <ellipse cx="14" cy="8" rx="4" ry="8" fill="#C9A84C" opacity="0.6" transform="rotate(45)"/>
            <circle cx="0" cy="-2" r="3" fill="#C9A84C"/>
          </g>
          {/* Bottom lotus */}
          <g transform="translate(140,260) rotate(180)">
            <ellipse cx="0" cy="0" rx="7" ry="12" fill="#E8A0B0" opacity="0.9"/>
            <ellipse cx="-8" cy="4" rx="5" ry="10" fill="#D4607A" opacity="0.8" transform="rotate(-25)"/>
            <ellipse cx="8" cy="4" rx="5" ry="10" fill="#D4607A" opacity="0.8" transform="rotate(25)"/>
            <ellipse cx="-14" cy="8" rx="4" ry="8" fill="#C9A84C" opacity="0.6" transform="rotate(-45)"/>
            <ellipse cx="14" cy="8" rx="4" ry="8" fill="#C9A84C" opacity="0.6" transform="rotate(45)"/>
            <circle cx="0" cy="-2" r="3" fill="#C9A84C"/>
          </g>
          {/* Left lotus */}
          <g transform="translate(20,140) rotate(-90)">
            <ellipse cx="0" cy="0" rx="7" ry="12" fill="#E8A0B0" opacity="0.9"/>
            <ellipse cx="-8" cy="4" rx="5" ry="10" fill="#D4607A" opacity="0.8" transform="rotate(-25)"/>
            <ellipse cx="8" cy="4" rx="5" ry="10" fill="#D4607A" opacity="0.8" transform="rotate(25)"/>
            <circle cx="0" cy="-2" r="3" fill="#C9A84C"/>
          </g>
          {/* Right lotus */}
          <g transform="translate(260,140) rotate(90)">
            <ellipse cx="0" cy="0" rx="7" ry="12" fill="#E8A0B0" opacity="0.9"/>
            <ellipse cx="-8" cy="4" rx="5" ry="10" fill="#D4607A" opacity="0.8" transform="rotate(-25)"/>
            <ellipse cx="8" cy="4" rx="5" ry="10" fill="#D4607A" opacity="0.8" transform="rotate(25)"/>
            <circle cx="0" cy="-2" r="3" fill="#C9A84C"/>
          </g>

          {/* Diagonal small flowers at 45° */}
          {[45, 135, 225, 315].map((angle, i) => {
            const rad = (angle * Math.PI) / 180;
            const x = 140 + 118 * Math.cos(rad);
            const y = 140 + 118 * Math.sin(rad);
            return (
              <g key={i} transform={`translate(${x},${y})`}>
                {[0,72,144,216,288].map((a, j) => (
                  <ellipse
                    key={j}
                    cx={Math.cos((a * Math.PI) / 180) * 6}
                    cy={Math.sin((a * Math.PI) / 180) * 6}
                    rx="4" ry="6"
                    transform={`rotate(${a})`}
                    fill="#E8A0B0"
                    opacity="0.85"
                  />
                ))}
                <circle cx="0" cy="0" r="3" fill="#D4AF5A"/>
              </g>
            );
          })}

          {/* Filigree arcs connecting flowers */}
          <path d="M140 35 Q200 60 245 115" stroke="#D4AF5A" strokeWidth="0.8" fill="none" opacity="0.5"/>
          <path d="M245 165 Q220 220 165 250" stroke="#D4AF5A" strokeWidth="0.8" fill="none" opacity="0.5"/>
          <path d="M115 250 Q60 220 35 165" stroke="#D4AF5A" strokeWidth="0.8" fill="none" opacity="0.5"/>
          <path d="M35 115 Q60 60 115 35" stroke="#D4AF5A" strokeWidth="0.8" fill="none" opacity="0.5"/>

          {/* Inner decorative ring */}
          <ellipse cx="140" cy="140" rx="88" ry="100" stroke="#D4AF5A" strokeWidth="1.2" fill="none" opacity="0.7"/>
          <ellipse cx="140" cy="140" rx="84" ry="96" stroke="#C9A84C" strokeWidth="0.6" fill="none" opacity="0.4"/>

          {/* Small lotus top of inner oval */}
          <g transform="translate(140,47)">
            <ellipse cx="0" cy="0" rx="5" ry="8" fill="#E8A0B0" opacity="0.8"/>
            <ellipse cx="-6" cy="3" rx="3.5" ry="7" fill="#D4607A" opacity="0.7" transform="rotate(-30)"/>
            <ellipse cx="6" cy="3" rx="3.5" ry="7" fill="#D4607A" opacity="0.7" transform="rotate(30)"/>
            <circle cx="0" cy="-1" r="2.5" fill="#C9A84C"/>
          </g>
          {/* Small lotus bottom of inner oval */}
          <g transform="translate(140,234) rotate(180)">
            <ellipse cx="0" cy="0" rx="5" ry="8" fill="#E8A0B0" opacity="0.8"/>
            <ellipse cx="-6" cy="3" rx="3.5" ry="7" fill="#D4607A" opacity="0.7" transform="rotate(-30)"/>
            <ellipse cx="6" cy="3" rx="3.5" ry="7" fill="#D4607A" opacity="0.7" transform="rotate(30)"/>
            <circle cx="0" cy="-1" r="2.5" fill="#C9A84C"/>
          </g>

          {/* Cream oval fill */}
          <ellipse cx="140" cy="140" rx="80" ry="92" fill="#FDF0DC" opacity="0.97"/>

          {/* Inner oval gold border */}
          <ellipse cx="140" cy="140" rx="80" ry="92" stroke="#C9A84C" strokeWidth="1.5" fill="none"/>
          <ellipse cx="140" cy="140" rx="75" ry="87" stroke="rgba(201,168,76,0.4)" strokeWidth="0.7" fill="none"/>
        </svg>

        {/* ── Medallion text content ── */}
        <div style={{
          position: "relative",
          zIndex: 2,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "6px",
          padding: "0 16px",
          textAlign: "center",
        }}>
          {/* Top lotus icon */}
          <div style={{ fontSize: "clamp(14px,3vw,22px)", lineHeight: 1 }}>🪷</div>

          {/* Thin gold rule */}
          <div style={{ width: "48px", height: "1px", background: "linear-gradient(to right, transparent, #C9A84C, transparent)" }} />

          {/* Wedding Invitation */}
          <p style={{
            fontFamily: "'Great Vibes', cursive",
            fontSize: "clamp(22px,5vw,38px)",
            color: "#8B1A3C",
            lineHeight: 1.25,
            margin: 0,
          }}>
            Wedding<br />Invitation
          </p>

          {/* Thin gold rule */}
          <div style={{ width: "48px", height: "1px", background: "linear-gradient(to right, transparent, #C9A84C, transparent)" }} />

          {/* Bottom lotus */}
          <div style={{ fontSize: "clamp(10px,2vw,14px)", opacity: 0.7 }}>🌸</div>
        </div>
      </div>

      {/* ── Tassel (right side, hanging off edge) ── */}
      <div style={{
        position: "absolute",
        right: "-14px",
        top: "28%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        zIndex: 10,
      }}>
        {/* Lock clasp */}
        <div style={{
          width: "22px",
          height: "18px",
          background: "linear-gradient(135deg, #E8D5A3, #C9A84C, #A8882A)",
          borderRadius: "4px",
          border: "1.5px solid #E8D5A3",
          boxShadow: "0 2px 6px rgba(0,0,0,0.4)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: "2px",
        }}>
          <div style={{
            width: "8px",
            height: "6px",
            borderRadius: "50%",
            border: "1.5px solid #8B6010",
            borderBottom: "none",
            marginTop: "-3px",
          }}/>
        </div>

        {/* Chain links */}
        {[0,1,2,3,4].map(i => (
          <div key={i} style={{
            width: "10px",
            height: "8px",
            borderRadius: "50%",
            border: "1.5px solid #C9A84C",
            margin: "1px 0",
            background: i % 2 === 0 ? "rgba(201,168,76,0.3)" : "transparent",
          }}/>
        ))}

        {/* Bead */}
        <div style={{
          width: "16px",
          height: "16px",
          borderRadius: "50%",
          background: "radial-gradient(circle at 35% 35%, #E8A040, #B85020)",
          border: "1px solid #C9A84C",
          margin: "2px 0",
          boxShadow: "0 2px 4px rgba(0,0,0,0.3)",
        }}/>

        {/* Tassel body */}
        <div style={{
          width: "18px",
          height: "40px",
          background: "linear-gradient(to bottom, #8B1A3C, #C4446A 40%, #8B1A3C)",
          borderRadius: "2px 2px 6px 6px",
          border: "1px solid #D4AF5A",
          position: "relative",
          overflow: "hidden",
        }}>
          {/* Tassel strands */}
          {[2,5,8,11,14].map(x => (
            <div key={x} style={{
              position: "absolute",
              top: "60%",
              left: `${x}px`,
              width: "1px",
              height: "40%",
              background: "#D4607A",
              opacity: 0.7,
            }}/>
          ))}
        </div>

        {/* Tassel fringe */}
        <div style={{
          display: "flex",
          gap: "2px",
          marginTop: "-2px",
        }}>
          {[0,1,2,3].map(i => (
            <div key={i} style={{
              width: "2px",
              height: `${12 + i * 3}px`,
              background: "linear-gradient(to bottom, #C4446A, #8B1A3C)",
              borderRadius: "0 0 2px 2px",
              opacity: 0.9,
            }}/>
          ))}
        </div>
      </div>
    </motion.div>
  )}
</AnimatePresence>

        {/* ────── 3D BOOK OPENING ANIMATION ────── */}
        <AnimatePresence>
          {(phase === "opening" || isOpen) && (
            <motion.div
              key="open-book"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              style={{
                display: "flex",
                alignItems: "stretch",
                justifyContent: "center",
                perspective: "1200px",
                transformStyle: "preserve-3d",
                width: "min(94vw, 760px)",
              }}
            >
              {/* LEFT PAGE — flips open */}
              <motion.div
                initial={{ rotateY: -180, originX: "right" }}
                animate={{ rotateY: isOpen ? 0 : -180 }}
                transition={{ duration: 1.1, ease: [0.25, 0.46, 0.45, 0.94] }}
                style={{
                  flex: 1,
                  minHeight: "clamp(340px, 65vw, 520px)",
                  background: "linear-gradient(135deg, #FDF6EC 0%, #F9F0E0 60%, #F5E6D0 100%)",
                  borderRadius: "8px 0 0 8px",
                  border: "2px solid #C9A84C",
                  borderRight: "1px solid #E8D5A3",
                  boxShadow: "-8px 12px 40px rgba(0,0,0,0.35)",
                  transformOrigin: "right center",
                  transformStyle: "preserve-3d",
                  backfaceVisibility: "hidden",
                  position: "relative",
                  padding: "clamp(16px,3vw,28px) clamp(14px,2.5vw,24px)",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "space-between",
                  overflow: "hidden",
                }}
              >
                {/* Left page inner gold border */}
                <div style={{
                  position: "absolute",
                  inset: "8px",
                  border: "1px solid rgba(201,168,76,0.4)",
                  borderRadius: "6px 0 0 6px",
                  pointerEvents: "none",
                }} />

                {/* Floral corner top-right */}
                <div style={{
                  position: "absolute",
                  top: "8px",
                  right: "8px",
                  fontSize: "clamp(18px,3.5vw,28px)",
                  opacity: 0.5,
                  pointerEvents: "none",
                }}>🌸</div>

                {/* Ganesha illustration placeholder */}
                <div style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  flex: 1,
                  width: "100%",
                  paddingTop: "16px",
                }}>
                  {/* Ganesha circle */}
                  <div style={{
                    width: "clamp(90px,18vw,150px)",
                    height: "clamp(90px,18vw,150px)",
                    borderRadius: "50%",
                    border: "2px solid rgba(201,168,76,0.5)",
                    background: "rgba(253,246,236,0.8)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: "12px",
                    boxShadow: "0 4px 16px rgba(201,168,76,0.2)",
                  }}>
                    <img
                      src="/images/ganesha.png"
                      alt="Ganesha"
                      onError={(e) => {
                        (e.target as HTMLImageElement).style.display = "none";
                        const parent = (e.target as HTMLImageElement).parentElement;
                        if (parent) {
                          parent.innerHTML = `<span style="font-size:clamp(40px,8vw,70px)">🐘</span>`;
                        }
                      }}
                      style={{
                        width: "150%",
                        height: "150%",
                        objectFit: "contain",
                      }}
                    />
                  </div>

                  {/* Sanskrit shloka — line by line */}
                  <div style={{
                    textAlign: "center",
                    padding: "0 8px",
                    marginTop: "8px",
                  }}>
                    {LEFT_LINES.map((line, i) => (
                      <motion.p
                        key={i}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{
                          opacity: (phase === "lines" || phase === "button") && visibleLines > i ? 1 : 0,
                          y: (phase === "lines" || phase === "button") && visibleLines > i ? 0 : 6,
                        }}
                        transition={{ duration: 0.4, ease: "easeOut" }}
                        style={{
                          fontFamily: "'Cormorant Garamond', serif",
                          fontSize: line.size,
                          color: line.color,
                          letterSpacing: line.spacing,
                          marginBottom: "4px",
                          lineHeight: 1.6,
                        }}
                      >
                        {line.text}
                      </motion.p>
                    ))}
                  </div>
                </div>

                {/* Decorative bottom */}
                <div style={{
                  fontSize: "clamp(10px,2vw,14px)",
                  color: "#C9A84C",
                  letterSpacing: "0.15em",
                  marginTop: "8px",
                }}>
                  ❧ ✦ ❧
                </div>
              </motion.div>

              {/* Spine */}
              <div style={{
                width: "clamp(10px,2vw,20px)",
                background: "linear-gradient(to right, #8B1A3C, #6B0F2A)",
                borderTop: "2px solid #C9A84C",
                borderBottom: "2px solid #C9A84C",
                boxShadow: "0 0 12px rgba(0,0,0,0.4)",
                flexShrink: 0,
              }} />

              {/* RIGHT PAGE — flips open from right */}
              <motion.div
                initial={{ rotateY: 180 }}
                animate={{ rotateY: isOpen ? 0 : 180 }}
                transition={{ duration: 1.1, ease: [0.25, 0.46, 0.45, 0.94] }}
                style={{
                  flex: 1,
                  minHeight: "clamp(340px, 65vw, 520px)",
                  background: "linear-gradient(225deg, #FDF6EC 0%, #F9F0E0 60%, #F5E6D0 100%)",
                  borderRadius: "0 8px 8px 0",
                  border: "2px solid #C9A84C",
                  borderLeft: "1px solid #E8D5A3",
                  boxShadow: "8px 12px 40px rgba(0,0,0,0.35)",
                  transformOrigin: "left center",
                  transformStyle: "preserve-3d",
                  backfaceVisibility: "hidden",
                  position: "relative",
                  padding: "clamp(16px,3vw,28px) clamp(14px,2.5vw,24px)",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "space-between",
                  overflow: "hidden",
                }}
              >
                {/* Right page inner gold border */}
                <div style={{
                  position: "absolute",
                  inset: "8px",
                  border: "1px solid rgba(201,168,76,0.4)",
                  borderRadius: "0 6px 6px 0",
                  pointerEvents: "none",
                }} />

                {/* Floral corner top-right */}
                <div style={{
                  position: "absolute",
                  top: "6px",
                  right: "6px",
                  fontSize: "clamp(20px,4vw,32px)",
                  opacity: 0.55,
                  pointerEvents: "none",
                }}>🌸</div>

                {/* Right page content — line by line */}
                <div style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  flex: 1,
                  width: "100%",
                  gap: "clamp(2px,0.8vw,6px)",
                  paddingTop: "20px",
                }}>
                  {RIGHT_LINES.map((line, i) => {
                    const globalIndex = LEFT_LINES.length + i;
                    const isVisible =
                      (phase === "lines" || phase === "button") &&
                      visibleLines > globalIndex;
                    return (
                      <motion.p
                        key={i}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{
                          opacity: isVisible ? 1 : 0,
                          y: isVisible ? 0 : 8,
                        }}
                        transition={{ duration: 0.45, ease: "easeOut" }}
                        style={{
                          fontFamily: (line as any).script
                            ? "'Great Vibes', cursive"
                            : (line as any).italic
                            ? "'Cormorant Garamond', serif"
                            : "'Cormorant Garamond', serif",
                          fontStyle: (line as any).script ? "normal" : (line as any).italic ? "italic" : "normal",
                          fontSize: line.size,
                          color: line.color,
                          letterSpacing: line.spacing,
                          fontWeight: (line as any).weight || 400,
                          lineHeight: (line as any).script ? 1.1 : 1.5,
                          textAlign: "center",
                          margin: (line as any).script ? "2px 0" : "1px 0",
                        }}
                      >
                        {line.text}
                      </motion.p>
                    );
                  })}

                  {/* Gold lotus divider after names */}
                  <motion.div
                    initial={{ opacity: 0, scaleX: 0 }}
                    animate={{
                      opacity:
                        (phase === "lines" || phase === "button") &&
                        visibleLines > LEFT_LINES.length + 6
                          ? 1
                          : 0,
                      scaleX:
                        (phase === "lines" || phase === "button") &&
                        visibleLines > LEFT_LINES.length + 6
                          ? 1
                          : 0,
                    }}
                    transition={{ duration: 0.5 }}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "6px",
                      margin: "4px 0",
                    }}
                  >
                    <div style={{ width: "40px", height: "1px", background: "#C9A84C" }} />
                    <span style={{ fontSize: "14px" }}>🪷</span>
                    <div style={{ width: "40px", height: "1px", background: "#C9A84C" }} />
                  </motion.div>
                </div>

                {/* Bottom floral */}
                <div style={{
                  fontSize: "clamp(10px,2vw,14px)",
                  color: "#C9A84C",
                  letterSpacing: "0.15em",
                  marginTop: "8px",
                }}>
                  ❧ ✦ ❧
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* ────── ENTER CELEBRATION BUTTON ────── */}
      <AnimatePresence>
        {showButton && !exiting && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.9 }}
            transition={{ duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
            style={{
              position: "fixed",
              bottom: "clamp(28px, 6vh, 52px)",
              left: "50%",
              transform: "translateX(-50%)",
              zIndex: 9999,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "10px",
            }}
          >
            {/* Pulsing glow rings */}
            <div style={{ position: "relative", display: "inline-flex" }}>
              {/* Outer glow pulse ring 1 */}
              <motion.div
                animate={{ scale: [1, 1.35, 1], opacity: [0.5, 0, 0.5] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                style={{
                  position: "absolute",
                  inset: "-8px",
                  borderRadius: "50px",
                  background: "rgba(139,26,60,0.3)",
                  pointerEvents: "none",
                }}
              />
              {/* Outer glow pulse ring 2 */}
              <motion.div
                animate={{ scale: [1, 1.6, 1], opacity: [0.3, 0, 0.3] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
                style={{
                  position: "absolute",
                  inset: "-8px",
                  borderRadius: "50px",
                  background: "rgba(139,26,60,0.15)",
                  pointerEvents: "none",
                }}
              />

              {/* Button */}
              <motion.button
                whileHover={{ scale: 1.05, background: "#6B0F2A" }}
                whileTap={{ scale: 0.97 }}
                onClick={handleEnter}
                style={{
                  background: "#8B1A3C",
                  border: "2px solid #C9A84C",
                  color: "white",
                  fontFamily: "'Cinzel', serif",
                  fontSize: "clamp(10px,2.2vw,13px)",
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  padding: "clamp(12px,2.5vw,16px) clamp(28px,5vw,48px)",
                  borderRadius: "50px",
                  cursor: "pointer",
                  position: "relative",
                  zIndex: 2,
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  boxShadow: "0 0 30px rgba(139,26,60,0.6), 0 8px 24px rgba(0,0,0,0.4)",
                  transition: "background 0.3s",
                }}
              >
                <span>✉</span>
                Enter Celebration
                <span style={{ fontSize: "clamp(14px,2.5vw,18px)" }}>→</span>
              </motion.button>
            </div>

            {/* Subtitle below button */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.75 }}
              transition={{ delay: 0.5 }}
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontStyle: "italic",
                fontSize: "clamp(11px,2.2vw,14px)",
                color: "#E8D5A3",
                letterSpacing: "0.08em",
                textAlign: "center",
              }}
            >
              Your presence will make our celebration complete
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Loading indicator during zoom phase */}
      <AnimatePresence>
        {(phase === "appear" || phase === "zoom") && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: "fixed",
              bottom: "32px",
              left: "50%",
              transform: "translateX(-50%)",
              display: "flex",
              gap: "6px",
              alignItems: "center",
              zIndex: 20,
            }}
          >
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                animate={{ scale: [1, 1.5, 1], opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 1.1, repeat: Infinity, delay: i * 0.2 }}
                style={{
                  width: "5px",
                  height: "5px",
                  borderRadius: "50%",
                  background: "#C9A84C",
                }}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
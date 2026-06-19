"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { AppStage } from "@/app/page";
import Navbar from "@/components/Navbar";

interface FamilyBlessingsProps {
  onNext: () => void;
  onNavigate?: (stage: AppStage) => void;
  currentStage?: AppStage;
}

// ── Gold Chain SVG ────────────────────────────────────────────────────────────
function GoldChain({ height, delay }: { height: number; delay: number }) {
  return (
    <motion.div
      initial={{ scaleY: 0, opacity: 0 }}
      whileInView={{ scaleY: 1, opacity: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6, delay, ease: "easeIn" }}
      style={{
        transformOrigin: "top center",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        height: `${height}px`,
        gap: "3px",
      }}
    >
      {Array.from({ length: Math.floor(height / 10) }).map((_, i) => (
        <div
          key={i}
          style={{
            width: i % 2 === 0 ? "6px" : "10px",
            height: "6px",
            borderRadius: "50%",
            border: "1.5px solid #C9A84C",
            background: i % 2 === 0
              ? "linear-gradient(135deg,#E8D5A3,#C9A84C)"
              : "linear-gradient(135deg,#C9A84C,#E8D5A3)",
            flexShrink: 0,
          }}
        />
      ))}
    </motion.div>
  );
}

// ── Lotus Chain Connector ─────────────────────────────────────────────────────
function LotusTopPin({ delay }: { delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.3 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay, ease: [0.34, 1.56, 0.64, 1] }}
      style={{
        width: "clamp(22px,3.5vw,30px)",
        height: "clamp(22px,3.5vw,30px)",
        borderRadius: "50%",
        background: "linear-gradient(135deg,#FDF6EC,#F5E6D0)",
        border: "1.5px solid #C9A84C",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: "0 2px 8px rgba(201,168,76,0.35)",
        flexShrink: 0,
      }}
    >
      <span style={{ fontSize: "clamp(11px,1.8vw,15px)" }}>🪷</span>
    </motion.div>
  );
}

// ── Single Hanging Frame ──────────────────────────────────────────────────────
interface FrameProps {
  name: string;
  relation: string;
  image: string;
  chainDelay: number;
  frameDelay: number;
  nameDelay: number;
  chainHeight?: number;
}

function HangingFrame({
  name,
  relation,
  image,
  chainDelay,
  frameDelay,
  nameDelay,
  chainHeight = 50,
}: FrameProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <div
      ref={ref}
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        flex: "1 1 clamp(140px,18vw,200px)",
        maxWidth: "clamp(140px,22vw,210px)",
      }}
    >
      {/* Lotus pin at top */}
      {isInView && <LotusTopPin delay={chainDelay} />}

      {/* Gold chain */}
      {isInView && <GoldChain height={chainHeight} delay={chainDelay + 0.15} />}

      {/* Frame drop */}
      <motion.div
        initial={{ y: -80, opacity: 0 }}
        animate={isInView ? { y: 0, opacity: 1 } : { y: -80, opacity: 0 }}
        transition={{
          duration: 0.85,
          delay: frameDelay,
          ease: [0.34, 1.3, 0.64, 1],
        }}
        style={{
          position: "relative",
          width: "100%",
          aspectRatio: "4/5",
          background: "linear-gradient(145deg,#FDF6EC,#F9F0E0)",
          border: "2.5px solid #C9A84C",
          boxShadow:
            "0 8px 32px rgba(0,0,0,0.18), inset 0 0 0 4px rgba(201,168,76,0.18), inset 0 0 0 7px rgba(253,246,236,0.6)",
          overflow: "hidden",
        }}
      >
        {/* Inner gold double border */}
        <div
          style={{
            position: "absolute",
            inset: "6px",
            border: "1px solid rgba(201,168,76,0.5)",
            pointerEvents: "none",
            zIndex: 3,
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: "10px",
            border: "1px solid rgba(201,168,76,0.25)",
            pointerEvents: "none",
            zIndex: 3,
          }}
        />

        {/* Gold corner ornaments */}
        {["tl", "tr", "bl", "br"].map((corner) => (
          <div
            key={corner}
            style={{
              position: "absolute",
              width: "18px",
              height: "18px",
              zIndex: 4,
              ...(corner.includes("t") ? { top: "4px" } : { bottom: "4px" }),
              ...(corner.includes("l") ? { left: "4px" } : { right: "4px" }),
              borderTop: corner.includes("t") ? "2px solid #C9A84C" : "none",
              borderBottom: corner.includes("b") ? "2px solid #C9A84C" : "none",
              borderLeft: corner.includes("l") ? "2px solid #C9A84C" : "none",
              borderRight: corner.includes("r") ? "2px solid #C9A84C" : "none",
            }}
          />
        ))}

        {/* Photo zoom in from center */}
        <motion.div
          initial={{ scale: 0.45, opacity: 0 }}
          animate={isInView ? { scale: 1, opacity: 1 } : { scale: 0.45, opacity: 0 }}
          transition={{
            duration: 0.8,
            delay: frameDelay + 0.4,
            ease: [0.34, 1.1, 0.64, 1],
          }}
          style={{
            width: "100%",
            height: "100%",
            position: "absolute",
            inset: 0,
          }}
        >
          <img
            src={image}
            alt={name}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center top",
              display: "block",
            }}
            onError={(e) => {
              const el = e.target as HTMLImageElement;
              el.style.background =
                "linear-gradient(135deg,#f5c6d0 0%,#fde8ec 50%,#f9d5e0 100%)";
              el.src = "";
            }}
          />
        </motion.div>

        {/* Warm overlay on photo */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to bottom, rgba(253,246,236,0) 60%, rgba(253,246,236,0.18) 100%)",
            pointerEvents: "none",
            zIndex: 2,
          }}
        />
      </motion.div>

      {/* Name — slides up */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
        transition={{ duration: 0.55, delay: nameDelay }}
        style={{
          marginTop: "clamp(8px,1.5vw,12px)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "3px",
          background: "rgba(253,246,236,0.9)",
          border: "1px solid rgba(201,168,76,0.35)",
          padding: "clamp(5px,1vw,8px) clamp(10px,2vw,16px)",
          borderRadius: "2px",
          boxShadow: "0 2px 8px rgba(139,26,60,0.06)",
        }}
      >
        {/* Small floral accent */}
        <span style={{ fontSize: "10px", opacity: 0.6 }}>🌸</span>
        <p
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(10px,1.6vw,13px)",
            color: "#2C1810",
            fontWeight: 600,
            textAlign: "center",
            lineHeight: 1.4,
            letterSpacing: "0.02em",
          }}
        >
          {name}
        </p>
        <p
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontStyle: "italic",
            fontSize: "clamp(9px,1.4vw,11px)",
            color: "#8B1A3C",
            textAlign: "center",
            lineHeight: 1.3,
          }}
        >
          ({relation})
        </p>
        <span style={{ fontSize: "10px", opacity: 0.6 }}>🌸</span>
      </motion.div>
    </div>
  );
}

// ── Frame Row Wrapper ─────────────────────────────────────────────────────────
interface RowProps {
  members: FamilyMember[];
  rowBaseDelay: number;
  rowIndex: number;
}

interface FamilyMember {
  name: string;
  relation: string;
  image: string;
}

function FrameRow({ members, rowBaseDelay, rowIndex: _ }: RowProps) {
  const rowRef = useRef<HTMLDivElement>(null);
  const rowInView = useInView(rowRef, { once: true, margin: "-60px" });

  return (
    <div
      ref={rowRef}
      style={{
        display: "flex",
        justifyContent: "center",
        gap: "clamp(16px,3.5vw,40px)",
        flexWrap: "wrap",
        width: "100%",
      }}
    >
      {members.map((member, i) => {
        const chainDelay = rowInView ? rowBaseDelay + i * 0.25 : 0;
        const frameDelay = rowInView ? rowBaseDelay + i * 0.25 + 0.6 : 0;
        const nameDelay = rowInView ? rowBaseDelay + i * 0.25 + 1.3 : 0;

        return (
          <HangingFrame
            key={member.name}
            name={member.name}
            relation={member.relation}
            image={member.image}
            chainDelay={chainDelay}
            frameDelay={frameDelay}
            nameDelay={nameDelay}
            chainHeight={rowInView ? 50 : 0}
          />
        );
      })}
    </div>
  );
}

// ── Row Divider with lotus ────────────────────────────────────────────────────
function RowDivider() {
  return (
    <motion.div
      initial={{ opacity: 0, scaleX: 0.3 }}
      whileInView={{ opacity: 1, scaleX: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      style={{
        display: "flex",
        alignItems: "center",
        gap: "12px",
        width: "100%",
        maxWidth: "600px",
        margin: "0 auto",
      }}
    >
      <div
        style={{
          flex: 1,
          height: "1px",
          background: "linear-gradient(to right, transparent, #C9A84C)",
        }}
      />
      <span style={{ fontSize: "16px" }}>🪷</span>
      <div
        style={{
          flex: 1,
          height: "1px",
          background: "linear-gradient(to left, transparent, #C9A84C)",
        }}
      />
    </motion.div>
  );
}

// ── Family data ───────────────────────────────────────────────────────────────
const ROW_1: FamilyMember[] = [
  { name: "Suresh & Lakshmi", relation: "Bride's Parents", image: "/images/family-1.png" },
  { name: "Raghavan & Meenakshi", relation: "Groom's Parents", image: "/images/family-2.png" },
];

const ROW_2: FamilyMember[] = [
  { name: "Karthik & Divya", relation: "Bride's Siblings", image: "/images/family-3.png" },
  { name: "Subramaniam & Janaki", relation: "Bride's Grandparents", image: "/images/family-4.png" },
  { name: "Vishnu & Ananya", relation: "Groom's Siblings", image: "/images/family-5.png" },
];

const ROW_3: FamilyMember[] = [
  { name: "Narayanan & Bhagyalakshmi", relation: "Groom's Grandparents", image: "/images/family-6.png" },
  { name: "Ganesh & Revathi", relation: "Aunts & Uncles", image: "/images/family-7.png" },
];

// ── Main FamilyBlessings ──────────────────────────────────────────────────────
export default function FamilyBlessings({
  onNext,
  onNavigate,
  currentStage = "family",
}: FamilyBlessingsProps) {
  const handleNavigate = (stage: AppStage) => {
    if (onNavigate) onNavigate(stage);
    else if (stage === "timeline") onNext();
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
        position: "relative",
      }}
    >
      {/* Full Page Background */}
<div
  style={{
    position: "fixed",
    inset: 0,
    backgroundImage: "url('/images/family-bg.png')",
    backgroundSize: "cover",
    backgroundPosition: "center top",
    backgroundRepeat: "no-repeat",
    backgroundAttachment: "fixed",
    zIndex: -2,
  }}
/>

{/* Cream Overlay */}
<div
  style={{
    position: "absolute",
    inset: 0,
    backgroundImage: "url('/images/family-bg.png')",
    backgroundSize: "cover",
    backgroundPosition: "center top",
    backgroundRepeat: "no-repeat",
    zIndex: -2,
  }}
/>
      {/* ── Navbar ── */}
      <Navbar active={currentStage} onNavigate={handleNavigate} />

      {/* ── HERO HEADER ── */}
      <section
        style={{
          position: "relative",
          width: "100%",
          height: "clamp(240px,35vw,340px)",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          paddingTop: "72px",
        }}
      >
        {/* Ken Burns background */}
        

        {/* Page title */}
        <div
          style={{
            position: "relative",
            zIndex: 2,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "8px",
          }}
        >
          {/* Lotus divider top */}
          <motion.div
            initial={{ opacity: 0, scaleX: 0.4 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            style={{ display: "flex", alignItems: "center", gap: "10px" }}
          >
            <div
              style={{
                width: "clamp(30px,6vw,60px)",
                height: "1px",
                background: "linear-gradient(to right, transparent, #C9A84C)",
              }}
            />
            <span style={{ fontSize: "16px" }}>🪷</span>
            <div
              style={{
                width: "clamp(30px,6vw,60px)",
                height: "1px",
                background: "linear-gradient(to left, transparent, #C9A84C)",
              }}
            />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            style={{
              fontFamily: "'Great Vibes', cursive",
              fontSize: "clamp(42px,7.5vw,76px)",
              color: "#8B1A3C",
              lineHeight: 1,
              textAlign: "center",
            }}
          >
            Family Blessings
          </motion.h1>

          {/* Heart */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.9 }}
            style={{ display: "flex", alignItems: "center", gap: "8px" }}
          >
            <div
              style={{
                width: "clamp(20px,4vw,40px)",
                height: "1px",
                background: "linear-gradient(to right, transparent, #C9A84C)",
              }}
            />
            <span style={{ fontSize: "10px", color: "#8B1A3C" }}>♥</span>
            <div
              style={{
                width: "clamp(20px,4vw,40px)",
                height: "1px",
                background: "linear-gradient(to left, transparent, #C9A84C)",
              }}
            />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.1 }}
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontStyle: "italic",
              fontSize: "clamp(13px,2vw,16px)",
              color: "#5C3D2E",
              textAlign: "center",
              lineHeight: 1.7,
            }}
          >
            Behind us, all our family.
            <br />
            With their love, we begin our forever.
          </motion.p>
        </div>
      </section>

      {/* ── FAMILY FRAMES ── */}
      <section
        style={{
          padding:
            "clamp(32px,5vw,56px) clamp(16px,4vw,48px) clamp(40px,6vw,64px)",
          display: "flex",
          flexDirection: "column",
          gap: "clamp(28px,5vw,48px)",
          maxWidth: "1000px",
          margin: "0 auto",
          width: "100%",
          position: "relative",
        }}
      >
        {/* Background temple image faint behind frames */}
        

        {/* Row 1 — Parents (fires first on scroll into view) */}
        <div style={{ position: "relative", zIndex: 1 }}>
          <FrameRow members={ROW_1} rowBaseDelay={0} rowIndex={0} />
        </div>

        {/* Row divider */}
        <RowDivider />

        {/* Row 2 — Siblings + Grandparents (fires when scrolled into view) */}
        <div style={{ position: "relative", zIndex: 1 }}>
          <FrameRow members={ROW_2} rowBaseDelay={0} rowIndex={1} />
        </div>

        {/* Row divider */}
        <RowDivider />

        {/* Row 3 — Extended family (fires when scrolled into view) */}
        <div style={{ position: "relative", zIndex: 1 }}>
          <FrameRow members={ROW_3} rowBaseDelay={0} rowIndex={2} />
        </div>
      </section>

      {/* ── NEXT BUTTON ── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
        style={{
          display: "flex",
          justifyContent: "center",
          paddingBottom: "clamp(40px,6vw,72px)",
        }}
      >
        <motion.button
          whileHover={{ scale: 1.04, background: "#6B0F2A" }}
          whileTap={{ scale: 0.97 }}
          onClick={() => handleNavigate("timeline")}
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
          Next — Our Celebrations
          <span style={{ fontSize: "16px" }}>→</span>
        </motion.button>
      </motion.div>
    </motion.div>
  );
}
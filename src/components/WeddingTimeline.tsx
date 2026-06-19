"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView, animate } from "framer-motion";
import { AppStage } from "@/app/page";
import Navbar from "@/components/Navbar";

interface WeddingTimelineProps {
  onNext: () => void;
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
      }, 42);
      return () => clearInterval(interval);
    }, delay * 1000);
    return () => clearTimeout(timeout);
  }, [trigger, text, delay]);

  return displayed;
}

// ── Swaying Bell ─────────────────────────────────────────────────────────────
function SwayingBell({
  delay,
  flowerDelay,
  trigger,
  size = "large",
}: {
  delay: number;
  flowerDelay: number;
  trigger: boolean;
  size?: "large" | "medium" | "small";
}) {
  const bellSize =
    size === "large"
      ? "clamp(60px,9vw,100px)"
      : size === "medium"
      ? "clamp(48px,7vw,80px)"
      : "clamp(36px,5.5vw,64px)";

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        position: "relative",
      }}
    >
      {/* Drop in bell */}
      <motion.div
        initial={{ y: -120, opacity: 0 }}
        animate={trigger ? { y: 0, opacity: 1 } : { y: -120, opacity: 0 }}
        transition={{
          duration: 0.9,
          delay,
          ease: [0.34, 1.4, 0.64, 1],
        }}
        style={{ display: "flex", flexDirection: "column", alignItems: "center" }}
      >
        {/* Chain link at top */}
        <div
          style={{
            width: "8px",
            height: "clamp(20px,3vw,32px)",
            background:
              "linear-gradient(to bottom, #C9A84C, #E8D5A3, #C9A84C)",
            borderRadius: "4px",
            marginBottom: "2px",
          }}
        />

        {/* Continuously swaying bell wrapper */}
        <motion.div
          animate={{ rotate: [-8, 8, -8] }}
          transition={{
            duration: 2.4,
            repeat: Infinity,
            ease: "easeInOut",
            delay: delay + 1.0,
          }}
          style={{
            transformOrigin: "top center",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          {/* Bell body SVG */}
          <div
            style={{
              width: bellSize,
              height: bellSize,
              position: "relative",
            }}
          >
            <svg
              viewBox="0 0 100 110"
              fill="none"
              style={{ width: "100%", height: "100%" }}
            >
              {/* Bell body */}
              <defs>
                <linearGradient id={`bellGrad${delay}`} x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#E8C84A" />
                  <stop offset="35%" stopColor="#C9A84C" />
                  <stop offset="65%" stopColor="#B8932A" />
                  <stop offset="100%" stopColor="#C9A84C" />
                </linearGradient>
                <linearGradient id={`bellShine${delay}`} x1="0" y1="0" x2="0.5" y2="1">
                  <stop offset="0%" stopColor="rgba(255,255,255,0.35)" />
                  <stop offset="100%" stopColor="rgba(255,255,255,0)" />
                </linearGradient>
              </defs>
              {/* Main bell shape */}
              <path
                d="M50 8 C50 8 20 18 15 45 C10 65 8 78 8 88 L92 88 C92 78 90 65 85 45 C80 18 50 8 50 8Z"
                fill={`url(#bellGrad${delay})`}
              />
              {/* Shine overlay */}
              <path
                d="M50 8 C50 8 20 18 15 45 C10 65 8 78 8 88 L92 88 C92 78 90 65 85 45 C80 18 50 8 50 8Z"
                fill={`url(#bellShine${delay})`}
              />
              {/* Bell rim */}
              <ellipse cx="50" cy="88" rx="42" ry="9" fill="#B8932A" />
              <ellipse cx="50" cy="88" rx="42" ry="9" fill="url(#bellShine0)" opacity="0.4" />
              {/* Engrave pattern lines */}
              <path d="M25 55 Q50 48 75 55" stroke="#E8D5A3" strokeWidth="1.2" fill="none" opacity="0.6" />
              <path d="M20 68 Q50 60 80 68" stroke="#E8D5A3" strokeWidth="1.0" fill="none" opacity="0.5" />
              <path d="M18 80 Q50 73 82 80" stroke="#E8D5A3" strokeWidth="0.8" fill="none" opacity="0.4" />
              {/* Center medallion */}
              <circle cx="50" cy="55" r="14" fill="none" stroke="#E8D5A3" strokeWidth="1.2" opacity="0.7" />
              <path d="M44 55 L50 49 L56 55 L50 61Z" fill="#E8D5A3" opacity="0.6" />
              {/* Clapper */}
              <line x1="50" y1="88" x2="50" y2="100" stroke="#B8932A" strokeWidth="2.5" strokeLinecap="round" />
              <circle cx="50" cy="102" r="4.5" fill="#B8932A" />
              <circle cx="50" cy="102" r="4.5" fill="url(#bellShine0)" opacity="0.3" />
              {/* Top hook */}
              <circle cx="50" cy="6" r="5" fill="#C9A84C" stroke="#E8D5A3" strokeWidth="1.5" />
            </svg>
          </div>

          {/* Pink flowers pop on bell */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={
              trigger ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }
            }
            transition={{
              duration: 0.55,
              delay: flowerDelay,
              ease: [0.34, 1.56, 0.64, 1],
            }}
            style={{
              display: "flex",
              gap: "4px",
              marginTop: "-8px",
              position: "relative",
              zIndex: 2,
            }}
          >
            <span style={{ fontSize: "clamp(12px,2vw,18px)" }}>🌸</span>
            <span
              style={{
                fontSize: "clamp(14px,2.4vw,22px)",
                marginTop: "-4px",
              }}
            >
              🌸
            </span>
            <span style={{ fontSize: "clamp(12px,2vw,18px)" }}>🌸</span>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}

// ── Spinning Icon ─────────────────────────────────────────────────────────────
function SpinIcon({
  icon,
  trigger,
  delay,
}: {
  icon: string;
  trigger: boolean;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ rotate: -180, scale: 0.4, opacity: 0 }}
      animate={
        trigger
          ? { rotate: 0, scale: 1, opacity: 1 }
          : { rotate: -180, scale: 0.4, opacity: 0 }
      }
      transition={{
        duration: 0.7,
        delay,
        ease: [0.34, 1.4, 0.64, 1],
      }}
      style={{
        width: "clamp(36px,5vw,48px)",
        height: "clamp(36px,5vw,48px)",
        borderRadius: "50%",
        border: "1.5px solid rgba(139,26,60,0.35)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "rgba(253,246,236,0.8)",
        flexShrink: 0,
        marginBottom: "8px",
      }}
    >
      <span style={{ fontSize: "clamp(16px,2.5vw,22px)" }}>{icon}</span>
    </motion.div>
  );
}

// ── Typewriter Date ───────────────────────────────────────────────────────────
function TypewriterDate({
  text,
  trigger,
  delay,
}: {
  text: string;
  trigger: boolean;
  delay: number;
}) {
  const typed = useTypewriter(text, trigger, delay);
  return (
    <span
      style={{
        fontFamily: "'Cormorant Garamond', serif",
        fontSize: "clamp(11px,1.8vw,13px)",
        color: "#5C3D2E",
        letterSpacing: "0.04em",
        fontWeight: 500,
      }}
    >
      {typed}
      {typed.length < text.length && trigger && (
        <span
          style={{
            display: "inline-block",
            width: "1px",
            height: "1em",
            background: "#8B1A3C",
            marginLeft: "1px",
            verticalAlign: "middle",
            animation: "blink 0.7s step-end infinite",
          }}
        />
      )}
    </span>
  );
}

// ── Timeline Card ─────────────────────────────────────────────────────────────
interface CardProps {
  number: string;
  title: string;
  date: string;
  description: string;
  icon: string;
  side: "left" | "right";
  trigger: boolean;
  baseDelay: number;
}

function TimelineCard({
  number,
  title,
  date,
  description,
  icon,
  side,
  trigger,
  baseDelay,
}: CardProps) {
  const slideX = side === "left" ? -90 : 90;

  return (
    <motion.div
      initial={{ opacity: 0, x: slideX }}
      animate={trigger ? { opacity: 1, x: 0 } : { opacity: 0, x: slideX }}
      transition={{
        duration: 0.85,
        delay: baseDelay,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{
        background: "rgba(253,246,236,0.96)",
        border: "1.5px solid rgba(201,168,76,0.5)",
        borderRadius: "4px",
        padding: "clamp(14px,2.5vw,24px) clamp(14px,2.5vw,24px)",
        maxWidth: "clamp(220px,30vw,300px)",
        width: "100%",
        position: "relative",
        boxShadow:
          "0 6px 28px rgba(139,26,60,0.10), 0 2px 8px rgba(0,0,0,0.06)",
      }}
    >
      {/* Inner border */}
      <div
        style={{
          position: "absolute",
          inset: "5px",
          border: "1px solid rgba(201,168,76,0.25)",
          borderRadius: "2px",
          pointerEvents: "none",
        }}
      />

      {/* Floral corner top-right */}
      <div
        style={{
          position: "absolute",
          top: "8px",
          right: "8px",
          fontSize: "clamp(14px,2.5vw,20px)",
          opacity: 0.4,
          pointerEvents: "none",
        }}
      >
        🌸
      </div>

      {/* Spinning icon */}
      <SpinIcon icon={icon} trigger={trigger} delay={baseDelay + 0.25} />

      {/* Number */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={trigger ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.4, delay: baseDelay + 0.4 }}
        style={{
          fontFamily: "'Cinzel', serif",
          fontSize: "clamp(11px,1.8vw,14px)",
          color: "#5C3D2E",
          fontWeight: 600,
          letterSpacing: "0.08em",
          marginBottom: "4px",
        }}
      >
        {number}
      </motion.p>

      {/* Title */}
      <motion.h3
        initial={{ opacity: 0, y: 8 }}
        animate={trigger ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
        transition={{ duration: 0.55, delay: baseDelay + 0.5 }}
        style={{
          fontFamily: "'Great Vibes', cursive",
          fontSize: "clamp(20px,3.2vw,28px)",
          color: "#8B1A3C",
          lineHeight: 1.2,
          marginBottom: "6px",
        }}
      >
        {title}
      </motion.h3>

      {/* Heart divider */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={trigger ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.3, delay: baseDelay + 0.6 }}
        style={{ marginBottom: "8px" }}
      >
        <span style={{ fontSize: "10px", color: "#8B1A3C" }}>♥</span>
      </motion.div>

      {/* Typewriter date */}
      <div style={{ marginBottom: "8px" }}>
        <TypewriterDate text={date} trigger={trigger} delay={baseDelay + 0.75} />
      </div>

      {/* Description */}
      <motion.p
        initial={{ opacity: 0, y: 6 }}
        animate={trigger ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
        transition={{ duration: 0.55, delay: baseDelay + 1.2 }}
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "clamp(11px,1.7vw,14px)",
          color: "#5C3D2E",
          lineHeight: 1.75,
        }}
      >
        {description}
      </motion.p>

      {/* Bottom floral */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={trigger ? { opacity: 0.4 } : { opacity: 0 }}
        transition={{ duration: 0.4, delay: baseDelay + 1.4 }}
        style={{
          position: "absolute",
          bottom: "8px",
          right: "10px",
          fontSize: "clamp(16px,2.8vw,24px)",
          pointerEvents: "none",
        }}
      >
        🌸
      </motion.div>
    </motion.div>
  );
}

// ── Event Image ───────────────────────────────────────────────────────────────
function EventImage({
  image,
  trigger,
}: {
  image: string;
  trigger: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={trigger ? { opacity: 1, scale: 1 } : {}}
      transition={{
        duration: 1,
        delay: 1.8,
      }}
      style={{
        width: "220px",
        height: "160px",
        overflow: "hidden",
        borderRadius: "12px",
        border: "2px solid #C9A84C",
        boxShadow: "0 8px 24px rgba(0,0,0,0.15)",
      }}
    >
      <img
        src={image}
        alt=""
        style={{
          width: "100%",
          height: "140px",
          objectFit: "cover",
          borderRadius: "8px",
          marginBottom: "12px",
        }}
      />
    </motion.div>
  );
}

// ── Timeline Row (bell + card) ────────────────────────────────────────────────
interface TimelineRowProps {
  number: string;
  title: string;
  date: string;
  description: string;
  icon: string;
  image: string;
  side: "left" | "right";
  bellSize: "large" | "medium" | "small";
  isLast: boolean;
}

function TimelineRow({
  number, title, date, description, icon, image, side, bellSize, isLast,
}: TimelineRowProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const bellDropDelay = 0.0;
  const flowerPopDelay = 0.9;
  const cardSlideDelay = 1.4;

  // side="left"  → Card on LEFT,  Image on RIGHT
  // side="right" → Image on LEFT, Card on RIGHT
  const leftSlot =
    side === "left" ? (
      <TimelineCard
        number={number} title={title} date={date}
        description={description} icon={icon}
        side="right"          // card slides in from right
        trigger={isInView} baseDelay={cardSlideDelay}
      />
    ) : (
      <EventImage image={image} trigger={isInView} />
    );

  const rightSlot =
    side === "left" ? (
      <EventImage image={image} trigger={isInView} />
    ) : (
      <TimelineCard
        number={number} title={title} date={date}
        description={description} icon={icon}
        side="left"           // card slides in from left
        trigger={isInView} baseDelay={cardSlideDelay}
      />
    );

  return (
    <div
      ref={ref}
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "clamp(16px,3vw,40px)",
        width: "100%",
        position: "relative",
        minHeight: "clamp(180px,28vw,260px)",
      }}
    >
      {!isLast && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={isInView ? { height: "clamp(20px,3vw,32px)", opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          style={{
            position: "absolute",
            bottom: "-clamp(20px,3vw,32px)",
            left: "50%",
            transform: "translateX(-50%)",
            width: "2px",
            background: "linear-gradient(to bottom, #C9A84C, rgba(201,168,76,0.2))",
            zIndex: 1,
          }}
        />
      )}

      {/* LEFT SLOT */}
      <div style={{ flex: 1, display: "flex", justifyContent: "flex-end" }}>
        {leftSlot}
      </div>

      {/* CENTRE BELL */}
      <div style={{ width: "120px", display: "flex", justifyContent: "center", flexShrink: 0, zIndex: 2 }}>
        <SwayingBell
          delay={bellDropDelay} flowerDelay={flowerPopDelay}
          trigger={isInView} size={bellSize}
        />
      </div>

      {/* RIGHT SLOT */}
      <div style={{ flex: 1, display: "flex", justifyContent: "flex-start" }}>
        {rightSlot}
      </div>
    </div>
  );
}
// ── Timeline data ─────────────────────────────────────────────────────────────
const TIMELINE_DATA = [
  {
    number: "01.",
    title: "Engagement",
    date: "12th Jan, 2023",
    description: "The beginning of forever started with a promise.",
    icon: "💍",
    image: "/images/engagement.png",
    side: "right" as const,
    bellSize: "large" as const,
  },
  {
    number: "02.",
    title: "Mehendi",
    date: "10th May, 2023",
    description: "Laughter, songs and beautiful hues of love.",
    icon: "🤲",
    image: "/images/mehandi.png",
    side: "left" as const,
    bellSize: "medium" as const,
  },
  {
    number: "03.",
    title: "Wedding",
    date: "14th May, 2023",
    description: "Two souls, one heart, a lifetime together.",
    icon: "🏛️",
    image: "/images/wedding.png",
    side: "right" as const,
    bellSize: "large" as const,
  },
  {
    number: "04.",
    title: "Reception",
    date: "15th May, 2023",
    description: "A celebration of love, with our favorite people.",
    icon: "🥂",
    image: "/images/reception.png",
    side: "left" as const,
    bellSize: "small" as const,
  },
];

// ── Main WeddingTimeline ──────────────────────────────────────────────────────
export default function WeddingTimeline({
  onNext,
  onNavigate,
  currentStage = "timeline",
}: WeddingTimelineProps) {
  const handleNavigate = (stage: AppStage) => {
    if (onNavigate) onNavigate(stage);
    else if (stage === "rituals") onNext();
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
        backgroundImage: "url('/images/timeline-bg.png')",
        backgroundSize: "cover",
        backgroundPosition: "center top",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Blink keyframe */}
      <style>{`
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
      `}</style>

      {/* ── Navbar ── */}
      <Navbar active={currentStage} onNavigate={handleNavigate} />

      {/* ── HERO HEADER ── */}
      <section
        style={{
          position: "relative",
          width: "100%",
          height: "clamp(240px,36vw,340px)",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          paddingTop: "72px",
        }}
      >
        {/* Title */}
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
              fontSize: "clamp(40px,7.5vw,76px)",
              color: "#8B1A3C",
              lineHeight: 1,
              textAlign: "center",
            }}
          >
            Wedding Timeline
          </motion.h1>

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
            From little moments to the big day,
            <br />
            every step of our journey...
          </motion.p>
        </div>
      </section>

      {/* ── TIMELINE ROWS ── */}
      <section
        style={{
          padding:
            "clamp(32px,5vw,60px) clamp(16px,5vw,60px) clamp(40px,6vw,64px)",
          display: "flex",
          flexDirection: "column",
          gap: "clamp(32px,6vw,64px)",
          maxWidth: "1200px",
          margin: "0 auto",
          width: "100%",
          position: "relative",
        }}
      >
        {TIMELINE_DATA.map((item, index) => (
          <div key={item.number} style={{ position: "relative", zIndex: 1 }}>
            <TimelineRow
              number={item.number}
              title={item.title}
              date={item.date}
              description={item.description}
              icon={item.icon}
              image={item.image}
              side={item.side}
              bellSize={item.bellSize}
              isLast={index === TIMELINE_DATA.length - 1}
            />
          </div>
        ))}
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
          onClick={() => handleNavigate("rituals")}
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
          Next — Our Rituals
          <span style={{ fontSize: "16px" }}>→</span>
        </motion.button>
      </motion.div>
    </motion.div>
  );
}
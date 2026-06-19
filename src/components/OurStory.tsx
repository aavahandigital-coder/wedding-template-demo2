"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, animate } from "framer-motion";
import { AppStage } from "@/app/page";
import Navbar from "@/components/Navbar";

interface OurStoryProps {
  onNext: () => void;
  onNavigate?: (stage: AppStage) => void;
  currentStage?: AppStage;
}

// ── Rolling Number Counter ────────────────────────────────────────────────────
function RollingNumber({ target, trigger }: { target: number; trigger: boolean }) {
  const [display, setDisplay] = useState(0);
  const hasRun = useRef(false);

  useEffect(() => {
    if (!trigger || hasRun.current) return;
    hasRun.current = true;
    const controls = animate(0, target, {
      duration: 0.9,
      ease: "easeOut",
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [trigger, target]);

  return (
    <span>{String(display).padStart(2, "0")}</span>
  );
}

// ── Lotus Spinner ─────────────────────────────────────────────────────────────
function LotusConnector({ trigger }: { trigger: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, rotate: -180, scale: 0.4 }}
      animate={trigger ? { opacity: 1, rotate: 0, scale: 1 } : { opacity: 0, rotate: -180, scale: 0.4 }}
      transition={{ duration: 0.9, ease: [0.34, 1.56, 0.64, 1] }}
      style={{
        width: "clamp(36px,5vw,48px)",
        height: "clamp(36px,5vw,48px)",
        borderRadius: "50%",
        background: "linear-gradient(135deg, #FDF6EC, #F5E6D0)",
        border: "2px solid #C9A84C",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: "0 4px 16px rgba(201,168,76,0.3)",
        zIndex: 10,
        position: "relative",
        flexShrink: 0,
      }}
    >
      <span style={{ fontSize: "clamp(16px,2.5vw,22px)" }}>🪷</span>
    </motion.div>
  );
}

// ── Floral Corner SVG ─────────────────────────────────────────────────────────
function FloralCorner({ position }: { position: "tr" | "br" }) {
  return (
    <div
      style={{
        position: "absolute",
        ...(position === "tr" ? { top: "8px", right: "8px" } : { bottom: "8px", right: "8px" }),
        fontSize: "clamp(18px,3vw,28px)",
        opacity: 0.45,
        pointerEvents: "none",
        transform: position === "br" ? "scaleY(-1)" : "none",
      }}
    >
      🌸
    </div>
  );
}

// ── Single Scroll Card ────────────────────────────────────────────────────────
interface ScrollCardProps {
  id: string;
  title: string;
  description: string;
  image: string;
  index: number;
  globalDelay: number;
}

function ScrollCard({ id, title, description, image, index, globalDelay }: ScrollCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  // Phase 1: scroll unrolls (left to right width expand)
  // Phase 2: image zooms in
  // Phase 3: number rolls
  // Phase 4: text fades in
  // Each phase delayed by globalDelay * index + inner stagger

  const scrollDelay = globalDelay * index;
  const imgDelay = scrollDelay + 0.6;
  const numDelay = scrollDelay + 0.9;
  const textDelay = scrollDelay + 1.1;
  const floralDelay = scrollDelay + 1.3;

  return (
    <div
      ref={ref}
      style={{
        position: "relative",
        width: "100%",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* ── Scroll parchment container ── */}
      <motion.div
        initial={{ width: "0%", opacity: 0 }}
        animate={
          isInView
            ? { width: "100%", opacity: 1 }
            : { width: "0%", opacity: 0 }
        }
        transition={{
          width: { duration: 4, delay: scrollDelay, ease: [0.22, 1, 0.36, 1] },
          opacity: { duration: 0.3, delay: scrollDelay },
        }}
        style={{
          position: "relative",
          background: "linear-gradient(to right, #FDF6EC 0%, #F9F0E0 40%, #FDF6EC 100%)",
          borderRadius: "0 8px 8px 0",
          border: "1.5px solid rgba(201,168,76,0.5)",
          borderLeft: "none",
          boxShadow:
            "4px 6px 24px rgba(139,26,60,0.10), -2px 0 0 rgba(201,168,76,0.3)",
          overflow: "hidden",
          minHeight: "clamp(160px,22vw,210px)",
          display: "flex",
          alignItems: "stretch",
        }}
      >
        {/* Left scroll roll edge */}
        <div
          style={{
            width: "clamp(18px,3vw,28px)",
            flexShrink: 0,
            background:
              "linear-gradient(to right, #E8D5A3, #F5E6D0 40%, #E8D5A3)",
            borderRight: "1.5px solid rgba(201,168,76,0.4)",
            boxShadow: "inset -3px 0 8px rgba(0,0,0,0.07)",
            position: "relative",
          }}
        >
          {/* Roll circles top and bottom */}
          <div
            style={{
              position: "absolute",
              top: "8px",
              left: "50%",
              transform: "translateX(-50%)",
              width: "10px",
              height: "10px",
              borderRadius: "50%",
              background: "#C9A84C",
              border: "1.5px solid #E8D5A3",
            }}
          />
          <div
            style={{
              position: "absolute",
              bottom: "8px",
              left: "50%",
              transform: "translateX(-50%)",
              width: "10px",
              height: "10px",
              borderRadius: "50%",
              background: "#C9A84C",
              border: "1.5px solid #E8D5A3",
            }}
          />
        </div>

        {/* Photo inside scroll */}
        <div
          style={{
            width: "clamp(140px,28vw,260px)",
            flexShrink: 0,
            overflow: "hidden",
            position: "relative",
          }}
        >
          <motion.div
            initial={{ scale: 0.55, opacity: 0 }}
            animate={
              isInView
                ? { scale: 1, opacity: 1 }
                : { scale: 0.55, opacity: 0 }
            }
            transition={{
              duration: 2,
              delay: imgDelay,
              ease: [0.34, 1.2, 0.64, 1],
            }}
            style={{
              width: "100%",
              height: "100%",
              minHeight: "clamp(160px,22vw,210px)",
            }}
          >
            <img
              src={image}
              alt={title}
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
                el.style.display = "block";
                el.src = "";
              }}
            />
          </motion.div>
          {/* Subtle right-edge shadow on photo */}
          <div
            style={{
              position: "absolute",
              top: 0,
              right: 0,
              width: "30px",
              height: "100%",
              background:
                "linear-gradient(to right, transparent, rgba(245,230,208,0.6))",
              pointerEvents: "none",
            }}
          />
        </div>

        {/* Text content */}
        <div
          style={{
            flex: 1,
            padding: "clamp(16px,2.5vw,28px) clamp(16px,2.5vw,32px)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            position: "relative",
          }}
        >
          {/* Floral corner top-right */}
          <FloralCorner position="tr" />
          <FloralCorner position="br" />

          {/* Number */}
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.5, delay: numDelay }}
            style={{
              fontFamily: "'Cinzel', serif",
              fontSize: "clamp(13px,2.2vw,18px)",
              color: "#5C3D2E",
              fontWeight: 600,
              letterSpacing: "0.06em",
              marginBottom: "clamp(4px,1vw,8px)",
            }}
          >
            <RollingNumber
              target={parseInt(id)}
              trigger={isInView}
            />
          </motion.div>

          {/* Title */}
          <motion.h3
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 1.5, delay: textDelay }}
            style={{
              fontFamily: "'Great Vibes', cursive",
              fontSize: "clamp(20px,3.5vw,32px)",
              color: "#8B1A3C",
              lineHeight: 1.2,
              marginBottom: "clamp(4px,1vw,8px)",
            }}
          >
            {title}
          </motion.h3>

          {/* Heart divider */}
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            animate={
              isInView ? { opacity: 1, scaleX: 1 } : { opacity: 0, scaleX: 0 }
            }
            transition={{ duration: 0.5, delay: textDelay + 0.1 }}
            style={{
              transformOrigin: "left center",
              display: "flex",
              alignItems: "center",
              gap: "6px",
              marginBottom: "clamp(6px,1.2vw,10px)",
            }}
          >
            <span style={{ fontSize: "10px", color: "#8B1A3C" }}>♥</span>
          </motion.div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
            transition={{ duration: 0.7, delay: textDelay + 0.2 }}
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(12px,1.8vw,15px)",
              color: "#5C3D2E",
              lineHeight: 1.75,
              maxWidth: "280px",
            }}
          >
            {description}
          </motion.p>

          {/* Floral accent — right edge */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={
              isInView ? { opacity: 0.55, x: 0 } : { opacity: 0, x: 20 }
            }
            transition={{ duration: 0.6, delay: floralDelay }}
            style={{
              position: "absolute",
              right: "clamp(24px,4vw,48px)",
              top: "50%",
              transform: "translateY(-50%)",
              fontSize: "clamp(28px,5vw,44px)",
              pointerEvents: "none",
            }}
          >
            🌸
          </motion.div>
        </div>

        {/* Right scroll roll edge */}
        <div
          style={{
            width: "clamp(14px,2vw,20px)",
            flexShrink: 0,
            background:
              "linear-gradient(to left, #E8D5A3, #F5E6D0 40%, #E8D5A3)",
            borderLeft: "1.5px solid rgba(201,168,76,0.4)",
            boxShadow: "inset 3px 0 8px rgba(0,0,0,0.07)",
          }}
        />
      </motion.div>
    </div>
  );
}

// ── Story data ────────────────────────────────────────────────────────────────
const STORY_DATA = [
  {
    id: "1",
    title: "The First Hello",
    description:
      "It all started with a simple hello that turned into endless conversations.",
    image: "/images/story-1.png",
  },
  {
    id: "2",
    title: "The Connection",
    description:
      "From late night talks to sharing dreams & secrets, we found a connection that felt like home.",
    image: "/images/story-2.png",
  },
  {
    id: "3",
    title: "The Journey",
    description:
      "Through every laughter, every little fight, every adventure, we grew stronger together.",
    image: "/images/story-3.png",
  },
  {
    id: "4",
    title: "The Promise",
    description:
      "Today, we promise forever. Not just to be together, but to lift each other, love each other and cherish each other...always.",
    image: "/images/story-4.png",
  },
];

// ── Main OurStory ─────────────────────────────────────────────────────────────
export default function OurStory({
  onNext,
  onNavigate,
  currentStage = "story",
}: OurStoryProps) {
  const handleNavigate = (stage: AppStage) => {
    if (onNavigate) onNavigate(stage);
    else if (stage === "family") onNext();
  };

  // Connector triggers — each fires after the scroll above it finishes
  // Delay per card: 3.5s apart so scroll is fully visible before next
  const CARD_GAP_DELAY = 3.5;

  const connectorRefs = STORY_DATA.map(() => useRef<HTMLDivElement>(null));
  const connectorInViews = connectorRefs.map((ref) =>
    useInView(ref, { once: true, margin: "-60px" })
  );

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
    backgroundImage: "url('/images/story-bg.png')",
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
    position: "fixed",
    inset: 0,
    background: "rgba(253,246,236,0.88)",
    zIndex: -1,
  }}
/>
      {/* ── Navbar ── */}
      <Navbar active={currentStage} onNavigate={handleNavigate} />

      {/* ── HERO HEADER with Ken Burns background ── */}
      <section
        style={{
          position: "relative",
          width: "100%",
          height: "clamp(260px,40vw,380px)",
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
            gap: "10px",
          }}
        >
          {/* Lotus divider top */}
          <motion.div
            initial={{ opacity: 0, scaleX: 0.4 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
            }}
          >
            <div
              style={{
                width: "clamp(30px,6vw,60px)",
                height: "1px",
                background:
                  "linear-gradient(to right, transparent, #C9A84C)",
              }}
            />
            <span style={{ fontSize: "16px" }}>🪷</span>
            <div
              style={{
                width: "clamp(30px,6vw,60px)",
                height: "1px",
                background:
                  "linear-gradient(to left, transparent, #C9A84C)",
              }}
            />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            style={{
              fontFamily: "'Great Vibes', cursive",
              fontSize: "clamp(44px,8vw,80px)",
              color: "#8B1A3C",
              lineHeight: 1,
              textAlign: "center",
            }}
          >
            Our Story
          </motion.h1>

          {/* Heart divider */}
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
              fontSize: "clamp(14px,2.2vw,18px)",
              color: "#5C3D2E",
              textAlign: "center",
              lineHeight: 1.7,
            }}
          >
            Every love story is beautiful,
            <br />
            but ours is my favorite.
          </motion.p>
        </div>
      </section>

      {/* ── SCROLL CARDS ── */}
      <section
        style={{
          padding:
            "clamp(32px,5vw,56px) clamp(16px,5vw,60px) clamp(40px,6vw,72px)",
          display: "flex",
          flexDirection: "column",
          alignItems: "stretch",
          gap: "0px",
          maxWidth: "960px",
          margin: "0 auto",
          width: "100%",
        }}
      >
        {STORY_DATA.map((item, index) => (
          <div key={item.id} style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <ScrollCard
              id={item.id}
              title={item.title}
              description={item.description}
              image={item.image}
              index={index}
              globalDelay={0}
            />

            {/* Lotus connector between cards — not after last */}
            {index < STORY_DATA.length - 1 && (
              <div
                ref={connectorRefs[index]}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  padding: "clamp(10px,2vw,18px) 0",
                  position: "relative",
                }}
              >
                {/* Vertical gold chain line above lotus */}
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={
                    connectorInViews[index]
                      ? { height: "clamp(20px,3vw,30px)", opacity: 1 }
                      : { height: 0, opacity: 0 }
                  }
                  transition={{ duration: 0.5, delay: 0.1 }}
                  style={{
                    width: "1px",
                    background: "linear-gradient(to bottom, #C9A84C, transparent)",
                    marginBottom: "4px",
                  }}
                />

                <LotusConnector trigger={connectorInViews[index]} />

                {/* Vertical gold chain line below lotus */}
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={
                    connectorInViews[index]
                      ? { height: "clamp(20px,3vw,30px)", opacity: 1 }
                      : { height: 0, opacity: 0 }
                  }
                  transition={{ duration: 0.5, delay: 0.3 }}
                  style={{
                    width: "1px",
                    background: "linear-gradient(to bottom, transparent, #C9A84C)",
                    marginTop: "4px",
                  }}
                />
              </div>
            )}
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
          onClick={() => handleNavigate("family")}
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
          Next — Meet Our Family
          <span style={{ fontSize: "16px" }}>→</span>
        </motion.button>
      </motion.div>
    </motion.div>
  );
}
"use client";

import { useRef, useState, useEffect } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { AppStage } from "@/app/page";
import Navbar from "@/components/Navbar";

interface OurMomentsProps {
  onNext: () => void;
  onNavigate?: (stage: AppStage) => void;
  currentStage?: AppStage;
}

// ── Falling Petal ─────────────────────────────────────────────────────────────
function FallingPetal({
  left,
  delay,
  duration,
  size,
}: {
  left: number;
  delay: number;
  duration: number;
  size: number;
}) {
  return (
    <motion.div
      initial={{ y: -20, x: 0, rotate: 0, opacity: 0.95 }}
      animate={{
        y: "108vh",
        x: [0, 16, -12, 20, -8, 10, 0],
        rotate: [0, 55, 120, 190, 270, 360],
        opacity: [0.95, 0.85, 0.75, 0.55, 0.3, 0],
      }}
      transition={{
        duration,
        delay,
        ease: "linear",
        repeat: Infinity,
        repeatDelay: Math.random() * 3 + 1.5,
      }}
      style={{
        position: "absolute",
        left: `${left}%`,
        top: 0,
        zIndex: 8,
        pointerEvents: "none",
        fontSize: `${size}px`,
      }}
    >
      🌸
    </motion.div>
  );
}

const PETALS = [
  { left: 3,  delay: 0.0,  duration: 5.8, size: 13 },
  { left: 9,  delay: 1.4,  duration: 6.3, size: 10 },
  { left: 16, delay: 0.7,  duration: 5.2, size: 15 },
  { left: 25, delay: 2.2,  duration: 6.7, size: 11 },
  { left: 36, delay: 0.4,  duration: 5.5, size: 14 },
  { left: 47, delay: 1.8,  duration: 6.0, size: 10 },
  { left: 57, delay: 0.9,  duration: 5.9, size: 13 },
  { left: 66, delay: 2.6,  duration: 6.4, size: 11 },
  { left: 75, delay: 0.5,  duration: 5.3, size: 15 },
  { left: 84, delay: 1.2,  duration: 6.1, size: 12 },
  { left: 92, delay: 3.1,  duration: 5.7, size: 10 },
  { left: 97, delay: 0.2,  duration: 6.6, size: 13 },
];

// ── Gallery Images ─────────────────────────────────────────────────────────────
const GALLERY_IMAGES = [
  { id: 1, src: "/images/gallery-1.png", alt: "Couple moment 1" },
  { id: 2, src: "/images/gallery-2.png", alt: "Couple moment 2" },
  { id: 3, src: "/images/gallery-3.png", alt: "Couple moment 3" },
  { id: 4, src: "/images/gallery-4.png", alt: "Couple moment 4" },
];

// ── Thumbnail Card ─────────────────────────────────────────────────────────────
function ThumbnailCard({
  img,
  isActive,
  index,
  onClick,
  trigger,
}: {
  img: typeof GALLERY_IMAGES[0];
  isActive: boolean;
  index: number;
  onClick: () => void;
  trigger: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.88 }}
      animate={trigger ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{
        duration: 0.65,
        delay: 0.5 + index * 0.12,
        ease: [0.34, 1.2, 0.64, 1],
      }}
      whileHover={{ scale: 1.04, y: -4 }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      style={{
        flex: "1 1 0",
        aspectRatio: "3/4",
        borderRadius: "clamp(8px,1.5vw,14px)",
        overflow: "hidden",
        cursor: "pointer",
        position: "relative",
        border: isActive
          ? "2.5px solid #C9A84C"
          : "2px solid rgba(201,168,76,0.35)",
        boxShadow: isActive
          ? "0 0 0 3px rgba(201,168,76,0.3), 0 8px 28px rgba(139,26,60,0.25)"
          : "0 4px 16px rgba(0,0,0,0.15)",
        transition: "border 0.3s, box-shadow 0.3s",
        background: "#f5e6d0",
      }}
    >
      {/* Gold corner ornaments */}
      {["tl","tr","bl","br"].map((c) => (
        <div
          key={c}
          style={{
            position: "absolute",
            width: "12px",
            height: "12px",
            zIndex: 4,
            ...(c.includes("t") ? { top: "4px" } : { bottom: "4px" }),
            ...(c.includes("l") ? { left: "4px" } : { right: "4px" }),
            borderTop: c.includes("t") ? "1.5px solid #C9A84C" : "none",
            borderBottom: c.includes("b") ? "1.5px solid #C9A84C" : "none",
            borderLeft: c.includes("l") ? "1.5px solid #C9A84C" : "none",
            borderRight: c.includes("r") ? "1.5px solid #C9A84C" : "none",
          }}
        />
      ))}

      <img
        src={img.src}
        alt={img.alt}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "center top",
          display: "block",
          transition: "transform 0.4s ease",
        }}
        onError={(e) => {
          const el = e.target as HTMLImageElement;
          el.style.background = "linear-gradient(135deg,#f5c6d0,#fde8ec)";
          el.src = "";
        }}
      />

      {/* Active gold shimmer overlay */}
      {isActive && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(135deg, rgba(201,168,76,0.18) 0%, transparent 60%)",
            pointerEvents: "none",
            zIndex: 3,
          }}
        />
      )}

      {/* Hover dark overlay */}
      {!isActive && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "rgba(26,10,14,0.0)",
            transition: "background 0.3s",
            zIndex: 2,
          }}
        />
      )}
    </motion.div>
  );
}

// ── Main OurMoments ────────────────────────────────────────────────────────────
export default function OurMoments({
  onNext,
  onNavigate,
  currentStage = "gallery",
}: OurMomentsProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [pageReady, setPageReady] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-40px" });
  const stripInView = useInView(stripRef, { once: true, margin: "-40px" });

  useEffect(() => {
    if (isInView) {
      const t = setTimeout(() => setPageReady(true), 300);
      return () => clearTimeout(t);
    }
  }, [isInView]);

  const handleNavigate = (stage: AppStage) => {
    if (onNavigate) onNavigate(stage);
    else if (stage === "ending") onNext();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      style={{
        minHeight: "100vh",
        background: "#F5E6D0",
        overflowX: "hidden",
        position: "relative",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* ── Navbar ── */}
      <Navbar active={currentStage} onNavigate={handleNavigate} />

      {/* ══════════════════════════════════════════
          MAIN SECTION — arch background full page
      ══════════════════════════════════════════ */}
      <section
        ref={sectionRef}
        style={{
          position: "relative",
          width: "100%",
          flex: 1,
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
          minHeight: "100svh",
        }}
      >
        {/* ── Full page arch background image ── */}
        <motion.div
          initial={{ scale: 1.05, opacity: 0 }}
          animate={{ scale: 1.0, opacity: 1 }}
          transition={{ duration: 1.8, ease: "easeOut" }}
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 0,
          }}
        >
          <img
            src="/images/gallery-bg.png"
            alt="Arch background"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "50% 40%",
              display: "block",
            }}
            onError={(e) => {
              const el = e.target as HTMLImageElement;
              el.style.background =
                "linear-gradient(135deg,#F5E6D0 0%,#EDD5B0 50%,#F0E0C0 100%)";
              el.src = "";
            }}
          />
          {/* Very light warm overlay to keep text readable */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(to bottom, rgba(245,230,208,0.08) 0%, rgba(245,230,208,0.0) 40%, rgba(245,230,208,0.55) 100%)",
              pointerEvents: "none",
            }}
          />
        </motion.div>

        {/* ── Falling petals ── */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            overflow: "hidden",
            zIndex: 2,
            pointerEvents: "none",
          }}
        >
          {PETALS.map((p, i) => (
            <FallingPetal key={i} {...p} />
          ))}
        </div>

        {/* ══ HEADER TEXT — inside arch top area ══ */}
        <div
          style={{
            position: "relative",
            zIndex: 10,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            paddingTop: "clamp(80px,13vw,104px)",
            gap: "clamp(4px,1vw,8px)",
          }}
        >
          {/* Top lotus ornament with horizontal lines */}
          <motion.div
            initial={{ opacity: 0, scaleX: 0.3 }}
            animate={pageReady ? { opacity: 1, scaleX: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            <div
              style={{
                width: "clamp(20px,4vw,40px)",
                height: "1px",
                background: "linear-gradient(to right, transparent, #C9A84C)",
              }}
            />
            <span style={{ fontSize: "clamp(14px,2.2vw,20px)" }}>🪷</span>
            <div
              style={{
                width: "clamp(20px,4vw,40px)",
                height: "1px",
                background: "linear-gradient(to left, transparent, #C9A84C)",
              }}
            />
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, scale: 0.78, rotate: -2 }}
            animate={pageReady ? { opacity: 1, scale: 1, rotate: 0 } : {}}
            transition={{
              duration: 1.05,
              delay: 0.4,
              ease: [0.34, 1.3, 0.64, 1],
            }}
            style={{
              fontFamily: "'Great Vibes', cursive",
              fontSize: "clamp(46px,8.5vw,88px)",
              color: "#8B1A3C",
              lineHeight: 1.0,
              textAlign: "center",
              textShadow: "0 2px 16px rgba(139,26,60,0.12)",
              margin: 0,
            }}
          >
            Our Moments
          </motion.h1>

          {/* Heart divider */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={pageReady ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.85 }}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            <div
              style={{
                width: "clamp(16px,3.5vw,36px)",
                height: "1px",
                background: "linear-gradient(to right, transparent, #C9A84C)",
              }}
            />
            <span style={{ fontSize: "10px", color: "#8B1A3C" }}>♥</span>
            <div
              style={{
                width: "clamp(16px,3.5vw,36px)",
                height: "1px",
                background: "linear-gradient(to left, transparent, #C9A84C)",
              }}
            />
          </motion.div>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={pageReady ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 1.0 }}
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontStyle: "italic",
              fontSize: "clamp(14px,2.2vw,18px)",
              color: "#5C3D2E",
              textAlign: "center",
              lineHeight: 1.65,
              margin: 0,
            }}
          >
            A glimpse of our love, our laughter,
            <br />
            and our forever.
          </motion.p>

          {/* Bottom lotus */}
          <motion.div
            initial={{ opacity: 0, scale: 0.4 }}
            animate={pageReady ? { opacity: 1, scale: 1 } : {}}
            transition={{
              duration: 0.5,
              delay: 1.2,
              ease: [0.34, 1.56, 0.64, 1],
            }}
          >
            <span style={{ fontSize: "clamp(14px,2.2vw,20px)" }}>🪷</span>
          </motion.div>
        </div>

        {/* ══ MAIN FEATURED PHOTO — inside arch center ══ */}
        <div
          style={{
            position: "relative",
            zIndex: 10,
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "clamp(8px,2vw,20px) clamp(16px,5vw,60px)",
            paddingBottom: "clamp(4px,1vw,8px)",
          }}
        >
          {/* Main photo frame */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={pageReady ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.8 }}
            style={{
              position: "relative",
              width: "clamp(220px,52vw,520px)",
              aspectRatio: "3/4",
              borderRadius: "clamp(4px,1vw,8px)",
              overflow: "hidden",
              border: "2px solid rgba(201,168,76,0.5)",
              boxShadow:
                "0 16px 60px rgba(139,26,60,0.18), 0 6px 20px rgba(0,0,0,0.12)",
            }}
          >
            {/* Gold inner border */}
            <div
              style={{
                position: "absolute",
                inset: "6px",
                border: "1px solid rgba(201,168,76,0.3)",
                borderRadius: "4px",
                zIndex: 4,
                pointerEvents: "none",
              }}
            />

            {/* Gold corner ornaments on main photo */}
            {["tl","tr","bl","br"].map((c) => (
              <div
                key={c}
                style={{
                  position: "absolute",
                  width: "20px",
                  height: "20px",
                  zIndex: 5,
                  ...(c.includes("t") ? { top: "8px" } : { bottom: "8px" }),
                  ...(c.includes("l") ? { left: "8px" } : { right: "8px" }),
                  borderTop: c.includes("t") ? "2px solid #C9A84C" : "none",
                  borderBottom: c.includes("b") ? "2px solid #C9A84C" : "none",
                  borderLeft: c.includes("l") ? "2px solid #C9A84C" : "none",
                  borderRight: c.includes("r") ? "2px solid #C9A84C" : "none",
                }}
              />
            ))}

            {/* Crossfade images */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`main-${activeIndex}`}
                initial={{ opacity: 0, y: 40, scale: 1.04 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{
                  duration: 0.7,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{ width: "100%", height: "100%", position: "absolute", inset: 0 }}
              >
                <img
                  src={GALLERY_IMAGES[activeIndex].src}
                  alt={GALLERY_IMAGES[activeIndex].alt}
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
                      "linear-gradient(135deg,#f5c6d0,#fde8ec)";
                    el.src = "";
                  }}
                />
                {/* Bottom warm gradient */}
                <div
                  style={{
                    position: "absolute",
                    bottom: 0,
                    left: 0,
                    right: 0,
                    height: "25%",
                    background:
                      "linear-gradient(to top, rgba(245,230,208,0.35), transparent)",
                    pointerEvents: "none",
                    zIndex: 2,
                  }}
                />
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>

        {/* ══ THUMBNAIL STRIP ══ */}
        <div
          ref={stripRef}
          style={{
            position: "relative",
            zIndex: 10,
            padding: "clamp(8px,1.5vw,14px) clamp(12px,3vw,32px) clamp(12px,2vw,20px)",
          }}
        >
          {/* Strip background panel — cream parchment */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={stripInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            style={{
              background: "rgba(253,246,236,0.88)",
              backdropFilter: "blur(8px)",
              WebkitBackdropFilter: "blur(8px)",
              border: "1.5px solid rgba(201,168,76,0.45)",
              borderRadius: "clamp(6px,1.2vw,12px)",
              padding: "clamp(10px,2vw,18px) clamp(14px,2.5vw,24px)",
              position: "relative",
              overflow: "hidden",
            }}
          >
            {/* Inner border */}
            <div
              style={{
                position: "absolute",
                inset: "5px",
                border: "1px solid rgba(201,168,76,0.2)",
                borderRadius: "8px",
                pointerEvents: "none",
              }}
            />

            {/* Top lotus ornament */}
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                marginBottom: "clamp(6px,1.2vw,10px)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <div
                  style={{
                    width: "clamp(24px,5vw,50px)",
                    height: "1px",
                    background: "linear-gradient(to right, transparent, #C9A84C)",
                  }}
                />
                <span style={{ fontSize: "12px" }}>🪷</span>
                <div
                  style={{
                    width: "clamp(24px,5vw,50px)",
                    height: "1px",
                    background: "linear-gradient(to left, transparent, #C9A84C)",
                  }}
                />
              </div>
            </div>

            {/* Thumbnail grid */}
            <div
              style={{
                display: "flex",
                gap: "clamp(8px,1.5vw,14px)",
                justifyContent: "center",
                alignItems: "stretch",
              }}
            >
              {GALLERY_IMAGES.map((img, i) => (
                <ThumbnailCard
                  key={img.id}
                  img={img}
                  isActive={activeIndex === i}
                  index={i}
                  onClick={() => setActiveIndex(i)}
                  trigger={stripInView}
                />
              ))}
            </div>

            {/* Bottom lotus ornament */}
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                marginTop: "clamp(6px,1.2vw,10px)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <div
                  style={{
                    width: "clamp(24px,5vw,50px)",
                    height: "1px",
                    background: "linear-gradient(to right, transparent, #C9A84C)",
                  }}
                />
                <span style={{ fontSize: "10px", color: "#8B1A3C" }}>♥</span>
                <div
                  style={{
                    width: "clamp(24px,5vw,50px)",
                    height: "1px",
                    background: "linear-gradient(to left, transparent, #C9A84C)",
                  }}
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ══ NEXT BUTTON ══ */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
        style={{
          display: "flex",
          justifyContent: "center",
          padding: "clamp(16px,3vw,28px) 0 clamp(28px,5vw,48px)",
          background: "#F5E6D0",
          position: "relative",
          zIndex: 10,
        }}
      >
        <motion.button
          whileHover={{ scale: 1.04, background: "#6B0F2A" }}
          whileTap={{ scale: 0.97 }}
          onClick={() => handleNavigate("ending")}
          style={{
            background: "#8B1A3C",
            border: "none",
            color: "white",
            fontFamily: "'Cinzel', serif",
            fontSize: "clamp(9px,1.5vw,12px)",
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            padding: "clamp(14px,2.5vw,18px) clamp(32px,6vw,60px)",
            borderRadius: "50px",
            cursor: "pointer",
            display: "inline-flex",
            alignItems: "center",
            gap: "10px",
            boxShadow: "0 6px 28px rgba(139,26,60,0.32)",
            transition: "background 0.3s",
          }}
        >
          Next — Our Memories
          <span style={{ fontSize: "16px" }}>→</span>
        </motion.button>
      </motion.div>

      {/* ── Responsive styles ── */}
      <style>{`
        @media (max-width: 600px) {
          /* thumbnails min size on very small screens */
        }
      `}</style>
    </motion.div>
  );
}
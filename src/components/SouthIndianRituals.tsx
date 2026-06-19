"use client";

import { useRef, useState, useEffect } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { AppStage } from "@/app/page";
import Navbar from "@/components/Navbar";

interface SouthIndianRitualsProps {
  onNext: () => void;
  onNavigate?: (stage: AppStage) => void;
  currentStage?: AppStage;
}

// ── Typewriter Hook ───────────────────────────────────────────────────────────
function useTypewriter(text: string, trigger: boolean, delay: number = 0) {
  const [displayed, setDisplayed] = useState("");
  const hasRun = useRef(false);

  useEffect(() => {
    if (!trigger) {
      setDisplayed("");
      hasRun.current = false;
      return;
    }
    if (hasRun.current) return;
    hasRun.current = true;
    let i = 0;
    const timeout = setTimeout(() => {
      const interval = setInterval(() => {
        i++;
        setDisplayed(text.slice(0, i));
        if (i >= text.length) clearInterval(interval);
      }, 38);
      return () => clearInterval(interval);
    }, delay * 1000);
    return () => clearTimeout(timeout);
  }, [trigger, text, delay]);

  return displayed;
}

// ── Underline Draw Animation ──────────────────────────────────────────────────
function DrawUnderline({ trigger, delay }: { trigger: boolean; delay: number }) {
  return (
    <motion.div
      initial={{ scaleX: 0, opacity: 0 }}
      animate={trigger ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      style={{
        transformOrigin: "left center",
        height: "1.5px",
        background: "linear-gradient(to right, #C9A84C, rgba(201,168,76,0.3))",
        width: "clamp(40px,8vw,80px)",
        marginTop: "4px",
        marginBottom: "10px",
      }}
    />
  );
}

// ── Section Heading with underline ───────────────────────────────────────────
function RitualHeading({
  text,
  trigger,
  delay,
}: {
  text: string;
  trigger: boolean;
  delay: number;
}) {
  return (
    <div style={{ marginBottom: "4px" }}>
      <motion.h4
        initial={{ opacity: 0, y: 8 }}
        animate={trigger ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
        transition={{ duration: 0.5, delay }}
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontStyle: "italic",
          fontSize: "clamp(16px,2.5vw,22px)",
          color: "#8B1A3C",
          fontWeight: 500,
          lineHeight: 1.2,
        }}
      >
        {text}
      </motion.h4>
      <DrawUnderline trigger={trigger} delay={delay + 0.15} />
      {/* Small pink lotus below underline */}
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={trigger ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
        transition={{
          duration: 0.4,
          delay: delay + 0.35,
          ease: [0.34, 1.56, 0.64, 1],
        }}
        style={{ marginBottom: "8px" }}
      >
        <span style={{ fontSize: "12px", color: "#8B1A3C" }}>❧</span>
      </motion.div>
    </div>
  );
}

// ── Ritual Selector Card ──────────────────────────────────────────────────────
const RITUAL_ICONS = ["🚶", "🍯", "📿", "👣"];

interface SelectorCardProps {
  ritual: RitualData;
  index: number;
  isActive: boolean;
  onClick: () => void;
  trigger: boolean;
}

function SelectorCard({
  ritual,
  index,
  isActive,
  onClick,
  trigger,
}: SelectorCardProps) {
  const staggerDelay = index * 0.35;

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        flex: "1 1 clamp(80px,15vw,160px)",
        maxWidth: "clamp(100px,18vw,170px)",
        cursor: "pointer",
      }}
      onClick={onClick}
    >
      {/* Hanging chain */}
      <motion.div
        initial={{ scaleY: 0, opacity: 0 }}
        animate={trigger ? { scaleY: 1, opacity: 1 } : { scaleY: 0, opacity: 0 }}
        transition={{
          duration: 0.5,
          delay: staggerDelay,
          ease: "easeIn",
        }}
        style={{
          transformOrigin: "top center",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "2px",
          height: "clamp(28px,4vw,40px)",
        }}
      >
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            style={{
              width: i % 2 === 0 ? "5px" : "8px",
              height: "4px",
              borderRadius: "50%",
              border: "1px solid #C9A84C",
              background:
                i % 2 === 0
                  ? "linear-gradient(135deg,#E8D5A3,#C9A84C)"
                  : "linear-gradient(135deg,#C9A84C,#E8D5A3)",
            }}
          />
        ))}
      </motion.div>

      {/* Card drops down */}
      <motion.div
        initial={{ y: -60, opacity: 0 }}
        animate={trigger ? { y: 0, opacity: 1 } : { y: -60, opacity: 0 }}
        transition={{
          duration: 0.8,
          delay: staggerDelay + 0.45,
          ease: [0.34, 1.4, 0.64, 1],
        }}
        style={{
          width: "100%",
          padding: "clamp(10px,2vw,16px) clamp(8px,1.5vw,12px)",
          background: isActive
            ? "linear-gradient(135deg,#8B1A3C,#6B0F2A)"
            : "linear-gradient(135deg,#FDF6EC,#F9F0E0)",
          border: isActive
            ? "2px solid #C9A84C"
            : "1.5px solid rgba(201,168,76,0.5)",
          borderRadius: "clamp(8px,1.5vw,14px) clamp(8px,1.5vw,14px) clamp(4px,1vw,8px) clamp(4px,1vw,8px)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "8px",
          boxShadow: isActive
            ? "0 8px 28px rgba(139,26,60,0.35)"
            : "0 4px 16px rgba(0,0,0,0.10)",
          transition: "all 0.35s ease",
          position: "relative",
        }}
      >
        {/* Inner border */}
        <div
          style={{
            position: "absolute",
            inset: "5px",
            border: `1px solid ${isActive ? "rgba(201,168,76,0.4)" : "rgba(201,168,76,0.2)"}`,
            borderRadius: "clamp(6px,1.2vw,10px)",
            pointerEvents: "none",
          }}
        />

        {/* Icon circle */}
        <div
          style={{
            width: "clamp(44px,8vw,70px)",
            height: "clamp(44px,8vw,70px)",
            borderRadius: "50%",
            background: isActive
              ? "rgba(255,255,255,0.12)"
              : "#8B1A3C",
            border: "1.5px solid #C9A84C",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "clamp(18px,3vw,26px)",
          }}
        >
          {RITUAL_ICONS[index]}
        </div>

        {/* Lotus below icon */}
        <span style={{ fontSize: "clamp(8px,1.2vw,12px)", opacity: 0.7 }}>🪷</span>

        {/* Name */}
        <p
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(10px,1.6vw,14px)",
            color: isActive ? "rgba(232,213,163,0.95)" : "#2C1810",
            textAlign: "center",
            lineHeight: 1.35,
            fontWeight: 600,
          }}
        >
          {ritual.name}
        </p>
      </motion.div>

      {/* Number badge pops in */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={
          trigger ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }
        }
        transition={{
          duration: 0.45,
          delay: staggerDelay + 1.1,
          ease: [0.34, 1.8, 0.64, 1],
        }}
        style={{
          marginTop: "8px",
          width: "clamp(20px,3vw,28px)",
          height: "clamp(20px,3vw,28px)",
          borderRadius: "50%",
          background: "#8B1A3C",
          border: "1.5px solid #C9A84C",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <span
          style={{
            fontFamily: "'Cinzel', serif",
            fontSize: "clamp(8px,1.2vw,11px)",
            color: "white",
            fontWeight: 600,
          }}
        >
          {ritual.id}
        </span>
      </motion.div>
    </div>
  );
}

// ── Ritual Detail Panel ───────────────────────────────────────────────────────
interface RitualData {
  id: string;
  name: string;
  icon: string;
  meaning: string;
  importance: string;
  quote: string;
  image: string;
}

function RitualDetailPanel({
  ritual,
  isVisible,
}: {
  ritual: RitualData;
  isVisible: boolean;
}) {
  const [panelReady, setPanelReady] = useState(false);
  const typed = useTypewriter(ritual.quote, panelReady, 1.8);

  useEffect(() => {
    if (isVisible) {
      // Short delay so slide-up animation starts first
      const t = setTimeout(() => setPanelReady(true), 400);
      return () => clearTimeout(t);
    } else {
      setPanelReady(false);
    }
  }, [isVisible, ritual.id]);

  const photoDelay = 0.3;
  const textDelay = 0.75;

  return (
    <motion.div
      initial={{ y: 80, opacity: 0 }}
      animate={isVisible ? { y: 0, opacity: 1 } : { y: 80, opacity: 0 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      style={{
        background: "rgba(253,246,236,0.97)",
        border: "1.5px solid rgba(201,168,76,0.5)",
        borderRadius: "6px",
        overflow: "hidden",
        boxShadow:
          "0 12px 48px rgba(139,26,60,0.12), 0 4px 16px rgba(0,0,0,0.06)",
        position: "relative",
      }}
    >
      {/* Inner border */}
      <div
        style={{
          position: "absolute",
          inset: "6px",
          border: "1px solid rgba(201,168,76,0.25)",
          borderRadius: "4px",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      {/* Panel header */}
      <div
        style={{
          borderBottom: "1px solid rgba(201,168,76,0.3)",
          padding: "clamp(12px,2vw,18px) clamp(16px,3vw,28px)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "12px",
          background: "rgba(245,230,208,0.5)",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Left floral */}
        <span style={{ fontSize: "clamp(16px,2.5vw,22px)", opacity: 0.6 }}>🌸</span>

        <motion.h3
          initial={{ opacity: 0, y: -8 }}
          animate={panelReady ? { opacity: 1, y: 0 } : { opacity: 0, y: -8 }}
          transition={{ duration: 0.5 }}
          style={{
            fontFamily: "'Cinzel', serif",
            fontSize: "clamp(13px,2.2vw,18px)",
            color: "#2C1810",
            letterSpacing: "0.12em",
            fontWeight: 600,
            textAlign: "center",
          }}
        >
          {ritual.id}. {ritual.name}
        </motion.h3>

        {/* Right floral */}
        <span style={{ fontSize: "clamp(16px,2.5vw,22px)", opacity: 0.6 }}>🌸</span>
      </div>

      {/* Panel body */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "0",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* LEFT: Photo */}
        <motion.div
          initial={{ x: -60, opacity: 0 }}
          animate={
            panelReady ? { x: 0, opacity: 1 } : { x: -60, opacity: 0 }
          }
          transition={{
            duration: 0.8,
            delay: photoDelay,
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{
            flex: "0 0 clamp(160px,38%,340px)",
            minHeight: "clamp(260px,38vw,420px)",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <img
            src={ritual.image}
            alt={ritual.name}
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
          {/* Warm overlay on photo edges */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(to right, transparent 70%, rgba(253,246,236,0.6) 100%)",
              pointerEvents: "none",
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(to bottom, transparent 70%, rgba(253,246,236,0.4) 100%)",
              pointerEvents: "none",
            }}
          />
        </motion.div>

        {/* RIGHT: Text content */}
        <motion.div
          initial={{ x: 60, opacity: 0 }}
          animate={
            panelReady ? { x: 0, opacity: 1 } : { x: 60, opacity: 0 }
          }
          transition={{
            duration: 0.8,
            delay: textDelay,
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{
            flex: "1 1 clamp(200px,50%,400px)",
            padding: "clamp(16px,3vw,32px) clamp(16px,3vw,32px)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: "clamp(10px,2vw,16px)",
            position: "relative",
          }}
        >
          {/* Floral top-right corner */}
          <div
            style={{
              position: "absolute",
              top: "8px",
              right: "8px",
              fontSize: "clamp(20px,3.5vw,32px)",
              opacity: 0.35,
              pointerEvents: "none",
            }}
          >
            🌸
          </div>

          {/* Meaning section */}
          <div>
            <RitualHeading
              text="Meaning"
              trigger={panelReady}
              delay={0.05}
            />
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={
                panelReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }
              }
              transition={{ duration: 0.6, delay: 0.35 }}
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "clamp(12px,1.8vw,14px)",
                color: "#5C3D2E",
                lineHeight: 1.85,
              }}
            >
              {ritual.meaning}
            </motion.p>
          </div>

          {/* Importance section */}
          <div>
            <RitualHeading
              text="Importance"
              trigger={panelReady}
              delay={0.55}
            />
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={
                panelReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }
              }
              transition={{ duration: 0.6, delay: 0.85 }}
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "clamp(12px,1.8vw,14px)",
                color: "#5C3D2E",
                lineHeight: 1.85,
              }}
            >
              {ritual.importance}
            </motion.p>
          </div>

          {/* Heart divider */}
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            animate={
              panelReady
                ? { opacity: 1, scaleX: 1 }
                : { opacity: 0, scaleX: 0 }
            }
            transition={{ duration: 0.5, delay: 1.4 }}
            style={{
              transformOrigin: "left center",
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            <div
              style={{
                width: "clamp(20px,4vw,40px)",
                height: "1px",
                background:
                  "linear-gradient(to right, transparent, #C9A84C)",
              }}
            />
            <span style={{ fontSize: "10px", color: "#8B1A3C" }}>♥</span>
            <div
              style={{
                width: "clamp(20px,4vw,40px)",
                height: "1px",
                background:
                  "linear-gradient(to left, transparent, #C9A84C)",
              }}
            />
          </motion.div>

          {/* Quote — typewriter */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={panelReady ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.4, delay: 1.6 }}
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontStyle: "italic",
              fontSize: "clamp(12px,1.8vw,15px)",
              color: "#8B1A3C",
              lineHeight: 1.6,
            }}
          >
            {typed}
            {typed.length < ritual.quote.length && panelReady && (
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
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
}

// ── Ritual data ───────────────────────────────────────────────────────────────
const RITUALS_DATA: RitualData[] = [
  {
    id: "01",
    name: "Kashi Yatra",
    icon: "🚶",
    meaning:
      "The groom pretends to renounce worldly life and embark on a spiritual journey to Kashi (Varanasi) in search of moksha (liberation). The bride's family convinces him to return, reminding him of his responsibilities and the joy of married life.",
    importance:
      "It symbolizes the transition of the groom from a carefree life to a responsible one. It is a beautiful blend of humor, tradition, and values, emphasizing the importance of family and companionship in life.",
    quote: '"A playful start to a lifetime of togetherness."',
    image: "/images/ritual-kashi.png",
  },
  {
    id: "02",
    name: "Jeelakarra Bellam",
    icon: "🍯",
    meaning:
      "Cumin seeds and jaggery are tied together by the couple, symbolizing the union of two souls. This ritual binds the couple in a bond of love and commitment under the blessings of elders.",
    importance:
      "It represents the inseparable bond between husband and wife. The cumin's bitterness and jaggery's sweetness together represent the beautiful balance of life shared together.",
    quote: '"Together in every taste of life."',
    image: "/images/jeelakar-ritual.png",
  },
  {
    id: "03",
    name: "Mangalsutra Dharana",
    icon: "📿",
    meaning:
      "The groom ties the sacred Mangalsutra around the bride's neck, chanting sacred mantras. This is the most sacred and emotionally charged moment of the entire wedding ceremony.",
    importance:
      "The Mangalsutra is a symbol of the eternal bond between husband and wife. It signifies love, commitment, and the beautiful beginning of a new life journey together.",
    quote: '"A sacred thread that ties two hearts forever."',
    image: "/images/ritual-kashi.png",
  },
  {
    id: "04",
    name: "Saptapadi",
    icon: "👣",
    meaning:
      "The couple takes seven steps together around the sacred fire, each step representing a vow they make to each other for their life together in perfect harmony.",
    importance:
      "The seven steps symbolize seven vows of love, commitment, prosperity, happiness, progeny, health, and friendship. It is the most binding part of the Hindu wedding ceremony.",
    quote: '"Seven steps, seven vows, one lifetime."',
    image: "/images/ritual-kashi.png",
  },
];

// ── Main SouthIndianRituals ───────────────────────────────────────────────────
export default function SouthIndianRituals({
  onNext,
  onNavigate,
  currentStage = "rituals",
}: SouthIndianRitualsProps) {
  const [activeRitual, setActiveRitual] = useState<number>(0);
  const [showPanel, setShowPanel] = useState(false);
  const selectorRef = useRef<HTMLDivElement>(null);
  const selectorInView = useInView(selectorRef, { once: true, margin: "-60px" });

  // Show panel once selectors have animated in
  useEffect(() => {
    if (selectorInView) {
      const t = setTimeout(() => setShowPanel(true), 1800);
      return () => clearTimeout(t);
    }
  }, [selectorInView]);

  const handleRitualClick = (index: number) => {
    if (index === activeRitual) return;
    setShowPanel(false);
    setActiveRitual(index);
    setTimeout(() => setShowPanel(true), 120);
  };

  const handleNavigate = (stage: AppStage) => {
    if (onNavigate) onNavigate(stage);
    else if (stage === "gallery") onNext();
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

  backgroundImage: "url('/images/rituals-bg.png')",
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
          background:"transparent",
        }}
      >
        {/* Ken Burns background */}
        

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
            transition={{
              duration: 0.9,
              delay: 0.5,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{
              fontFamily: "'Great Vibes', cursive",
              fontSize: "clamp(38px,7vw,72px)",
              color: "#8B1A3C",
              lineHeight: 1,
              textAlign: "center",
            }}
          >
            South Indian Rituals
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
              fontSize: "clamp(12px,1.8vw,16px)",
              color: "#5C3D2E",
              textAlign: "center",
              lineHeight: 1.7,
            }}
          >
            Every ritual is a promise, every moment is a blessing.
            <br />
            Here's a glimpse of our beautiful traditions.
          </motion.p>
        </div>
      </section>

      {/* ── RITUAL SELECTOR CARDS ── */}
      <section
        style={{
          padding:
            "clamp(28px,5vw,52px) clamp(16px,5vw,60px) clamp(20px,3vw,32px)",
          maxWidth: "960px",
          margin: "0 auto",
          width: "100%",
        }}
      >
        <div
          ref={selectorRef}
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "clamp(12px,3vw,32px)",
            flexWrap: "wrap",
            alignItems: "flex-end",
          }}
        >
          {RITUALS_DATA.map((ritual, index) => (
            <SelectorCard
              key={ritual.id}
              ritual={ritual}
              index={index}
              isActive={activeRitual === index}
              onClick={() => handleRitualClick(index)}
              trigger={selectorInView}
            />
          ))}
        </div>

        {/* Instruction text */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={selectorInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6, delay: 1.8 }}
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontStyle: "italic",
            fontSize: "clamp(11px,1.6vw,13px)",
            color: "#5C3D2E",
            textAlign: "center",
            marginTop: "clamp(14px,2.5vw,24px)",
            opacity: 0.75,
          }}
        >
          Click on each ritual to know more about our beautiful traditions.
        </motion.p>

        {/* Lotus divider */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0.4 }}
          animate={selectorInView ? { opacity: 1, scaleX: 1 } : {}}
          transition={{ duration: 0.7, delay: 2.0 }}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            justifyContent: "center",
            margin: "clamp(14px,2.5vw,22px) 0",
          }}
        >
          <div
            style={{
              width: "clamp(40px,8vw,80px)",
              height: "1px",
              background: "linear-gradient(to right, transparent, #C9A84C)",
            }}
          />
          <span style={{ fontSize: "16px" }}>🪷</span>
          <div
            style={{
              width: "clamp(40px,8vw,80px)",
              height: "1px",
              background: "linear-gradient(to left, transparent, #C9A84C)",
            }}
          />
        </motion.div>
      </section>

      {/* ── RITUAL DETAIL PANEL ── */}
      <section
        style={{
          padding:
            "0 clamp(16px,5vw,60px) clamp(16px,3vw,32px)",
          maxWidth: "960px",
          margin: "0 auto",
          width: "100%",
        }}
      >
        <AnimatePresence mode="wait">
          {showPanel && (
            <motion.div
              key={`panel-${activeRitual}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <RitualDetailPanel
                ritual={RITUALS_DATA[activeRitual]}
                isVisible={showPanel}
              />
            </motion.div>
          )}
        </AnimatePresence>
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
          padding:
            "clamp(28px,5vw,48px) 0 clamp(40px,6vw,72px)",
        }}
      >
        <motion.button
          whileHover={{ scale: 1.04, background: "#6B0F2A" }}
          whileTap={{ scale: 0.97 }}
          onClick={() => handleNavigate("gallery")}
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
          Next — Our Memories
          <span style={{ fontSize: "16px" }}>→</span>
        </motion.button>
      </motion.div>
    </motion.div>
  );
}
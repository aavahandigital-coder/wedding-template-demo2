"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface VideoIntroProps {
  onComplete: () => void;
}

export default function VideoIntro({ onComplete }: VideoIntroProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [showSkip, setShowSkip] = useState(false);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowSkip(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const handleEnd = () => handleExit();
    video.addEventListener("ended", handleEnd);
    return () => video.removeEventListener("ended", handleEnd);
  }, []);

  const handleExit = () => {
    if (exiting) return;
    setExiting(true);
    setTimeout(() => onComplete(), 800);
  };

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: exiting ? 0 : 1 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        background: "#000",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
      }}
    >
      {/* Video */}
      <video
        ref={videoRef}
        src="/videos/intro.mp4"
        autoPlay
        muted
        playsInline
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      />

      {/* Dark overlay — subtle */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to bottom, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0) 40%, rgba(0,0,0,0) 60%, rgba(0,0,0,0.4) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Gold decorative top border */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "4px",
          background: "linear-gradient(to right, transparent, #C9A84C, #E8D5A3, #C9A84C, transparent)",
        }}
      />

      {/* Bottom gold border */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "4px",
          background: "linear-gradient(to right, transparent, #C9A84C, #E8D5A3, #C9A84C, transparent)",
        }}
      />

      {/* Lotus watermark center */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 0.15, scale: 1 }}
        transition={{ delay: 0.5, duration: 1.5 }}
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          fontSize: "200px",
          color: "#C9A84C",
          pointerEvents: "none",
          userSelect: "none",
          lineHeight: 1,
        }}
      >
        🪷
      </motion.div>

      {/* Title text */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: exiting ? 0 : 1, y: exiting ? -20 : 0 }}
        transition={{ delay: 0.8, duration: 1 }}
        style={{
          position: "absolute",
          bottom: "80px",
          left: "50%",
          transform: "translateX(-50%)",
          textAlign: "center",
          zIndex: 10,
        }}
      >
        <p
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(14px, 3vw, 18px)",
            color: "rgba(255,255,255,0.85)",
            letterSpacing: "0.25em",
            textTransform: "uppercase",
            marginBottom: "8px",
          }}
        >
        </p>
        <p
          style={{
            fontFamily: "'Great Vibes', cursive",
            fontSize: "clamp(32px, 6vw, 52px)",
            color: "#E8D5A3",
            lineHeight: 1.2,
          }}
        >
          
        </p>
      </motion.div>

      {/* Skip button */}
      <AnimatePresence>
        {showSkip && !exiting && (
          <motion.button
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
            onClick={handleExit}
            style={{
              position: "absolute",
              top: "24px",
              right: "24px",
              background: "rgba(139,26,60,0.85)",
              border: "1px solid rgba(201,168,76,0.5)",
              color: "white",
              fontFamily: "'Cinzel', serif",
              fontSize: "11px",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              padding: "10px 22px",
              borderRadius: "50px",
              cursor: "pointer",
              backdropFilter: "blur(4px)",
              zIndex: 20,
              display: "flex",
              alignItems: "center",
              gap: "8px",
              transition: "background 0.3s",
            }}
          >
            Skip Intro
            <span style={{ fontSize: "14px" }}>›</span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Loading dots at bottom */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: exiting ? 0 : 1 }}
        transition={{ delay: 1, duration: 0.5 }}
        style={{
          position: "absolute",
          bottom: "40px",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          gap: "6px",
          alignItems: "center",
        }}
      >
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            animate={{ scale: [1, 1.4, 1], opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }}
            style={{
              width: "5px",
              height: "5px",
              borderRadius: "50%",
              background: "#E8D5A3",
            }}
          />
        ))}
      </motion.div>
    </motion.div>
  );
}
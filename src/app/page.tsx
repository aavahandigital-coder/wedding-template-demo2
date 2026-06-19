"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import VideoIntro from "@/components/VideoIntro";
import BookOpening from "@/components/BookOpening";
import HomePage from "@/components/HomePage";
import OurStory from "@/components/OurStory";
import FamilyBlessings from "@/components/FamilyBlessings";
import WeddingTimeline from "@/components/WeddingTimeline";
import SouthIndianRituals from "@/components/SouthIndianRituals";
import OurMoments from "@/components/OurMoments";
import EndingPage from "@/components/EndingPage";

export type AppStage =
  | "video"
  | "book"
  | "home"
  | "story"
  | "family"
  | "timeline"
  | "rituals"
  | "gallery"
  | "ending";

export default function Page() {
  const [stage, setStage] = useState<AppStage>("video");

  const goTo = (next: AppStage) => {
    window.scrollTo({ top: 0, behavior: "instant" });
    setStage(next);
  };

  const navProps = {
    onNavigate: goTo,
    currentStage: stage,
  };

  return (
    <AnimatePresence mode="wait">
      {stage === "video" && (
        <VideoIntro key="video" onComplete={() => goTo("book")} />
      )}
      {stage === "book" && (
        <BookOpening key="book" onEnter={() => goTo("home")} />
      )}
      {stage === "home" && (
        <HomePage key="home" onNext={() => goTo("story")} {...navProps} />
      )}
      {stage === "story" && (
        <OurStory key="story" onNext={() => goTo("family")} {...navProps} />
      )}
      {stage === "family" && (
        <FamilyBlessings key="family" onNext={() => goTo("timeline")} {...navProps} />
      )}
      {stage === "timeline" && (
        <WeddingTimeline key="timeline" onNext={() => goTo("rituals")} {...navProps} />
      )}
      {stage === "rituals" && (
        <SouthIndianRituals key="rituals" onNext={() => goTo("gallery")} {...navProps} />
      )}
      {stage === "gallery" && (
        <OurMoments key="gallery" onNext={() => goTo("ending")} {...navProps} />
      )}
      {stage === "ending" && (
        <EndingPage key="ending" onHome={() => goTo("home")} {...navProps} />
      )}
    </AnimatePresence>
  );
}
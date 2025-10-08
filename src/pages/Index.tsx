import { useRef } from "react";
import HeroSection from "@/components/HeroSection";
import CountdownSection from "@/components/CountdownSection";
import LetterSection from "@/components/LetterSection";
import GamesSection from "@/components/GamesSection";
// import MemoryGallery from "@/components/MemoryGallery";
import EndingScene from "@/components/EndingScene";

const Index = () => {
  const countdownRef = useRef<HTMLDivElement>(null);

  const scrollToCountdown = () => {
    countdownRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen">
      <HeroSection onStartClick={scrollToCountdown} />
      <div ref={countdownRef}>
        <CountdownSection />
      </div>
      <LetterSection />
      <GamesSection />
      {/* <MemoryGallery /> */}
      <EndingScene />
    </div>
  );
};

export default Index;

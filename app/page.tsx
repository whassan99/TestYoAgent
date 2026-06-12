import Hero from "@/components/Hero";
import AgentButtons from "@/components/AgentButtons";
import PromptPacks from "@/components/PromptPacks";
import Scorecard from "@/components/Scorecard";
import Ticker from "@/components/Ticker";
import Footer from "@/components/Footer";
import StickyNotesBackground from "@/components/StickyNotesBackground";

export default function Home() {
  return (
    <main className="min-h-screen relative">
      <StickyNotesBackground />
      {/* Asymmetric top-left gradient glow */}
      <div className="absolute top-0 left-0 w-[800px] h-[400px] pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_#FF5C0006_0%,_transparent_70%)]" />
      </div>
      <div className="relative z-10">
        <Hero />
        <AgentButtons />
        <Ticker />
        <PromptPacks />
        <Scorecard />
        <Footer />
      </div>
    </main>
  );
}

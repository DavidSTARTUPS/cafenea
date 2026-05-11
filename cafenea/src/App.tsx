import { Navbar } from './components/layout/Navbar';
import { Hero } from './components/sections/Hero';
import { TheCraft } from './components/sections/TheCraft';
import { AtmosphereGallery } from './components/sections/AtmosphereGallery';
import { MenuPresentation } from './components/sections/MenuPresentation';
import { SocialProof } from './components/sections/SocialProof';
import { VisitUs } from './components/sections/VisitUs';

export default function App() {
  return (
    <div className="min-h-screen bg-background text-primary selection:bg-accent/20 selection:text-primary">
      <Navbar />

      {/* Semantic main orchestrator for presentation */}
      <main className="flex-1">
        <Hero />
        <TheCraft />
        <AtmosphereGallery />
        <MenuPresentation />
        <SocialProof />
        <VisitUs />
      </main>

    </div>
  );
}

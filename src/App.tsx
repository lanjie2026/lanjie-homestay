import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import HeroSection from './sections/HeroSection';
import MarqueeSection from './sections/MarqueeSection';
import AboutSection from './sections/AboutSection';
import ServicesSection from './sections/ServicesSection';
import ProjectsSection from './sections/ProjectsSection';
import CampSection from './sections/CampSection';
import BookingSection from './sections/BookingSection';
import RoomsPage from './pages/RoomsPage';
import CampPage from './pages/CampPage';
import SoftAurora from './components/SoftAurora';

function HomePage() {
  return (
    <>
      <SoftAurora
        speed={0.4}
        scale={1.2}
        brightness={0.8}
        color1="#ff7b24"
        color2="#7621B0"
        noiseFrequency={2.0}
        noiseAmplitude={1.0}
        bandHeight={0.45}
        bandSpread={1.2}
        octaveDecay={0.08}
        layerOffset={0.3}
        colorSpeed={0.8}
        enableMouseInteraction={true}
        mouseInfluence={0.2}
      />
      <div className="relative z-[1]">
        <HeroSection />
        <MarqueeSection />
        <AboutSection />
        <ServicesSection />
        <CampSection />
        <ProjectsSection />
        <BookingSection />
      </div>
    </>
  );
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div style={{ overflowX: 'clip' }}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/rooms" element={<RoomsPage />} />
          <Route path="/camp" element={<CampPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
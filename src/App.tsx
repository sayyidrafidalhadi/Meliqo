import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import HowItWorks from './components/HowItWorks';
import Features from './components/Features';
import AudioStandard from './components/AudioStandard';
import ContentCategories from './components/ContentCategories';
import Testimonials from './components/Testimonials';
import Pricing from './components/Pricing';
import Download from './components/Download';
import FAQ from './components/FAQ';
import CTA from './components/CTA';
import Footer from './components/Footer';
import LineWaves from './components/LineWaves';

function App() {
  return (
    <div className="relative min-h-screen bg-black text-white overflow-x-hidden">
      <div className="fixed inset-0 z-0 pointer-events-none opacity-60">
        <LineWaves
          speed={0.2}
          innerLineCount={24}
          outerLineCount={28}
          warpIntensity={0.6}
          rotation={-30}
          edgeFadeWidth={0.1}
          colorCycleSpeed={0.8}
          brightness={0.06}
          color1="#ffffff"
          color2="#059669"
          color3="#10b981"
          enableMouseInteraction={true}
          mouseInfluence={1.5}
        />
      </div>
      <div className="relative z-10">
        <Navbar />
        <main className="pt-16">
          <Hero />
          <Stats />
          <HowItWorks />
          <Features />
          <AudioStandard />
          <ContentCategories />
          <Testimonials />
          <Pricing />
          <Download />
          <FAQ />
          <CTA />
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default App;

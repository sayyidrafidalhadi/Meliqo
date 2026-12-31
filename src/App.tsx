import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import HowItWorks from './components/HowItWorks';
import Features from './components/Features';
import AppShowcase from './components/AppShowcase';
import AudioStandard from './components/AudioStandard';
import ContentCategories from './components/ContentCategories';
import Testimonials from './components/Testimonials';
import Pricing from './components/Pricing';
import Download from './components/Download';
import FAQ from './components/FAQ';
import CTA from './components/CTA';
import Footer from './components/Footer';
import DownloadCautionProvider from './components/DownloadCaution';

function App() {
  return (
    <DownloadCautionProvider>
    <div className="relative min-h-screen bg-black text-white overflow-x-hidden">
      <div className="relative z-10">
        <Navbar />
        <main className="pt-16">
          <Hero />
          <Stats />
          <HowItWorks />
          <Features />
          <AppShowcase />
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
    </DownloadCautionProvider>
  );
}

export default App;

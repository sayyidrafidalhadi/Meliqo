import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Download, Layout, Smartphone, ChevronRight, ChevronLeft } from 'lucide-react';
import { cn } from '@/lib/utils';

// Every screenshot from the official-release capture set (public/screenshots/),
// in capture order — the slider below walks through all of them.
const screenshotTitles = [
  'Home', 'Library', 'Liked Songs', 'Downloads', 'Listen Together', 'Import Playlist', 'Podcasts',
  'Customize Home', 'Replay', 'Settings', 'Settings', 'Settings', 'Backup & About', 'Theme & Colors',
  'Text & Icons', 'Player Settings', 'Lyrics & Sing', 'Tabs & Mini Player', 'Playback Settings',
  'Sound & Quality', 'Gestures & Buttons', 'Downloads & Data', 'Recommendations & History', 'Car',
  'Speakers, TVs & Browser', 'Accounts & Sharing', 'Language & Region', 'Meliqo Rewind', 'Search',
  'Audio Search', 'Now Playing', 'Lyrics Minimized', 'Lyrics Maximized', 'Full Screen Canvas',
  'Canvas', 'Options', 'Queue',
];
const screenshots = screenshotTitles.map((title, i) => ({
  id: i + 1,
  src: `/screenshots/screenshot-${String(i + 1).padStart(2, '0')}.jpg`,
  title,
}));

export default function AppShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [50, -150]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth : scrollLeft + clientWidth;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <section id="experience" ref={containerRef} className="section-padding overflow-hidden bg-black relative">
      <div className="max-w-7xl mx-auto mb-32">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div style={{ opacity }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border-white/10 text-white text-sm font-semibold mb-6">
              <Layout className="w-4 h-4" />
              Unified Experience
            </div>
            <h2 className="text-4xl md:text-5xl font-bold font-display mb-8 leading-tight">
              A Platform Built for <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-zinc-500">Pure Listening.</span>
            </h2>
            <p className="text-zinc-400 text-lg mb-10 max-w-lg">
              Switch seamlessly between devices. Your listening journey continues wherever you are, ad-free and focused.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                { title: 'Desktop Apps', icon: Layout, desc: 'Mac · Windows · Linux — official Feb 1, 2027' },
                { title: 'Mobile & TV', icon: Smartphone, desc: 'Android out now — v1.0.0' },
              ].map((item, i) => (
                <div key={i} className="liquid-glass p-6 rounded-3xl hover:border-white/30 transition-colors group">
                  <div className="w-12 h-12 rounded-xl bg-zinc-900 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <item.icon className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="font-bold text-white mb-1">{item.title}</h4>
                  <p className="text-xs text-zinc-500">{item.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <div className="relative pt-20 lg:pt-0">
            {/* Main Desktop Preview */}
            <motion.div
              style={{ opacity }}
              className="relative z-10 w-full aspect-video rounded-2xl md:rounded-3xl border-[4px] md:border-[8px] border-zinc-900 bg-zinc-950 overflow-hidden shadow-2xl shadow-white/5"
            >
               <div className="absolute top-0 left-0 w-full h-6 md:h-8 bg-zinc-900 flex items-center px-4 gap-1.5 md:gap-2">
                  <div className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-white/25" />
                  <div className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-white/40" />
                  <div className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-white/60" />
               </div>
               <div className="pt-10 md:pt-14 p-4 md:p-8 grid grid-cols-12 gap-4 md:gap-6 h-full">
                  <div className="col-span-3 space-y-3 md:space-y-4">
                    <div className="h-3 md:h-4 bg-zinc-900 rounded w-full" />
                    <div className="h-3 md:h-4 bg-zinc-900 rounded w-4/5" />
                    <div className="h-3 md:h-4 bg-zinc-900 rounded w-3/4" />
                  </div>
                  <div className="col-span-9 space-y-4 md:space-y-6">
                    <div className="grid grid-cols-3 gap-3 md:gap-4">
                      {[1, 2, 3].map(i => (
                        <div key={i} className="aspect-square rounded-xl md:rounded-2xl bg-zinc-900" />
                      ))}
                    </div>
                    <div className="h-24 md:h-40 rounded-xl md:rounded-2xl bg-gradient-to-br from-white/10 to-transparent border border-white/5" />
                  </div>
               </div>
            </motion.div>

            {/* Floating Mobile Preview 1 */}
            <motion.div
              style={{ y: y1 }}
              className="absolute -bottom-12 -right-4 md:-right-12 z-20 w-32 md:w-56 aspect-[9/19] rounded-[24px] md:rounded-[40px] border-[3px] md:border-[6px] border-zinc-900 bg-black shadow-2xl overflow-hidden"
            >
              <img src="/screenshots/screenshot-01.jpg" alt="Meliqo mobile app home screen showing curated music recommendations" loading="lazy" className="w-full h-full object-cover" />
            </motion.div>
            
            {/* Floating Mobile Preview 2 */}
            <motion.div
              style={{ y: y2 }}
              className="absolute -top-8 -left-4 md:-left-12 z-0 w-28 md:w-48 aspect-[9/19] rounded-[20px] md:rounded-[36px] border-[3px] md:border-[6px] border-zinc-900 bg-black shadow-2xl overflow-hidden opacity-40 grayscale group-hover:grayscale-0 transition-all"
            >
              <img src="/screenshots/screenshot-02.jpg" alt="Meliqo library screen showing saved playlists and favorites" loading="lazy" className="w-full h-full object-cover" />
            </motion.div>
          </div>
        </div>
      </div>

      {/* Horizontal Screenshots Slider */}
      <div className="relative mt-20">
        <div className="max-w-7xl mx-auto px-6 mb-12 flex items-center justify-between">
          <div>
            <h3 className="text-2xl font-bold text-white mb-2">Explore the Interface</h3>
            <p className="text-zinc-500 text-sm">Designed for clarity and focused listening.</p>
          </div>
          <div className="flex gap-2">
            <button 
              onClick={() => scroll('left')}
              className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 hover:border-white/20 transition-all active:scale-95"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button 
              onClick={() => scroll('right')}
              className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 hover:border-white/20 transition-all active:scale-95"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div 
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto px-6 md:px-[calc((100vw-80rem)/2+1.5rem)] pb-12 no-scrollbar snap-x snap-mandatory"
        >
          {screenshots.map((ss) => (
            <motion.div
              key={ss.id}
              whileHover={{ y: -10 }}
              className="relative flex-none w-64 md:w-72 snap-center group"
            >
              <div className="aspect-[9/19] rounded-[32px] border-[6px] border-zinc-900 overflow-hidden shadow-2xl mb-6 bg-zinc-900">
                <img src={ss.src} alt={`Meliqo screenshot ${ss.id}`} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="px-4">
                <h4 className="font-bold text-white text-lg mb-1">{ss.title}</h4>
              </div>
            </motion.div>
          ))}
          {/* Spacer for end of scroll */}
          <div className="flex-none w-px h-full md:w-[calc((100vw-80rem)/2+1.5rem)]" />
        </div>
      </div>

      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </section>
  );
}

import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import BorderGlow from './BorderGlow';

type Card = {
  icon: string;
  title: string;
  body: string;
  width: string;
  height: string;
  detail?: ReactNode;
  accent?: boolean;
};

const cards: Card[] = [
  {
    icon: 'movie',
    title: 'Canvas, your music, moving',
    body: 'Turn a song into a full-screen loop from its music video or animated cover. Keep the synced lyric line showing, or go quiet with just the title and progress — pick another moment whenever you want.',
    width: 'md:col-span-2 md:row-span-2',
    height: 'min-h-[320px] md:min-h-[380px]',
    detail: (
      <div className="mt-5 flex items-end gap-0.5 h-14">
        {Array.from({ length: 48 }).map((_, i) => (
          <motion.div
            key={i}
            initial={{ height: '15%' }}
            whileInView={{ height: `${15 + Math.abs(Math.sin(i * 0.7)) * 85}%` }}
            viewport={{ once: false }}
            transition={{ duration: 0.6, delay: i * 0.008, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
            className="flex-1 bg-white/30 rounded-full"
          />
        ))}
      </div>
    ),
  },
  {
    icon: 'lyrics',
    title: 'Lyrics that light up',
    body: 'Synced lyrics, word by word, on the player, lock screen and car screen. Switch any song to its official video in one tap — lyrics stay in sync.',
    width: 'md:col-span-1',
    height: 'min-h-[220px]',
  },
  {
    icon: 'history',
    title: 'No account needed',
    body: 'Make playlists and save albums without signing in, or sign in with YouTube Music to sync your library. Bring your plays and playlists from Spotify, YouTube Music or Last.fm — they stay on your phone.',
    width: 'md:col-span-1 md:row-span-2',
    height: 'min-h-[320px] md:min-h-[380px]',
    detail: (
      <div className="mt-5 grid grid-cols-3 gap-2">
        {['history', 'queue_music', 'library_music', 'album', 'download', 'cast'].map((ic) => (
          <div key={ic} className="liquid-glass aspect-square rounded-2xl flex items-center justify-center">
            <span className="material-symbols-outlined text-white/50 text-xl">{ic}</span>
          </div>
        ))}
      </div>
    ),
  },
  {
    icon: 'download',
    title: 'Offline, with everything',
    body: 'Download songs with lyrics and covers — and the ones you will likely play next. Your own files play too, and artist pages work offline.',
    width: 'md:col-span-1',
    height: 'min-h-[220px]',
  },
  {
    icon: 'shield_lock',
    title: 'Private by design',
    body: 'No Meliqo server, no tracking. Your history, downloads and settings stay on your phone.',
    width: 'md:col-span-1',
    height: 'min-h-[220px]',
    accent: true,
  },
  {
    icon: 'tv',
    title: 'Made for phones and TVs',
    body: 'Android TV and Google TV with big lyrics, music videos and Sing — made for a remote, with your phone as the remote. Chromecast, Android Auto and a lock screen player included.',
    width: 'md:col-span-2',
    height: 'min-h-[220px]',
    detail: (
      <div className="mt-5 flex flex-wrap gap-3">
        {['smartphone', 'tv', 'cast', 'directions_car', 'lock'].map((ic) => (
          <span key={ic} className="material-symbols-outlined text-white/60 text-2xl">{ic}</span>
        ))}
      </div>
    ),
  },
];

export default function Features() {
  return (
    <section id="features" className="py-16 md:py-24 px-5 md:px-10">
      <div className="max-w-[1200px] mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.4 }}
          className="mb-12 md:mb-16"
        >
          <p className="section-label mb-4">What Meliqo does</p>
          <h2 className="heading-lg max-w-[480px]">
            Your music, moving —{' '}
            <span className="text-on-surface-variant font-light italic">and yours.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-5">
          {cards.map((c, i) => {
            const glow = c.title === 'Canvas, your music, moving' || c.title === 'No account needed';
            const card = (
              <motion.div
                key={c.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.35, delay: i * 0.04, ease: [0.16, 1, 0.3, 1] }}
                className={`${glow ? 'flex-1' : `${c.width} ${c.height} rounded-3xl`} relative p-6 md:p-8 flex flex-col transition-all duration-300 ${
                  glow
                    ? 'bg-transparent'
                    : c.accent
                      ? 'bg-white text-black border border-white'
                      : 'liquid-glass hover:border-white/30'
                }`}
              >
                <span
                  className={`material-symbols-outlined text-3xl mb-4 ${
                    c.accent ? 'text-black' : 'text-white'
                  }`}
                  style={{ fontVariationSettings: "'FILL' 0, 'wght' 300" }}
                >
                  {c.icon}
                </span>
                <h3 className={`text-lg font-bold mb-2 tracking-tight ${
                  c.accent ? 'text-black' : 'text-white'
                }`}>
                  {c.title}
                </h3>
                <p className={`text-sm leading-relaxed flex-1 ${
                  c.accent ? 'text-black/70' : 'text-on-surface-variant'
                }`}>
                  {c.body}
                </p>
                {c.detail}
              </motion.div>
            );

            if (glow) {
              return (
                <BorderGlow
                  key={c.title}
                  backgroundColor="#0a0a0a"
                  glowColor="0 0% 90%"
                  glowIntensity={0.7}
                  borderRadius={24}
                  glowRadius={24}
                  edgeSensitivity={28}
                  coneSpread={22}
                  colors={['#ffffff', '#a3a3a3', '#525252']}
                  fillOpacity={0.1}
                  className={`${c.width} ${c.height}`}
                >
                  {card}
                </BorderGlow>
              );
            }

            return card;
          })}
        </div>
      </div>
    </section>
  );
}

import { motion } from 'framer-motion';

const categories = [
  {
    icon: 'palette',
    title: 'Make it yours',
    sub: 'Looks · Shareable',
    body: 'Colors, fonts, icons, backgrounds, and layouts for the player and lyrics. Save them as a Look, share it, or try one from the community.',
  },
  {
    icon: 'lock',
    title: 'Lock screen player',
    sub: 'Optional · On-device',
    body: 'Turn it on to see the cover, controls and lyrics on your lock screen. Meliqo only uses the permission to bring its player up there — never over other apps.',
  },
  {
    icon: 'videocam',
    title: 'Music videos',
    sub: 'One tap · In sync',
    body: 'Switch any song to its official video with the lyrics still in sync — and download the video from the same playing menu.',
  },
  {
    icon: 'directions_car',
    title: 'Android Auto',
    sub: 'Passengers & parked',
    body: 'Your library, your mixes, and lyrics on the car screen. Car lyrics are for passengers and for use while parked only.',
  },
  {
    icon: 'history',
    title: 'Bring your history',
    sub: 'Spotify · YouTube Music · Last.fm',
    body: 'Bring in your plays and playlists from Spotify\u2019s data download, YouTube Music or Last.fm. They stay on your phone.',
  },
  {
    icon: 'language',
    title: 'In your language',
    sub: '31 languages',
    body: 'Meliqo comes in 31 languages, translated by AI (Claude) — corrections are welcome. Performance mode keeps it light on slower phones.',
  },
];

export default function ContentCategories() {
  return (
    <section className="py-16 md:py-24 px-5 md:px-10 border-t border-outline-variant">
      <div className="max-w-[1200px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.4 }}
          className="mb-12 md:mb-16"
        >
          <p className="section-label mb-4">And more</p>
          <div className="md:flex md:items-end md:justify-between gap-10">
            <h2 className="heading-lg max-w-[480px] mb-4 md:mb-0">
              And more,{' '}
              <span className="text-on-surface-variant font-light italic">built in.</span>
            </h2>
            <p className="body-lg max-w-md">
              From a player that fits your look to your car, your TV and your lock screen —
              included from day one, not locked behind a tier.
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
          {categories.map((c, i) => (
            <motion.article
              key={c.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.3, delay: i * 0.03 }}
              className={`bg-black/30 border border-outline-variant p-6 md:p-8 hover:border-white/20 transition-all ${
                i === 0 || i === 5 ? 'md:col-span-1' : ''
              }`}
            >
              <div className="flex items-start justify-between mb-4">
                <span className="material-symbols-outlined text-white text-2xl">{c.icon}</span>
                <span className="text-[10px] font-semibold uppercase tracking-widest text-on-surface-variant">
                  {c.sub}
                </span>
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-white mb-3 tracking-tight">
                {c.title}
              </h3>
              <p className="text-sm text-on-surface-variant leading-relaxed">{c.body}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

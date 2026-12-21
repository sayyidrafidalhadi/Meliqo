import { motion } from 'framer-motion';

const principles = [
  {
    icon: 'shuffle',
    title: 'DJ mode',
    body: 'Reads the key and tempo of every song in your queue and puts them in an order that blends — Steady, Build up, or Wind down. Your mix, made on your phone.',
  },
  {
    icon: 'graphic_eq',
    title: '10-band equalizer',
    body: 'Shape the sound with a 10-band equalizer and presets, plus headphone correction profiles for your headphones (AutoEq).',
  },
  {
    icon: 'mic',
    title: 'Sing',
    body: 'Take the vocals out of a track and sing along — with screens made for a remote on TV, not just your phone.',
  },
  {
    icon: 'tune',
    title: 'Pitch, speed & crossfade',
    body: 'Speed and pitch controls, crossfades between songs, even volume throughout — and lossless playback of your own files.',
  },
  {
    icon: 'group',
    title: 'Listen together',
    body: 'Phones on the same Wi-Fi play in step, and friends can add songs to your queue. Make a shared Blend playlist with a friend from a QR code.',
  },
  {
    icon: 'cast',
    title: 'Play anywhere',
    body: 'Send music to Chromecast, Google TV and other speakers and TVs on your Wi-Fi. Control Meliqo from a browser, or move playback to another phone.',
  },
];

const tags = [
  'DJ mode', '10-band EQ', 'Headphone correction',
  'Crossfade', 'Speed & pitch', 'Lossless — your files',
  'Sing', 'Chromecast',
];

export default function AudioStandard() {
  return (
    <section
      id="standard"
      className="relative py-16 md:py-24 px-5 md:px-10 overflow-hidden"
    >
      <div
        aria-hidden
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 70% 50% at 30% 0%, rgba(255,255,255,0.03), transparent 70%)',
        }}
      />
      <div className="max-w-[1200px] mx-auto relative">
        <div className="md:flex md:items-start md:justify-between gap-16 mb-12 md:mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.4 }}
            className="md:w-2/5 mb-8 md:mb-0"
          >
            <p className="section-label mb-4">Sound, your way</p>
            <h2 className="heading-lg leading-[1.05] mb-5">
              DJ mode and sound, on your phone.
            </h2>
            <p className="body-lg">
              Meliqo shapes the sound around you — blends your queue like a DJ, tunes your
              headphones, and follows you to every speaker and TV in the house.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.4, delay: 0.06 }}
            className="md:w-1/2"
          >
            <p className="body-lg mb-5">
              One tap from the playing menu: loops and Canvas controls, Speed &amp; pitch,
              casting, Immersive mode, Download video, and Listen together.
            </p>
            <p className="body-sm">
              Everything runs on your phone — no server in the middle, nothing to sign up
              for, and nothing about you leaves the device except what a feature needs to work.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5 mb-12 md:mb-16">
          {principles.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.35, delay: i * 0.04 }}
              className="bg-black/40 border border-outline-variant p-6 md:p-7 hover:border-white/20 transition-colors"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="material-symbols-outlined text-white text-xl">{p.icon}</span>
                <h3 className="text-base font-bold text-white tracking-tight">{p.title}</h3>
              </div>
              <p className="text-sm text-on-surface-variant leading-relaxed">{p.body}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.35 }}
        >
          <p className="text-xs font-semibold uppercase tracking-widest text-white mb-4">
            One tap from the playing menu
          </p>
          <div className="flex flex-wrap gap-2">
            {tags.map((tag, i) => (
              <motion.span
                key={tag}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.2, delay: i * 0.02 }}
                className="px-3 py-1.5 border border-outline-variant text-xs text-on-surface-variant font-medium hover:border-white hover:text-white transition-colors cursor-default"
              >
                {tag}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

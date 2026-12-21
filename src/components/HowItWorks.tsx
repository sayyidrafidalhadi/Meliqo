import { motion } from 'framer-motion';

const steps = [
  {
    n: '01',
    title: 'Download the APK',
    body: 'Get the v1.0.0-rc APK on your phone — Android 8.0 or newer. On a TV, type code 8986606 into the Downloader app. (Official release: Jan 1, 2027 on Android.)',
    width: 'md:w-[30%]',
    offset: 'md:mt-8',
  },
  {
    n: '02',
    title: 'Open it, allow installs',
    body: 'Android will ask you to allow installs from your browser or file manager. That is the only setup step.',
    width: 'md:w-[38%]',
    offset: '',
  },
  {
    n: '03',
    title: 'Sign in — or skip it',
    body: 'Sign in with your YouTube Music account to sync your library, or skip and use everything on-device. No account needed.',
    width: 'md:w-[28%]',
    offset: 'md:mt-16',
  },
];

export default function HowItWorks() {
  return (
    <section className="py-16 md:py-24 px-5 md:px-10">
      <div className="max-w-[1200px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.4 }}
          className="mb-14 md:mb-20"
        >
          <p className="section-label mb-4">How it works</p>
          <h2 className="heading-lg max-w-[500px]">
            On your phone in{' '}
            <span className="text-on-surface-variant font-light italic">under a minute.</span>
          </h2>
        </motion.div>

        <div className="flex flex-col md:flex-row md:items-start gap-6 md:gap-0 md:justify-between">
          {steps.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.4, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className={`${s.width} ${s.offset} md:px-4`}
            >
              <span className="block text-6xl md:text-7xl font-black text-outline tracking-tighter mb-4" style={{ fontVariantNumeric: 'tabular-nums' }}>
                {s.n}
              </span>
              <h3 className="text-xl md:text-2xl font-bold text-white mb-3 tracking-tight">
                {s.title}
              </h3>
              <p className="body-sm">
                {s.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

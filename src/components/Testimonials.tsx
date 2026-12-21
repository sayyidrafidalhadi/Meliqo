import { motion } from 'framer-motion';

const emptyState = {
  icon: 'radio_button_unchecked',
  message: 'v1.0.0-rc is available now',
  sub: 'Meliqo is at release candidate, so there are no reviews to quote yet. Download the RC and tell us what you think on GitHub Issues — official release Jan 1, 2027 on Android, Feb 1, 2027 on Mac, Windows & Linux.',
};

export default function Testimonials() {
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
          <p className="section-label mb-4">Heard around the world</p>
          <h2 className="heading-lg">
            What listeners{' '}
            <span className="text-on-surface-variant font-light italic">will say.</span>
          </h2>
          <p className="body-lg mt-4 max-w-md">You could be one of the first to answer.</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.4 }}
          className="max-w-lg mx-auto text-center py-12"
        >
          <span className="material-symbols-outlined text-on-surface-variant text-5xl mb-5 inline-block">
            {emptyState.icon}
          </span>
          <p className="text-xl font-bold text-white mb-2">{emptyState.message}</p>
          <p className="text-sm text-on-surface-variant leading-relaxed">{emptyState.sub}</p>
        </motion.div>
      </div>
    </section>
  );
}

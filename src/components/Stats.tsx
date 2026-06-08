import { motion, useInView, useMotionValue, useTransform, animate } from 'framer-motion';
import { useEffect, useRef } from 'react';

function Counter({ to, suffix = '', duration = 0.8 }: { to: number; suffix?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });
  const value = useMotionValue(0);
  const rounded = useTransform(value, (v) => Math.round(v).toLocaleString() + suffix);

  useEffect(() => {
    if (inView) {
      const controls = animate(value, to, { duration, ease: 'easeOut' });
      return () => controls.stop();
    }
  }, [inView, to, value, duration]);

  return <motion.span ref={ref} className="tabular-nums">{rounded}</motion.span>;
}

const stats = [
  { value: 50000, suffix: '+', label: 'Active listeners' },
  { value: 12, suffix: 'K+', label: 'Curated tracks' },
  { value: 40, suffix: '+', label: 'Languages served' },
  { value: 24, suffix: '/192', label: 'kHz lossless' },
];

export default function Stats() {
  return (
    <section className="py-14 md:py-18 px-5 md:px-10">
      <div className="max-w-[1200px] mx-auto">
        <div className="flex flex-wrap justify-between gap-y-10">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.35, delay: i * 0.06 }}
              className="w-[45%] md:w-auto"
            >
              <div className="text-3xl md:text-5xl font-black text-white tracking-tighter mb-1">
                <Counter to={s.value} suffix={s.suffix} />
              </div>
              <div className="text-xs font-medium text-on-surface-variant uppercase tracking-widest">
                {s.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

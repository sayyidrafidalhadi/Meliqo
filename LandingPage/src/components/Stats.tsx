import { motion, useInView, useMotionValue, useTransform, animate } from 'framer-motion';
import { useEffect, useRef } from 'react';

function Counter({ to, suffix = '', duration = 1.5 }: { to: number; suffix?: string; duration?: number }) {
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

  return <motion.span ref={ref}>{rounded}</motion.span>;
}

const stats = [
  { value: 50000, suffix: '+', label: 'Active Listeners' },
  { value: 12, suffix: 'K+', label: 'Curated Tracks' },
  { value: 24, suffix: '-bit', label: 'Hi-Res Quality' },
  { value: 35, suffix: '+', label: 'Languages' },
];

export default function Stats() {
  return (
    <section className="relative py-12 md:py-16 px-5 md:px-10 border-y border-outline-variant">
      <div className="max-w-[1200px] mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-y-8">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="text-center md:text-left md:border-l md:border-outline-variant md:pl-6 first:md:border-l-0 first:md:pl-0"
            >
              <div className="text-3xl md:text-5xl font-extrabold text-white tracking-tight mb-1">
                <Counter to={s.value} suffix={s.suffix} />
              </div>
              <div className="text-xs md:text-sm uppercase tracking-widest text-on-surface-variant font-semibold">
                {s.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

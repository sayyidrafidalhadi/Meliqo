import { motion, useScroll, useTransform } from 'framer-motion';

export default function ScrollBackground() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 4000], [0, -300]);

  return (
    <div
      aria-hidden
      className="fixed inset-0 z-0 overflow-hidden pointer-events-none"
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at top, rgba(255,255,255,0.05) 0%, transparent 60%)',
        }}
      />
      <motion.div
        style={{ y }}
        className="absolute -top-10 left-0 w-full h-[120vh]"
      >
        <div
          className="w-full h-[200%] opacity-[0.12]"
          style={{
            backgroundImage: "url('/wave-pattern.png')",
            backgroundRepeat: 'repeat-y',
            backgroundSize: 'cover',
            animation: 'flow-up 60s linear infinite',
            willChange: 'transform',
          }}
        />
      </motion.div>
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.5) 50%, rgba(0,0,0,0) 100%)',
        }}
      />
    </div>
  );
}

import { motion } from 'framer-motion';

export default function CTA() {
  return (
    <section
      id="cta"
      className="relative py-20 md:py-28 px-5 md:px-10 text-center border-t border-outline-variant overflow-hidden"
    >
      <div
        aria-hidden
        className="absolute inset-0 opacity-50 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 60% 80% at 50% 50%, rgba(255,255,255,0.06), transparent 70%)',
        }}
      />
      <div
        aria-hidden
        className="absolute inset-0 opacity-20 pointer-events-none bg-center bg-cover"
        style={{ backgroundImage: "url('/wave-pattern.png')" }}
      />
      <div className="relative z-10 max-w-3xl mx-auto">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 uppercase tracking-[0.25em] text-[11px] font-semibold mb-5 text-white/80"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
          Free Forever
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-6xl font-extrabold text-white mb-5 leading-[1.02] tracking-tight"
          style={{ letterSpacing: '-0.03em' }}
        >
          Ready to vanish
          <br />
          into the sound?
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-on-surface-variant text-base md:text-lg mb-9 max-w-lg mx-auto"
        >
          Join 50,000+ listeners. No credit card required. Pure sound in under a minute.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-col sm:flex-row justify-center items-center gap-3"
        >
          <a
            href="/downloads.html"
            className="group bg-white text-black font-bold px-8 py-4 text-sm uppercase tracking-widest active:scale-95 transition-transform flex items-center gap-2 hover-invert"
          >
            Get Started Free
            <span className="material-symbols-outlined text-base group-hover:translate-x-1 transition-transform">
              arrow_forward
            </span>
          </a>
          <a
            href="#pricing"
            className="text-on-surface-variant text-sm font-medium hover:text-white transition-colors"
          >
            See pricing →
          </a>
        </motion.div>
      </div>
    </section>
  );
}

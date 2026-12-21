import { motion } from 'framer-motion';
import { useForm, ValidationError } from '@formspree/react';
import { Sparkles, Mail, Send, CheckCircle, Loader2, User } from 'lucide-react';

export default function BetaSignup() {
  const [state, handleSubmit] = useForm('mbdelbyg');

  return (
    <section id="download" className="section-padding relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[60%] bg-emerald-500/10 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="max-w-2xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border-white/10 text-emerald-400 text-sm font-semibold mb-6"
          >
            <Sparkles className="w-4 h-4" />
            Release Candidate
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold font-display mb-4"
          >
            Join the <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-emerald-600">RC</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-zinc-400 text-lg mb-12 max-w-lg mx-auto"
          >
            The v1.0.0-rc is available now on Android. Official release Jan 1, 2027 on Android, and Feb 1, 2027 on Mac, Windows &amp; Linux.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="max-w-lg mx-auto"
        >
          {state.succeeded ? (
            <div className="glass-dark rounded-3xl p-12 text-center border-emerald-500/20">
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-8 h-8 text-emerald-400" />
              </div>
              <h3 className="text-2xl font-bold mb-2">You're on the list!</h3>
              <p className="text-zinc-400">
                The v1.0.0-rc is available now — download the APK. Official release Jan 1, 2027 (Android), Feb 1, 2027 (Mac, Windows &amp; Linux).
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="glass-dark rounded-3xl p-8 md:p-10 space-y-6 border-white/5">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-zinc-400 mb-2">
                  Name <span className="text-zinc-600">(optional)</span>
                </label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-600" />
                  <input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Your name"
                    className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3.5 pl-12 text-white placeholder-zinc-600 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/30 transition-all"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-zinc-400 mb-2">
                  Email <span className="text-red-400">*</span>
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-600" />
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3.5 pl-12 text-white placeholder-zinc-600 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/30 transition-all"
                  />
                </div>
                <ValidationError field="email" errors={state.errors} />
              </div>

              <ValidationError field="form" errors={state.errors} />

              <button
                type="submit"
                disabled={state.submitting}
                className="w-full py-4 rounded-xl bg-emerald-500 text-black font-bold flex items-center justify-center gap-2 hover:bg-emerald-400 transition-all active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-emerald-500"
              >
                {state.submitting ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <Send className="w-5 h-5" />
                )}
                {state.submitting ? 'Submitting...' : 'Get the RC'}
              </button>

              <p className="text-xs text-zinc-600 text-center">
                No spam. Unsubscribe anytime.
              </p>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}

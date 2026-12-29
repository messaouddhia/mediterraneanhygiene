import { motion } from "motion/react";

import { WordsReveal } from "@/components/site/Reveal";

export function PageHero({ title, sub }: { title: string; sub: string }) {
  return (
    <section className="relative overflow-hidden bg-ink text-on-ink">
      <motion.div
        aria-hidden
        className="absolute -top-32 end-[-10%] size-[28rem] rounded-full bg-gold/20 blur-3xl"
        animate={{ scale: [1, 1.15, 1], opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="relative mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
        <h1 className="font-display text-4xl font-semibold tracking-tight sm:text-6xl">
          <WordsReveal text={title} />
        </h1>
        <motion.div
          className="gold-rule mt-6 w-28 origin-left rtl:origin-right"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.p
          className="mt-6 max-w-xl text-lg text-on-ink-muted"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45 }}
        >
          {sub}
        </motion.p>
      </div>
    </section>
  );
}

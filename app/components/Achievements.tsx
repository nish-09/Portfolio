"use client";

import { motion } from "framer-motion";
import { ACHIEVEMENTS_CONFIG as ACHIEVEMENTS } from "@/config/achievements.config";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.04 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export default function Achievements() {
  return (
    <div className="w-full max-w-7xl mx-auto pt-16 sm:pt-20 md:pt-24 border-t border-white/10">
      <div className="text-center mb-10 sm:mb-14 px-4">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-xs sm:text-sm font-mono tracking-[0.2em] sm:tracking-[0.28em] text-white/60 uppercase mb-3"
        >
          Experience &amp; Leadership
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
          className="text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-bold tracking-tight text-white"
        >
          Selected <span className="text-emerald-400">Milestones</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="text-white/60 mt-3 sm:mt-4 text-sm sm:text-base md:text-lg max-w-xl mx-auto"
        >
          Hackathons, student leadership, and engineering internships
        </motion.p>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "0px 0px -8% 0px" }}
        className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 px-4"
      >
        {ACHIEVEMENTS.map((item) => (
          <motion.article
            key={item.title}
            variants={cardVariants}
            className="group relative flex flex-col gap-3 p-5 sm:p-6 rounded-2xl border border-white/12 bg-black/70 hover:border-emerald-500/35 hover:bg-white/[0.03] transition-colors duration-300"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] font-mono text-xs font-semibold text-white/85">
                  {item.index}
                </span>
                <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-emerald-300/85">
                  {item.label}
                </span>
              </div>
              <span className="text-[11px] font-mono text-white/55">
                {item.meta}
              </span>
            </div>

            <h3 className="text-base sm:text-lg font-mono font-bold text-white group-hover:text-emerald-300 transition-colors duration-200">
              {item.title}
            </h3>
            <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-mono">
              {item.description}
            </p>
          </motion.article>
        ))}
      </motion.div>
    </div>
  );
}

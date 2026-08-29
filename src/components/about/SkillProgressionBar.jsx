import React, { memo, useState, useRef, useCallback } from "react";
import { motion, useScroll, useTransform, AnimatePresence, useReducedMotion } from "framer-motion";
import { CheckCircle2, Sparkles, ChevronRight } from "lucide-react";
import { PROGRESSION_STEPS } from "../../constants/visionData";

function SkillProgressionBar() {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef(null);
  const [activeStepIndex, setActiveStepIndex] = useState(2); // default: Practical Skills

  // Scroll-triggered progress calculation across this container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 85%", "end 35%"]
  });

  // Transform scroll progress to percentage for the dynamic connector line
  const progressWidth = useTransform(scrollYProgress, [0, 1], ["5%", "100%"]);

  const activeStep = PROGRESSION_STEPS[activeStepIndex];
  const ActiveIcon = activeStep.icon;

  const handleSelectStep = useCallback((index) => {
    setActiveStepIndex(index);
  }, []);

  const handleKeyDown = useCallback((e, index) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setActiveStepIndex(index);
    } else if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      setActiveStepIndex((prev) => (prev < PROGRESSION_STEPS.length - 1 ? prev + 1 : 0));
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      setActiveStepIndex((prev) => (prev > 0 ? prev - 1 : PROGRESSION_STEPS.length - 1));
    }
  }, []);

  return (
    <div ref={containerRef} className="w-full font-sans space-y-8">
      {/* Interactive Desktop / Tablet Horizontal Roadmap with Scroll Progress */}
      <div className="relative hidden md:block">
        {/* Background Track Line */}
        <div className="absolute top-1/2 left-4 right-4 h-1 -translate-y-1/2 bg-slate-200/90 rounded-full z-0" />

        {/* Scroll-Triggered Animated Fill Line */}
        {prefersReducedMotion ? (
          <div
            className="absolute top-1/2 left-4 h-1 -translate-y-1/2 rounded-full z-0"
            style={{
              width: `${((activeStepIndex + 1) / PROGRESSION_STEPS.length) * 100}%`,
              background:
                "linear-gradient(90deg, var(--color-primary, #0a61af), var(--color-accent, #4381b0), var(--color-secondary, #b9d7ea))"
            }}
          />
        ) : (
          <motion.div
            className="absolute top-1/2 left-4 h-1 -translate-y-1/2 rounded-full z-0 shadow-sm shadow-[var(--color-primary,#0a61af)]/30"
            style={{
              width: progressWidth,
              background:
                "linear-gradient(90deg, var(--color-primary, #0a61af), var(--color-accent, #4381b0), var(--color-secondary, #b9d7ea))"
            }}
          />
        )}

        {/* 8 Milestone Node Buttons */}
        <div className="relative z-10 grid grid-cols-8 gap-2 items-center">
          {PROGRESSION_STEPS.map((item, index) => {
            const Icon = item.icon;
            const isActive = activeStepIndex === index;
            const isPassed = index <= activeStepIndex;

            return (
              <motion.button
                key={item.step}
                type="button"
                id={`milestone-node-${item.step}`}
                role="tab"
                aria-selected={isActive}
                aria-label={`Milestone 0${item.step}: ${item.title}`}
                onClick={() => handleSelectStep(index)}
                onKeyDown={(e) => handleKeyDown(e, index)}
                initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.8, y: 10 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{
                  duration: 0.35,
                  delay: index * 0.06,
                  ease: "easeOut"
                }}
                className={`flex flex-col items-center group cursor-pointer focus:outline-hidden`}
              >
                {/* Node Disc */}
                <div
                  className={`w-11 h-11 rounded-2xl flex items-center justify-center border-2 transition-all duration-300 relative ${
                    isActive
                      ? "bg-[var(--color-primary,#0a61af)] border-white text-white shadow-lg shadow-[var(--color-primary,#0a61af)]/30 scale-110 ring-4 ring-[var(--color-secondary,#b9d7ea)]"
                      : isPassed
                      ? "bg-white border-[var(--color-primary,#0a61af)] text-[var(--color-primary,#0a61af)] shadow-sm hover:scale-105"
                      : "bg-white border-slate-300 text-slate-400 group-hover:border-slate-400 group-hover:text-slate-600"
                  }`}
                >
                  <Icon className="w-4 h-4 transition-transform group-hover:scale-110" />

                  {/* Pulsing indicator when active */}
                  {isActive && (
                    <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-[var(--color-secondary,#b9d7ea)] animate-ping" />
                  )}
                </div>

                {/* Node Step & Title Label */}
                <div className="mt-2 text-center">
                  <span
                    className={`block text-[10px] font-mono font-bold leading-none ${
                      isActive
                        ? "text-[var(--color-primary,#0a61af)]"
                        : "text-slate-400 group-hover:text-slate-600"
                    }`}
                  >
                    0{item.step}
                  </span>
                  <span
                    className={`block text-xs font-serif font-bold mt-1 tracking-tight leading-tight line-clamp-1 ${
                      isActive
                        ? "text-slate-900"
                        : "text-slate-600 group-hover:text-slate-900"
                    }`}
                  >
                    {item.title}
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* 8-Stage Interactive Progression Grid with Staggered Scroll Triggers */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {PROGRESSION_STEPS.map((item, index) => {
          const Icon = item.icon;
          const isActive = activeStepIndex === index;
          const isPassed = index <= activeStepIndex;

          return (
            <motion.div
              key={item.step}
              id={`stage-card-${item.step}`}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.4,
                delay: index * 0.05,
                ease: [0.21, 0.47, 0.32, 0.98]
              }}
              onClick={() => handleSelectStep(index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              tabIndex={0}
              role="button"
              aria-label={`Milestone ${item.step}: ${item.title}`}
              className={`relative flex flex-col justify-between p-5 rounded-2xl border transition-all duration-300 cursor-pointer overflow-hidden group ${
                isActive
                  ? "bg-[var(--color-primary,#0a61af)] text-white border-[var(--color-primary,#0a61af)] shadow-xl shadow-[var(--color-primary,#0a61af)]/20 scale-[1.02] ring-2 ring-[var(--color-secondary,#b9d7ea)]"
                  : isPassed
                  ? "bg-white text-slate-900 border-[var(--color-secondary,#b9d7ea)] shadow-xs hover:border-[var(--color-primary,#0a61af)] hover:shadow-md"
                  : "bg-white/85 text-slate-700 border-slate-200 hover:bg-white hover:border-slate-300 hover:shadow-xs"
              }`}
            >
              {/* Top Accent Highlight for active card */}
              {isActive && (
                <div
                  className="absolute top-0 left-0 right-0 h-1 bg-[var(--color-secondary,#b9d7ea)]"
                />
              )}

              <div>
                {/* Header Row: Step Number + Phase Badge + Icon */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-md ${
                        isActive
                          ? "bg-white/20 text-white"
                          : "bg-slate-100 text-slate-600 font-semibold"
                      }`}
                    >
                      STEP 0{item.step}
                    </span>

                    <span
                      className={`text-[9px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-md ${
                        isActive
                          ? "bg-white/15 text-[var(--color-secondary,#b9d7ea)] border border-white/20"
                          : "bg-[var(--color-secondary,#b9d7ea)]/25 text-[var(--color-primary,#0a61af)] border border-[var(--color-secondary,#b9d7ea)]/60"
                      }`}
                    >
                      {item.phase}
                    </span>
                  </div>

                  <div
                    className={`w-7 h-7 rounded-lg flex items-center justify-center transition-transform duration-200 ${
                      isActive
                        ? "bg-white/20 text-white"
                        : "bg-slate-100 text-[var(--color-primary,#0a61af)] group-hover:scale-110"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                  </div>
                </div>

                {/* Title */}
                <h3
                  className={`text-sm sm:text-base font-bold font-serif leading-snug tracking-tight mb-1.5 ${
                    isActive ? "text-white" : "text-slate-900 group-hover:text-[var(--color-primary,#0a61af)]"
                  }`}
                >
                  {item.title}
                </h3>

                {/* Description */}
                <p
                  className={`text-xs leading-relaxed font-sans ${
                    isActive ? "text-white/90" : "text-slate-600"
                  }`}
                >
                  {item.desc}
                </p>
              </div>

              {/* Student Transformation Outcome */}
              <div
                className={`mt-4 pt-3 border-t text-[11px] font-medium flex items-start gap-2 ${
                  isActive
                    ? "border-white/20 text-[var(--color-secondary,#b9d7ea)]"
                    : "border-slate-100 text-slate-500 group-hover:text-slate-700"
                }`}
              >
                <CheckCircle2
                  className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                    isActive ? "text-[var(--color-secondary,#b9d7ea)]" : "text-[var(--color-primary,#0a61af)]"
                  }`}
                />
                <span className="leading-snug">{item.outcome}</span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Selected Stage Deep-Dive Spotlight Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeStep.step}
          id="active-milestone-spotlight"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? false : { opacity: 0, y: -15 }}
          transition={{ duration: 0.3 }}
          className="rounded-3xl bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white p-6 sm:p-8 lg:p-10 shadow-xl border border-slate-700/80 relative overflow-hidden"
        >
          {/* Subtle Ambient Radial Glow */}
          <div
            className="absolute -top-16 -right-16 w-64 h-64 rounded-full blur-3xl opacity-20 pointer-events-none"
            style={{ backgroundColor: "var(--color-primary, #0a61af)" }}
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* Left Info Column */}
            <div className="lg:col-span-8 space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <span className="px-3 py-1 rounded-full bg-[var(--color-primary,#0a61af)]/60 text-white text-xs font-mono font-bold uppercase tracking-wider border border-[var(--color-primary,#0a61af)]">
                  Milestone 0{activeStep.step} • {activeStep.phase} Phase
                </span>
                <span className="text-xs font-mono text-[var(--color-secondary,#b9d7ea)]">
                  Transformation Focus: {activeStep.title}
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold font-serif tracking-tight text-white">
                {activeStep.title}: {activeStep.desc}
              </h3>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-sans">
                At TOMISH, this stage empowers learners by{" "}
                <strong className="text-white font-medium">{activeStep.outcome.toLowerCase()}</strong>. By bridging theory with immediate physical feedback, learners build enduring capability and creative self-sufficiency.
              </p>

              {/* Action Highlight */}
              <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-[var(--color-secondary,#b9d7ea)]">
                <Sparkles className="w-4 h-4 text-[var(--color-secondary,#b9d7ea)]" />
                <span>Hands-on practical kits, bilingual guidance &amp; structured problem sets</span>
              </div>
            </div>

            {/* Right Interactive Milestone Navigator & Icon */}
            <div className="lg:col-span-4 flex flex-col items-center justify-center p-6 rounded-2xl bg-white/5 border border-white/10 text-center space-y-4">
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center text-white shadow-lg"
                style={{
                  background:
                    "linear-gradient(135deg, var(--color-primary, #0a61af), var(--color-accent, #4381b0))"
                }}
              >
                <ActiveIcon className="w-8 h-8" />
              </div>

              <div>
                <span className="text-xs font-mono text-slate-400 block">
                  Progressive Milestone
                </span>
                <span className="text-lg font-bold font-serif text-white">
                  0{activeStep.step} of 08
                </span>
              </div>

              {/* Prev / Next Quick Nav Controls */}
              <div className="flex items-center gap-2 pt-2">
                <button
                  type="button"
                  id="prev-milestone-btn"
                  onClick={() =>
                    setActiveStepIndex((prev) =>
                      prev > 0 ? prev - 1 : PROGRESSION_STEPS.length - 1
                    )
                  }
                  className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-mono transition cursor-pointer"
                >
                  ← Prev
                </button>
                <button
                  type="button"
                  id="next-milestone-btn"
                  onClick={() =>
                    setActiveStepIndex((prev) =>
                      prev < PROGRESSION_STEPS.length - 1 ? prev + 1 : 0
                    )
                  }
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[var(--color-primary,#0a61af)] hover:bg-[var(--color-accent,#4381b0)] text-white text-xs font-mono font-semibold transition cursor-pointer"
                >
                  <span>Next Step</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export default memo(SkillProgressionBar);

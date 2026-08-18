import React, { memo, useState, useCallback } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ChevronRight, CheckCircle2 } from "lucide-react";
import { VISION_JOURNEY_STAGES } from "../../constants/visionData";

function VisionJourneyStepper() {
  const prefersReducedMotion = useReducedMotion();
  const [activeStageIndex, setActiveStageIndex] = useState(0);

  const activeStage = VISION_JOURNEY_STAGES[activeStageIndex];
  const ActiveIcon = activeStage.icon;

  const handleSelectStage = useCallback((index) => {
    setActiveStageIndex(index);
  }, []);

  const handleNextStage = useCallback(() => {
    setActiveStageIndex((prev) => (prev < VISION_JOURNEY_STAGES.length - 1 ? prev + 1 : 0));
  }, []);

  const handlePrevStage = useCallback(() => {
    setActiveStageIndex((prev) => (prev > 0 ? prev - 1 : VISION_JOURNEY_STAGES.length - 1));
  }, []);

  const handleKeyDown = useCallback((e) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      setActiveStageIndex((prev) => (prev < VISION_JOURNEY_STAGES.length - 1 ? prev + 1 : 0));
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      setActiveStageIndex((prev) => (prev > 0 ? prev - 1 : VISION_JOURNEY_STAGES.length - 1));
    } else if (e.key === "Home") {
      e.preventDefault();
      setActiveStageIndex(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setActiveStageIndex(VISION_JOURNEY_STAGES.length - 1);
    }
  }, []);

  return (
    <div className="w-full font-sans">
      {/* Horizontal / Wrapped Stage Indicators Track */}
      <div 
        role="tablist"
        aria-label="Founder vision 7-stage transformation journey"
        className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 sm:gap-2.5 mb-8"
      >
        {VISION_JOURNEY_STAGES.map((stage, idx) => {
          const Icon = stage.icon;
          const isActive = activeStageIndex === idx;
          const isPassed = idx < activeStageIndex;

          return (
            <button
              key={stage.id}
              role="tab"
              id={`journey-tab-${stage.id}`}
              aria-selected={isActive}
              aria-controls={`journey-panel-${stage.id}`}
              tabIndex={isActive ? 0 : -1}
              onClick={() => handleSelectStage(idx)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              className={`relative flex flex-col items-center p-3 sm:p-3.5 rounded-2xl border transition-all duration-300 cursor-pointer text-center group ${
                isActive
                  ? "bg-[var(--color-primary,#0a61af)] text-white border-[var(--color-primary,#0a61af)] shadow-lg shadow-[var(--color-primary,#0a61af)]/20 ring-2 ring-[var(--color-secondary,#b9d7ea)] scale-[1.02]"
                  : isPassed
                  ? "bg-white text-slate-800 border-[var(--color-secondary,#b9d7ea)]/80 hover:border-[var(--color-primary,#0a61af)]/50"
                  : "bg-white/80 text-slate-600 border-slate-200/80 hover:bg-white hover:border-slate-300"
              }`}
            >
              {/* Top Step Number Badge */}
              <span
                className={`text-[10px] font-mono font-bold mb-1.5 px-2 py-0.5 rounded-md ${
                  isActive
                    ? "bg-white/20 text-white"
                    : "bg-slate-100 text-slate-500 group-hover:text-slate-700"
                }`}
              >
                {stage.step}
              </span>

              {/* Icon */}
              <div
                className={`w-9 h-9 rounded-xl flex items-center justify-center mb-1.5 transition-transform duration-300 ${
                  isActive
                    ? "bg-white text-[var(--color-primary,#0a61af)] scale-110 shadow-sm"
                    : "bg-slate-100 text-slate-600 group-hover:bg-[var(--color-secondary,#b9d7ea)]/30 group-hover:text-[var(--color-primary,#0a61af)]"
                }`}
              >
                <Icon className="w-4 h-4" />
              </div>

              {/* Label */}
              <span
                className={`text-[11px] font-bold tracking-wider font-mono ${
                  isActive ? "text-white" : "text-slate-700 group-hover:text-slate-900"
                }`}
              >
                {stage.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Stage Detailed Spotlight Display */}
      <div className="relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStage.id}
            id={`journey-panel-${activeStage.id}`}
            role="tabpanel"
            aria-labelledby={`journey-tab-${activeStage.id}`}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? false : { opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="rounded-3xl bg-white border border-slate-200/90 p-6 sm:p-8 lg:p-10 shadow-xl shadow-[var(--color-primary,#0a61af)]/5 relative overflow-hidden"
          >
            {/* Top Accent Strip */}
            <div 
              className="absolute top-0 left-0 right-0 h-1.5"
              style={{
                background: "linear-gradient(90deg, var(--color-primary, #0a61af), var(--color-accent, #4381b0), var(--color-secondary, #b9d7ea))"
              }}
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
              {/* Left Column: Stage Info */}
              <div className="lg:col-span-8 space-y-4">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="px-3 py-1 rounded-full text-xs font-mono font-bold tracking-wider uppercase border bg-[var(--color-secondary,#b9d7ea)]/25 border-[var(--color-secondary,#b9d7ea)] text-[var(--color-primary,#0a61af)]">
                    Phase {activeStage.step} of 07 • {activeStage.label}
                  </span>
                  <span className="text-xs font-medium text-slate-500 font-mono">
                    {activeStage.tagline}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-serif leading-snug">
                  {activeStage.title}
                </h3>

                <p className="text-sm sm:text-base text-slate-700 leading-relaxed max-w-2xl font-sans">
                  {activeStage.summary}
                </p>

                {/* Action Highlight Pill */}
                <div className="flex items-center gap-2.5 pt-2 text-xs sm:text-sm font-semibold text-[var(--color-primary,#0a61af)]">
                  <CheckCircle2 className="w-5 h-5 shrink-0 text-[var(--color-primary,#0a61af)]" />
                  <span>{activeStage.actionHighlight}</span>
                </div>
              </div>

              {/* Right Column: Stage Visual Card & Navigation */}
              <div className="lg:col-span-4 flex flex-col items-center justify-center p-6 rounded-2xl bg-slate-50 border border-slate-200/80 text-center space-y-4">
                <div 
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl flex items-center justify-center text-white shadow-lg"
                  style={{
                    background: "linear-gradient(135deg, var(--color-primary, #0a61af), var(--color-accent, #4381b0))"
                  }}
                >
                  <ActiveIcon className="w-8 h-8 sm:w-10 sm:h-10 animate-pulse" />
                </div>

                <div className="space-y-1">
                  <p className="text-xs font-mono uppercase text-slate-500">
                    Step {activeStage.step} in Action
                  </p>
                  <p className="text-sm font-bold text-slate-900">
                    {activeStage.label} Pathway
                  </p>
                </div>

                {/* Next / Previous Stepper Controls */}
                <div className="flex items-center gap-2 pt-2">
                  <button
                    type="button"
                    onClick={handlePrevStage}
                    aria-label="Previous transformation stage"
                    className="px-3.5 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 text-slate-700 text-xs font-semibold transition active:scale-95 cursor-pointer"
                  >
                    Previous
                  </button>
                  <button
                    type="button"
                    onClick={handleNextStage}
                    aria-label="Next transformation stage"
                    className="inline-flex items-center gap-1 px-4 py-1.5 rounded-xl bg-[var(--color-primary,#0a61af)] hover:bg-[var(--color-accent,#4381b0)] text-white text-xs font-semibold shadow-sm transition active:scale-95 cursor-pointer"
                  >
                    <span>Next Stage</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

export default memo(VisionJourneyStepper);

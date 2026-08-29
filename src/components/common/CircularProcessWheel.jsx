import React, { useState, useEffect, useCallback, memo } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import {
  Sparkles,
  ChevronRight,
  ChevronLeft,
  Play,
  Pause,
  CheckCircle2,
  ArrowRight
} from "lucide-react";
import PathMorphing from "./PathMorphing";

function CircularProcessWheel({ steps, autoPlayInterval = 3500 }) {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const shouldReduceMotion = useReducedMotion();

  const totalSteps = steps.length;
  const activeStep = steps[activeStepIndex];
  const ActiveIcon = activeStep.icon;

  // Auto-cycle through steps if playing
  useEffect(() => {
    if (!isPlaying || shouldReduceMotion) return;

    const timer = setInterval(() => {
      setActiveStepIndex((prev) => (prev + 1) % totalSteps);
    }, autoPlayInterval);

    return () => clearInterval(timer);
  }, [isPlaying, totalSteps, autoPlayInterval, shouldReduceMotion]);

  const handleSelectStep = useCallback((index) => {
    setActiveStepIndex(index);
    setIsPlaying(false); // pause auto-play on user interaction
  }, []);

  const handleNext = useCallback(() => {
    setActiveStepIndex((prev) => (prev + 1) % totalSteps);
    setIsPlaying(false);
  }, [totalSteps]);

  const handlePrev = useCallback(() => {
    setActiveStepIndex((prev) => (prev - 1 + totalSteps) % totalSteps);
    setIsPlaying(false);
  }, [totalSteps]);

  const togglePlay = useCallback(() => {
    setIsPlaying((prev) => !prev);
  }, []);

  // Calculate circular progress angle (360 degrees / total steps * active progress)
  const progressArc = 238.76 * (1 - (activeStepIndex + 1) / totalSteps);

  return (
    <div className="w-full font-sans">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        
        {/* Left / Top: Interactive Circular Process Wheel */}
        <div className="lg:col-span-6 flex flex-col items-center justify-center">
          <div className="relative w-full max-w-[340px] sm:max-w-[420px] md:max-w-[460px] aspect-square flex items-center justify-center p-4">
            
            {/* SVG Circular Progress Track & Glow */}
            <svg
              className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none"
              viewBox="0 0 100 100"
            >
              {/* Background Circular Track */}
              <circle
                cx="50"
                cy="50"
                r="38"
                className="stroke-slate-200"
                strokeWidth="1.5"
                strokeDasharray="2 2"
                fill="none"
              />

              {/* Gradient Definition */}
              <defs>
                <linearGradient id="processCircleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="var(--color-primary, #0a61af)" />
                  <stop offset="50%" stopColor="var(--color-accent, #4381b0)" />
                  <stop offset="100%" stopColor="var(--color-secondary, #b9d7ea)" />
                </linearGradient>
                <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="2" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </defs>

              {/* Active Animated Arc */}
              <circle
                cx="50"
                cy="50"
                r="38"
                stroke="url(#processCircleGrad)"
                strokeWidth="2.5"
                strokeDasharray="238.76" // 2 * PI * 38
                strokeDashoffset={progressArc}
                strokeLinecap="round"
                fill="none"
                className="transition-all duration-700 ease-out"
                filter="url(#glow)"
              />
            </svg>

            {/* Ambient Background Rotating Dashed Rings */}
            <div
              className="absolute inset-8 rounded-full border border-dashed border-[var(--color-primary,#0a61af)]/20 animate-[spin_45s_linear_infinite] pointer-events-none"
              style={{ animationDuration: shouldReduceMotion ? "0s" : "45s" }}
            />
            <div
              className="absolute inset-16 rounded-full border border-dotted border-[var(--color-secondary,#b9d7ea)]/60 animate-[spin_30s_linear_infinite_reverse] pointer-events-none"
              style={{ animationDuration: shouldReduceMotion ? "0s" : "30s" }}
            />

            {/* Center Epicenter Core with Flubber PathMorphing Animation */}
            <div className="relative z-10 w-32 h-32 sm:w-40 sm:h-40 rounded-full bg-white/95 backdrop-blur-md border-2 border-[var(--color-secondary,#b9d7ea)] shadow-xl shadow-[var(--color-primary,#0a61af)]/15 flex flex-col items-center justify-center p-3 text-center transition-transform duration-300 hover:scale-105">
              
              {/* Inner Soft Gradient Ring */}
              <div className="absolute inset-1.5 rounded-full bg-gradient-to-br from-slate-50 via-white to-[var(--color-secondary,#b9d7ea)]/25 -z-10" />

              {/* The Flubber Path Morphing Component */}
              <div className="flex items-center justify-center scale-90 sm:scale-100 mb-1">
                <PathMorphing size={48} scale={1.8} />
              </div>

              {/* Central Active Step Badge */}
              <span className="text-[10px] sm:text-[11px] font-mono font-bold uppercase tracking-wider text-[var(--color-primary,#0a61af)]">
                {activeStep.phase}
              </span>
              <span className="text-[9px] sm:text-[10px] font-serif font-semibold text-slate-700 line-clamp-1 max-w-[100px] sm:max-w-[120px]">
                {activeStep.tag}
              </span>

              {/* Glowing Pulse Halo */}
              <div
                className="absolute inset-0 rounded-full animate-ping opacity-15 pointer-events-none"
                style={{
                  backgroundColor: "var(--color-primary, #0a61af)",
                  animationDuration: "3s"
                }}
              />
            </div>

            {/* Circular Orbiting Step Nodes */}
            {steps.map((step, index) => {
              const StepIcon = step.icon;
              const isActive = activeStepIndex === index;
              const isPassed = index <= activeStepIndex;

              // Calculate positions on a 360-degree circle (0 is top = -90deg)
              const angleDeg = (index * (360 / totalSteps)) - 90;
              const angleRad = (angleDeg * Math.PI) / 180;
              // Radius is 38% from center (50%)
              const leftPercent = 50 + 38 * Math.cos(angleRad);
              const topPercent = 50 + 38 * Math.sin(angleRad);

              return (
                <div
                  key={step.id}
                  className="absolute -translate-x-1/2 -translate-y-1/2 z-20"
                  style={{
                    left: `${leftPercent}%`,
                    top: `${topPercent}%`
                  }}
                >
                  <motion.button
                    type="button"
                    id={`process-circle-node-${step.id}`}
                    aria-label={`Step ${step.stepNumber}: ${step.title}`}
                    aria-selected={isActive}
                    onClick={() => handleSelectStep(index)}
                    whileHover={shouldReduceMotion ? {} : { scale: 1.15 }}
                    whileTap={shouldReduceMotion ? {} : { scale: 0.95 }}
                    className={`relative flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-2xl border-2 transition-all duration-300 shadow-md cursor-pointer ${
                      isActive
                        ? "bg-[var(--color-primary,#0a61af)] border-white text-white shadow-lg shadow-[var(--color-primary,#0a61af)]/35 ring-4 ring-[var(--color-secondary,#b9d7ea)] scale-110"
                        : isPassed
                        ? "bg-white border-[var(--color-primary,#0a61af)] text-[var(--color-primary,#0a61af)] hover:border-[var(--color-accent,#4381b0)]"
                        : "bg-white border-slate-300 text-slate-400 hover:border-slate-400 hover:text-slate-600"
                    }`}
                  >
                    <StepIcon className="w-4 h-4 sm:w-5 sm:h-5 transition-transform" />

                    {/* Step Number Badge */}
                    <span
                      className={`absolute -bottom-2 -right-1 px-1.5 py-0.2 rounded-md text-[9px] font-mono font-bold border shadow-xs ${
                        isActive
                          ? "bg-white text-[var(--color-primary,#0a61af)] border-[var(--color-secondary,#b9d7ea)]"
                          : "bg-slate-800 text-white border-slate-700"
                      }`}
                    >
                      {step.stepNumber}
                    </span>

                    {/* Pulsing indicator for active step */}
                    {isActive && (
                      <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-[var(--color-secondary,#b9d7ea)] animate-ping" />
                    )}
                  </motion.button>
                </div>
              );
            })}
          </div>

          {/* Quick Play/Pause & Step Controls below Circle */}
          <div className="mt-4 flex items-center gap-3">
            <button
              type="button"
              id="prev-circle-step-btn"
              onClick={handlePrev}
              aria-label="Previous step"
              className="p-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 hover:text-[var(--color-primary,#0a61af)] transition shadow-xs cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <button
              type="button"
              id="toggle-autoplay-btn"
              onClick={togglePlay}
              aria-label={isPlaying ? "Pause auto play" : "Start auto play"}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-mono font-semibold text-slate-700 hover:bg-slate-50 transition shadow-xs cursor-pointer"
            >
              {isPlaying ? (
                <>
                  <Pause className="w-3.5 h-3.5 text-[var(--color-primary,#0a61af)]" />
                  <span>Auto-Rotating</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 text-slate-500" />
                  <span>Resume Rotation</span>
                </>
              )}
            </button>

            <button
              type="button"
              id="next-circle-step-btn"
              onClick={handleNext}
              aria-label="Next step"
              className="p-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 hover:text-[var(--color-primary,#0a61af)] transition shadow-xs cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Right / Bottom: Detailed Active Step Spotlight Card */}
        <div className="lg:col-span-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep.id}
              initial={shouldReduceMotion ? false : { opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={shouldReduceMotion ? false : { opacity: 0, x: -20 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="rounded-3xl bg-white border border-slate-200/90 p-6 sm:p-8 lg:p-10 shadow-xl shadow-[var(--color-primary,#0a61af)]/8 relative overflow-hidden"
            >
              {/* Top Accent Gradient Bar */}
              <div
                className="absolute top-0 left-0 right-0 h-1.5"
                style={{
                  background:
                    "linear-gradient(90deg, var(--color-primary, #0a61af), var(--color-accent, #4381b0), var(--color-secondary, #b9d7ea))"
                }}
              />

              <div className="space-y-6">
                
                {/* Header Row: Category Badge + Phase Step Indicator */}
                <div className="flex items-center justify-between gap-3">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--color-secondary,#b9d7ea)]/25 text-[var(--color-primary,#0a61af)] text-xs font-mono font-bold uppercase tracking-wider border border-[var(--color-secondary,#b9d7ea)]/70">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{activeStep.tag}</span>
                  </div>

                  <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-slate-500">
                    <span className="text-[var(--color-primary,#0a61af)]">{activeStep.stepNumber}</span>
                    <span>/</span>
                    <span>0{totalSteps}</span>
                  </div>
                </div>

                {/* Step Title with Active Icon */}
                <div className="flex items-start gap-4">
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center text-white shrink-0 shadow-md"
                    style={{
                      background:
                        "linear-gradient(135deg, var(--color-primary, #0a61af), var(--color-accent, #4381b0))"
                    }}
                  >
                    <ActiveIcon className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs font-mono font-semibold text-[var(--color-accent,#4381b0)] block uppercase">
                      {activeStep.phase} Implementation
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold font-serif text-slate-900 leading-snug tracking-tight">
                      {activeStep.title}
                    </h3>
                  </div>
                </div>

                {/* Step Description */}
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-sans">
                  {activeStep.description}
                </p>

                {/* High-Resolution Media Preview */}
                <div className="relative h-44 sm:h-52 w-full rounded-2xl overflow-hidden border border-slate-100 shadow-inner group">
                  <img
                    src={activeStep.image}
                    alt={activeStep.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/20 to-transparent" />
                  
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white text-xs">
                    <span className="font-mono font-medium flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-[var(--color-secondary,#b9d7ea)]" />
                      Standard TOMISH Deliverable
                    </span>
                    <span className="font-mono text-[11px] px-2 py-0.5 rounded-md bg-white/20 backdrop-blur-xs">
                      Phase 0{activeStep.id} Verified
                    </span>
                  </div>
                </div>

                {/* Step Navigation Bar */}
                <div className="pt-2 flex items-center justify-between border-t border-slate-100">
                  <div className="text-xs text-slate-500 font-mono">
                    Step {activeStep.stepNumber} of 0{totalSteps}
                  </div>

                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[var(--color-primary,#0a61af)] hover:text-[var(--color-accent,#4381b0)] transition cursor-pointer group"
                  >
                    <span>Proceed to Next Phase</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>

              </div>
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
}

export default memo(CircularProcessWheel);

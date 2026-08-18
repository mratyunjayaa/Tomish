import React, { memo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { PROGRESSION_STEPS } from "../../constants/visionData";

function SkillProgressionBar() {
  const prefersReducedMotion = useReducedMotion();
  const [activeStep, setActiveStep] = useState(3); // default highlight on practical skills / projects

  return (
    <div className="w-full font-sans">
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 sm:gap-4">
        {PROGRESSION_STEPS.map((item, index) => {
          const isActive = activeStep === index;
          const isPassed = index <= activeStep;

          return (
            <motion.div
              key={item.step}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              onMouseEnter={() => setActiveStep(index)}
              onClick={() => setActiveStep(index)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setActiveStep(index);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`Milestone ${item.step}: ${item.title}`}
              className={`relative flex flex-col justify-between p-4 rounded-2xl border transition-all duration-300 cursor-pointer ${
                isActive
                  ? "bg-[var(--color-primary,#0a61af)] text-white border-[var(--color-primary,#0a61af)] shadow-lg shadow-[var(--color-primary,#0a61af)]/20 scale-[1.03] ring-2 ring-[var(--color-secondary,#b9d7ea)]"
                  : isPassed
                  ? "bg-white text-slate-900 border-[var(--color-secondary,#b9d7ea)] shadow-xs hover:border-[var(--color-primary,#0a61af)]"
                  : "bg-white/80 text-slate-600 border-slate-200 hover:bg-white"
              }`}
            >
              <div>
                {/* Step Number */}
                <div className="flex items-center justify-between mb-2">
                  <span
                    className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-md ${
                      isActive
                        ? "bg-white/20 text-white"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    0{item.step}
                  </span>
                  {index < PROGRESSION_STEPS.length - 1 && (
                    <ArrowRight
                      className={`w-3 h-3 hidden lg:block ${
                        isActive ? "text-white/60" : "text-slate-300"
                      }`}
                    />
                  )}
                </div>

                {/* Title */}
                <h3
                  className={`text-xs sm:text-sm font-bold font-serif mb-1 leading-snug ${
                    isActive ? "text-white" : "text-slate-900"
                  }`}
                >
                  {item.title}
                </h3>
              </div>

              {/* Desc */}
              <p
                className={`text-[11px] leading-tight mt-2 ${
                  isActive ? "text-white/85" : "text-slate-500"
                }`}
              >
                {item.desc}
              </p>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

export default memo(SkillProgressionBar);

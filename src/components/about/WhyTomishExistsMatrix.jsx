import React, { memo } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { PROBLEM_SOLUTION_OUTCOME } from "../../constants/visionData";

function WhyTomishExistsMatrix() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="w-full font-sans">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch">
        {PROBLEM_SOLUTION_OUTCOME.map((item, index) => {
          const Icon = item.icon;
          const isProblem = item.id === "problem";
          const isSolution = item.id === "solution";

          return (
            <motion.div
              key={item.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.12 }}
              className="relative flex flex-col h-full rounded-3xl p-6 sm:p-8 bg-white border border-slate-200/90 shadow-md hover:shadow-xl transition-all duration-300 group"
            >
              {/* Top Accent Strip */}
              <div 
                className="absolute top-0 left-0 right-0 h-1.5 rounded-t-3xl"
                style={{
                  backgroundColor: isProblem
                    ? "#94a3b8"
                    : isSolution
                    ? "var(--color-primary, #0a61af)"
                    : "var(--color-accent, #4381b0)"
                }}
              />

              {/* Badge & Icon Header */}
              <div className="flex items-center justify-between gap-3 mb-5">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-mono font-bold tracking-wider uppercase border ${
                    isProblem
                      ? "bg-slate-100 text-slate-700 border-slate-300"
                      : isSolution
                      ? "bg-[var(--color-secondary,#b9d7ea)]/25 text-[var(--color-primary,#0a61af)] border-[var(--color-secondary,#b9d7ea)]"
                      : "bg-slate-900 text-white border-slate-900"
                  }`}
                >
                  {item.badge}
                </span>

                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center transition-transform group-hover:scale-105 ${
                    isProblem
                      ? "bg-slate-100 text-slate-600"
                      : isSolution
                      ? "bg-[var(--color-primary,#0a61af)] text-white shadow-md"
                      : "bg-[var(--color-accent,#4381b0)] text-white shadow-md"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </div>
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold font-serif text-slate-900 mb-3 group-hover:text-[var(--color-primary,#0a61af)] transition-colors">
                {item.title}
              </h3>

              {/* Description */}
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6 font-sans">
                {item.description}
              </p>

              {/* Bullet Points */}
              <div className="mt-auto pt-4 border-t border-slate-100 space-y-2.5">
                {item.bulletPoints.map((point, pIdx) => (
                  <div key={pIdx} className="flex items-start gap-2 text-xs sm:text-xs text-slate-700 font-medium">
                    <CheckCircle2
                      className={`w-4 h-4 shrink-0 mt-0.5 ${
                        isProblem
                          ? "text-slate-400"
                          : "text-[var(--color-primary,#0a61af)]"
                      }`}
                    />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

export default memo(WhyTomishExistsMatrix);

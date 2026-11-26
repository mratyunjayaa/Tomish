import React, { memo, useState, useCallback } from "react";
import { CheckCircle2, ChevronRight } from "lucide-react";
import { PROGRESSION_STEPS } from "../../constants/visionData";

function SkillProgressionBar() {
  const [activeStepIndex, setActiveStepIndex] = useState(2);

  const activeStep = PROGRESSION_STEPS[activeStepIndex];
  const ActiveIcon = activeStep.icon;

  const handleSelectStep = useCallback((index) => {
    setActiveStepIndex(index);
  }, []);

  return (
    <div className="w-full font-sans space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {PROGRESSION_STEPS.map((item, index) => {
          const Icon = item.icon;
          const isActive = activeStepIndex === index;

          return (
            <button
              key={item.step}
              type="button"
              id={`stage-card-${item.step}`}
              onClick={() => handleSelectStep(index)}
              aria-pressed={isActive}
              aria-label={`Milestone ${item.step}: ${item.title}`}
              className={`text-left flex flex-col justify-between p-5 rounded-xl border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                isActive
                  ? "bg-navy text-white border-navy shadow-sm"
                  : "bg-white text-slate-700 border-slate-200 hover:border-primary/50"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span
                    className={`text-xs font-sans font-semibold tabular-nums ${
                      isActive ? "text-secondary" : "text-primary"
                    }`}
                  >
                    Step {String(item.step).padStart(2, "0")} · {item.phase}
                  </span>

                  <Icon
                    className={`w-4 h-4 shrink-0 ${
                      isActive ? "text-secondary" : "text-primary"
                    }`}
                    aria-hidden="true"
                  />
                </div>

                <h3
                  className={`text-base font-bold font-serif mb-1 ${
                    isActive ? "text-white" : "text-navy"
                  }`}
                >
                  {item.title}
                </h3>

                <p
                  className={`text-xs leading-relaxed ${
                    isActive ? "text-slate-200" : "text-slate-600"
                  }`}
                >
                  {item.desc}
                </p>
              </div>

              <div
                className={`mt-4 pt-3 border-t text-xs flex items-start gap-2 ${
                  isActive
                    ? "border-white/15 text-slate-200"
                    : "border-slate-100 text-slate-600"
                }`}
              >
                <CheckCircle2
                  className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                    isActive ? "text-secondary" : "text-primary"
                  }`}
                  aria-hidden="true"
                />
                <span>{item.outcome}</span>
              </div>
            </button>
          );
        })}
      </div>

      <div
        id="active-milestone-spotlight"
        className="rounded-xl bg-navy text-white p-6 sm:p-8 border border-slate-800"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-8 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-secondary">
              Milestone {String(activeStep.step).padStart(2, "0")} of 08 · {activeStep.phase}
            </p>

            <h3 className="text-xl sm:text-2xl font-bold font-serif text-white">
              {activeStep.title}: {activeStep.desc}
            </h3>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              At TOMISH, this stage supports students by {activeStep.outcome.toLowerCase()}—combining bilingual guidance, practical kits, and structured problem sets.
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col items-center justify-center p-5 rounded-xl bg-navy-light border border-white/10 text-center space-y-3.5">
            <div className="w-12 h-12 rounded-lg bg-primary flex items-center justify-center text-white">
              <ActiveIcon className="w-6 h-6" aria-hidden="true" />
            </div>

            <p className="text-sm font-semibold text-white tabular-nums">
              {String(activeStep.step).padStart(2, "0")} of 08
            </p>

            <div className="flex items-center gap-2">
              <button
                type="button"
                id="prev-milestone-btn"
                onClick={() =>
                  setActiveStepIndex((prev) =>
                    prev > 0 ? prev - 1 : PROGRESSION_STEPS.length - 1
                  )
                }
                className="px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
              >
                Previous
              </button>
              <button
                type="button"
                id="next-milestone-btn"
                onClick={() =>
                  setActiveStepIndex((prev) =>
                    prev < PROGRESSION_STEPS.length - 1 ? prev + 1 : 0
                  )
                }
                className="inline-flex items-center gap-1 px-3.5 py-2 rounded-lg bg-primary hover:bg-primary-hover text-white text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
              >
                <span>Next Step</span>
                <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default memo(SkillProgressionBar);

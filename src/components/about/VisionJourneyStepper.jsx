import React, { memo, useState, useCallback } from "react";
import { ChevronRight, CheckCircle2 } from "lucide-react";
import { VISION_JOURNEY_STAGES } from "../../constants/visionData";

function VisionJourneyStepper() {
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
    <div className="w-full font-sans space-y-6">
      <div
        role="tablist"
        aria-label="Founder vision 7-stage transformation journey"
        className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5"
      >
        {VISION_JOURNEY_STAGES.map((stage, idx) => {
          const Icon = stage.icon;
          const isActive = activeStageIndex === idx;

          return (
            <button
              key={stage.id}
              type="button"
              role="tab"
              id={`journey-tab-${stage.id}`}
              aria-selected={isActive}
              aria-controls={`journey-panel-${stage.id}`}
              tabIndex={isActive ? 0 : -1}
              onClick={() => handleSelectStage(idx)}
              onKeyDown={handleKeyDown}
              className={`flex flex-col items-center p-3.5 rounded-xl border transition-colors cursor-pointer text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                isActive
                  ? "bg-primary text-white border-primary shadow-xs"
                  : "bg-white text-slate-700 border-slate-200 hover:border-primary/50"
              }`}
            >
              <span
                className={`text-[11px] font-sans font-semibold mb-1.5 tabular-nums ${
                  isActive ? "text-secondary" : "text-slate-400"
                }`}
              >
                {stage.step}
              </span>

              <div
                className={`w-8 h-8 rounded-lg flex items-center justify-center mb-1.5 ${
                  isActive
                    ? "bg-white/15 text-white"
                    : "bg-surface-tint text-primary"
                }`}
              >
                <Icon className="w-4 h-4" aria-hidden="true" />
              </div>

              <span className="text-[11px] font-semibold leading-tight">
                {stage.label}
              </span>
            </button>
          );
        })}
      </div>

      <div
        id={`journey-panel-${activeStage.id}`}
        role="tabpanel"
        aria-labelledby={`journey-tab-${activeStage.id}`}
        className="rounded-xl bg-white border border-slate-200 p-6 sm:p-8 shadow-xs"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          <div className="lg:col-span-8 space-y-3.5">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-primary">
              <span className="tabular-nums">Phase {activeStage.step} of 07</span>
              <span aria-hidden="true">·</span>
              <span>{activeStage.tagline}</span>
            </div>

            <h3 className="text-xl sm:text-2xl font-bold text-navy font-serif leading-snug">
              {activeStage.title}
            </h3>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
              {activeStage.summary}
            </p>

            <div className="flex items-center gap-2 pt-1 text-xs sm:text-sm font-semibold text-navy">
              <CheckCircle2 className="w-4 h-4 shrink-0 text-primary" aria-hidden="true" />
              <span>{activeStage.actionHighlight}</span>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col items-center justify-center p-6 rounded-xl bg-slate-50 border border-slate-200 text-center space-y-4">
            <div className="w-12 h-12 rounded-lg bg-primary text-white flex items-center justify-center">
              <ActiveIcon className="w-6 h-6" aria-hidden="true" />
            </div>

            <div>
              <p className="text-xs font-sans font-semibold text-slate-500">
                Step {activeStage.step}
              </p>
              <p className="text-sm font-bold text-navy mt-0.5">
                {activeStage.label}
              </p>
            </div>

            <div className="flex items-center gap-2 pt-1">
              <button
                type="button"
                onClick={handlePrevStage}
                aria-label="Previous transformation stage"
                className="px-3.5 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-navy text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                Previous
              </button>
              <button
                type="button"
                onClick={handleNextStage}
                aria-label="Next transformation stage"
                className="inline-flex items-center gap-1 px-4 py-2 rounded-lg bg-primary hover:bg-primary-hover text-white text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <span>Next Stage</span>
                <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default memo(VisionJourneyStepper);

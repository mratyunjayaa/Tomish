import React, { memo } from "react";
import { CheckCircle2 } from "lucide-react";
import { PROBLEM_SOLUTION_OUTCOME } from "../../constants/visionData";

function WhyTomishExistsMatrix() {
  return (
    <div className="w-full font-sans">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        {PROBLEM_SOLUTION_OUTCOME.map((item) => {
          const Icon = item.icon;
          const isProblem = item.id === "problem";

          return (
            <div
              key={item.id}
              className="flex flex-col h-full rounded-xl p-6 sm:p-7 bg-white border border-slate-200 shadow-xs"
            >
              <div className="flex items-center justify-between gap-3 mb-4">
                <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                  {item.badge}
                </span>

                <div
                  className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                    isProblem
                      ? "bg-slate-100 text-slate-700"
                      : "bg-surface-tint text-primary border border-secondary/60"
                  }`}
                >
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
              </div>

              <h3 className="text-lg sm:text-xl font-bold font-serif text-navy mb-2.5">
                {item.title}
              </h3>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-5">
                {item.description}
              </p>

              <ul className="mt-auto pt-4 border-t border-slate-100 space-y-2.5">
                {item.bulletPoints.map((point) => (
                  <li key={point} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                    <CheckCircle2
                      className={`w-4 h-4 shrink-0 mt-0.5 ${
                        isProblem ? "text-slate-400" : "text-primary"
                      }`}
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default memo(WhyTomishExistsMatrix);

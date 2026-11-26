import React, { memo, useState, useCallback } from "react";
import { CheckCircle2, ChevronDown } from "lucide-react";
import { IMPACT_DOMAINS } from "../../constants/visionData";

const ImpactCard = memo(function ImpactCard({ domain, isExpanded, onToggle }) {
  const Icon = domain.icon;

  return (
    <div
      className={`h-full rounded-xl p-6 flex flex-col justify-between border bg-white transition-colors ${
        isExpanded
          ? "border-primary shadow-sm"
          : "border-slate-200 hover:border-slate-300"
      }`}
    >
      <div>
        <div className="flex items-center justify-between gap-2 mb-4">
          <div className="w-10 h-10 rounded-lg bg-surface-tint border border-secondary/60 flex items-center justify-center text-primary shrink-0">
            <Icon className="w-5 h-5" aria-hidden="true" />
          </div>

          <span className="text-xs font-semibold text-slate-500">
            {domain.category}
          </span>
        </div>

        <h3 className="text-lg font-bold font-serif text-navy mb-2">
          {domain.title}
        </h3>

        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          {domain.shortDesc}
        </p>

        {isExpanded && (
          <div className="pt-4 mt-4 border-t border-slate-100 space-y-3">
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              {domain.fullDesc}
            </p>

            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-primary">
                Core Modules
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {domain.keyConcepts.map((concept) => (
                  <div key={concept} className="flex items-center gap-1.5 text-xs text-slate-700">
                    <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0" aria-hidden="true" />
                    <span>{concept}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isExpanded}
        className="mt-5 pt-3 border-t border-slate-100 w-full flex items-center justify-between text-xs font-semibold text-primary hover:text-primary-hover cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-md"
      >
        <span>{isExpanded ? "Hide Modules" : "View Core Modules"}</span>
        <ChevronDown
          className={`w-4 h-4 transition-transform duration-150 ${
            isExpanded ? "rotate-180" : ""
          }`}
          aria-hidden="true"
        />
      </button>
    </div>
  );
});

function ImpactDomainsGrid() {
  const [expandedId, setExpandedId] = useState("ai");

  const handleToggleCard = useCallback((id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  }, []);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {IMPACT_DOMAINS.map((domain) => (
        <ImpactCard
          key={domain.id}
          domain={domain}
          isExpanded={expandedId === domain.id}
          onToggle={() => handleToggleCard(domain.id)}
        />
      ))}
    </div>
  );
}

export default memo(ImpactDomainsGrid);

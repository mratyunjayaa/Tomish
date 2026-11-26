import React, { memo, useState } from "react";
import { Cpu } from "lucide-react";
import { TECH_ORBIT_NODES, IMPACT_DOMAINS } from "../../constants/visionData";

const DOMAIN_ID_MAP = {
  cyber: "cybersecurity",
};

function TechCoreVisual() {
  const [activeNode, setActiveNode] = useState(TECH_ORBIT_NODES[0]?.id || "ai");
  const mappedId = DOMAIN_ID_MAP[activeNode] || activeNode;
  const activeDomain =
    IMPACT_DOMAINS.find((d) => d.id === mappedId) || IMPACT_DOMAINS[0];

  return (
    <div className="w-full h-full rounded-xl bg-navy text-white border border-slate-800 p-6 sm:p-7 flex flex-col justify-between gap-5">
      <div className="space-y-5">
        <div className="flex items-center gap-3.5 pb-4 border-b border-white/10">
          <div className="w-11 h-11 rounded-lg bg-primary flex items-center justify-center text-white shrink-0">
            <Cpu className="w-6 h-6" aria-hidden="true" />
          </div>
          <div>
            <h3 className="text-base font-bold font-serif text-white">
              Core STEM Lab Pillars
            </h3>
            <p className="text-xs text-slate-300">
              Six integrated technology tracks taught through hands-on projects
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {TECH_ORBIT_NODES.map((node) => {
            const Icon = node.icon;
            const isSelected = activeNode === node.id;

            return (
              <button
                key={node.id}
                type="button"
                onClick={() => setActiveNode(node.id)}
                aria-pressed={isSelected}
                className={`flex items-center gap-2.5 p-3 rounded-lg border text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary ${
                  isSelected
                    ? "bg-primary border-primary text-white"
                    : "bg-navy-light border-white/10 text-slate-200 hover:border-white/25"
                }`}
              >
                <Icon className="w-4 h-4 shrink-0 text-secondary" aria-hidden="true" />
                <span className="text-xs font-semibold truncate">{node.label}</span>
              </button>
            );
          })}
        </div>

        {activeDomain && (
          <div className="rounded-lg bg-navy-light border border-white/10 p-4 space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-wider text-secondary">
              {activeDomain.title}
            </p>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
              {activeDomain.shortDesc}
            </p>
          </div>
        )}
      </div>

      <p className="text-xs text-slate-300 leading-relaxed border-t border-white/10 pt-4">
        Every track combines classroom hardware kits, guided coding exercises, and mentor evaluations so students apply theory to real prototypes.
      </p>
    </div>
  );
}

export default memo(TechCoreVisual);

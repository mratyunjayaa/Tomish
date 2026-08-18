import React, { memo, useState, useCallback } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { CheckCircle2, ChevronDown } from "lucide-react";
import { IMPACT_DOMAINS } from "../../constants/visionData";

const ImpactCard = memo(function ImpactCard({ domain, index, isExpanded, onToggle, prefersReducedMotion }) {
  const Icon = domain.icon;

  const handleMouseMove = (e) => {
    const { currentTarget, clientX, clientY } = e;
    const { left, top } = currentTarget.getBoundingClientRect();
    const x = clientX - left;
    const y = clientY - top;
    currentTarget.style.setProperty("--mouse-x", `${x}px`);
    currentTarget.style.setProperty("--mouse-y", `${y}px`);
  };

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="h-full"
    >
      <div
        onMouseMove={handleMouseMove}
        onClick={onToggle}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onToggle();
          }
        }}
        tabIndex={0}
        role="button"
        aria-expanded={isExpanded}
        className={`group relative h-full rounded-2xl p-6 sm:p-7 flex flex-col justify-between overflow-hidden cursor-pointer transition-all duration-300 border bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary,#0a61af)] ${
          isExpanded
            ? "border-[var(--color-primary,#0a61af)] shadow-xl shadow-[var(--color-primary,#0a61af)]/10 ring-1 ring-[var(--color-primary,#0a61af)]/20"
            : "border-slate-200/85 shadow-sm hover:shadow-xl hover:-translate-y-1"
        }`}
      >
        {/* Dynamic Spotlight Radial Hover Effect */}
        <div
          className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: `radial-gradient(400px circle at var(--mouse-x, 0px) var(--mouse-y, 0px), rgba(10, 97, 175, 0.08), transparent 80%)`
          }}
        />

        <div className="relative z-10 flex flex-col h-full justify-between space-y-4">
          <div>
            {/* Header: Icon & Category Tag */}
            <div className="flex items-center justify-between gap-2 mb-4">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center text-white shadow-md transition-transform group-hover:scale-105 duration-300"
                style={{
                  background: "linear-gradient(135deg, var(--color-primary, #0a61af), var(--color-accent, #4381b0))"
                }}
              >
                <Icon className="w-6 h-6" />
              </div>

              <span
                className="px-3 py-1 rounded-full text-[11px] font-mono font-medium tracking-wide uppercase border"
                style={{
                  backgroundColor: "rgba(185, 215, 234, 0.25)",
                  borderColor: "var(--color-secondary, #b9d7ea)",
                  color: "var(--color-primary, #0a61af)"
                }}
              >
                {domain.category}
              </span>
            </div>

            {/* Title */}
            <h3 className="text-lg sm:text-xl font-bold font-serif text-slate-900 mb-2 group-hover:text-[var(--color-primary,#0a61af)] transition-colors duration-200">
              {domain.title}
            </h3>

            {/* Short Description */}
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-sans">
              {domain.shortDesc}
            </p>

            {/* Expandable Deep Details */}
            <AnimatePresence>
              {isExpanded && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.25 }}
                  className="overflow-hidden pt-4 mt-3 border-t border-slate-100 space-y-3"
                >
                  <p className="text-xs text-slate-700 leading-relaxed font-sans">
                    {domain.fullDesc}
                  </p>

                  <div className="space-y-1.5 pt-1">
                    <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-[var(--color-primary,#0a61af)] block">
                      Core Modules:
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                      {domain.keyConcepts.map((concept, i) => (
                        <div key={i} className="flex items-center gap-1.5 text-[11px] text-slate-600">
                          <CheckCircle2 className="w-3 h-3 text-[var(--color-primary,#0a61af)] shrink-0" />
                          <span>{concept}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Footer Toggle Indicator */}
          <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-[var(--color-primary,#0a61af)]">
            <span className="flex items-center gap-1">
              {isExpanded ? "Hide Details" : "Explore Curriculum Focus"}
            </span>
            <div
              className={`w-7 h-7 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 group-hover:bg-[var(--color-primary,#0a61af)] group-hover:text-white transition-all duration-200 ${
                isExpanded ? "bg-[var(--color-primary,#0a61af)] text-white rotate-180" : ""
              }`}
            >
              <ChevronDown className="w-4 h-4" />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
});

function ImpactDomainsGrid() {
  const prefersReducedMotion = useReducedMotion();
  const [expandedId, setExpandedId] = useState("ai");

  const handleToggleCard = useCallback((id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  }, []);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
      {IMPACT_DOMAINS.map((domain, index) => (
        <ImpactCard
          key={domain.id}
          domain={domain}
          index={index}
          isExpanded={expandedId === domain.id}
          onToggle={() => handleToggleCard(domain.id)}
          prefersReducedMotion={prefersReducedMotion}
        />
      ))}
    </div>
  );
}

export default memo(ImpactDomainsGrid);

import React, { memo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Cpu } from "lucide-react";
import { TECH_ORBIT_NODES } from "../../constants/visionData";

function TechCoreVisual() {
  const prefersReducedMotion = useReducedMotion();
  const [activeNode, setActiveNode] = useState(null);

  return (
    <div className="relative w-full max-w-xl mx-auto flex items-center justify-center min-h-[360px] sm:min-h-[420px] select-none py-6">
      {/* Ambient Radial Depth Glows */}
      <div 
        className="absolute w-72 h-72 rounded-full blur-[100px] pointer-events-none opacity-25"
        style={{ backgroundColor: "var(--color-primary, #0a61af)" }}
      />
      <div 
        className="absolute w-56 h-56 rounded-full blur-[80px] pointer-events-none opacity-20"
        style={{ backgroundColor: "var(--color-secondary, #b9d7ea)" }}
      />

      {/* Orbit Rings (CSS Layered Perspective Rings) */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        {/* Outer Orbit Track */}
        <div 
          className="w-[280px] sm:w-[360px] h-[280px] sm:h-[360px] rounded-full border border-dashed border-[var(--color-primary,#0a61af)]/25 animate-[spin_60s_linear_infinite]"
          style={{ animationDuration: prefersReducedMotion ? "0s" : "60s" }}
        />
        {/* Middle Orbit Track */}
        <div 
          className="absolute w-[200px] sm:w-[260px] h-[200px] sm:h-[260px] rounded-full border border-[var(--color-secondary,#b9d7ea)]/40 animate-[spin_40s_linear_infinite_reverse]"
          style={{ animationDuration: prefersReducedMotion ? "0s" : "40s" }}
        />
        {/* Inner Pulse Ring */}
        <div 
          className="absolute w-[130px] sm:w-[170px] h-[130px] sm:h-[170px] rounded-full border border-[var(--color-primary,#0a61af)]/20 animate-pulse"
        />
      </div>

      {/* Central 3D Technology Core */}
      <motion.div
        initial={prefersReducedMotion ? false : { scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6 }}
        whileHover={prefersReducedMotion ? {} : { scale: 1.05 }}
        className="relative z-20 flex flex-col items-center justify-center w-32 h-32 sm:w-36 sm:h-36 rounded-3xl bg-white/95 backdrop-blur-md border border-[var(--color-secondary,#b9d7ea)] shadow-xl shadow-[var(--color-primary,#0a61af)]/15 cursor-pointer text-center p-3 transition-shadow duration-300"
      >
        {/* Core Glowing Orb */}
        <div 
          className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center text-white shadow-md mb-1.5"
          style={{
            background: "linear-gradient(135deg, var(--color-primary, #0a61af), var(--color-accent, #4381b0))"
          }}
        >
          <Cpu className="w-6 h-6 sm:w-7 sm:h-7 animate-pulse" />
        </div>
        
        <span className="text-[11px] sm:text-xs font-bold font-serif text-slate-900 tracking-tight leading-tight">
          AI + Robotics
        </span>
        <span className="text-[9px] sm:text-[10px] font-mono text-[var(--color-primary,#0a61af)] font-semibold uppercase tracking-wider">
          Human Potential
        </span>
      </motion.div>

      {/* Floating Orbiting Satellite Nodes */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        {TECH_ORBIT_NODES.map((node) => {
          const Icon = node.icon;
          const isHovered = activeNode === node.id;

          return (
            <motion.div
              key={node.id}
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0 }}
              animate={
                prefersReducedMotion
                  ? { opacity: 1, scale: 1 }
                  : {
                      opacity: 1,
                      scale: 1,
                      x: node.xOffset,
                      y: node.yOffset
                    }
              }
              transition={{
                duration: 0.5,
                delay: node.delay
              }}
              style={
                prefersReducedMotion
                  ? {
                      transform: `translate(${node.xOffset}px, ${node.yOffset}px)`
                    }
                  : undefined
              }
              className="absolute pointer-events-auto"
            >
              <motion.button
                type="button"
                onMouseEnter={() => setActiveNode(node.id)}
                onMouseLeave={() => setActiveNode(null)}
                onFocus={() => setActiveNode(node.id)}
                onBlur={() => setActiveNode(null)}
                whileHover={prefersReducedMotion ? {} : { scale: 1.15, y: -3 }}
                whileTap={prefersReducedMotion ? {} : { scale: 0.95 }}
                aria-label={`Technology discipline: ${node.label}`}
                className={`flex items-center gap-2 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-xl border backdrop-blur-md shadow-md transition-all duration-300 cursor-pointer ${
                  isHovered
                    ? "bg-[var(--color-primary,#0a61af)] text-white border-[var(--color-primary,#0a61af)] shadow-lg shadow-[var(--color-primary,#0a61af)]/25 ring-2 ring-[var(--color-secondary,#b9d7ea)]"
                    : "bg-white/90 text-slate-700 border-slate-200/90 hover:border-[var(--color-primary,#0a61af)]/40 hover:bg-white"
                }`}
              >
                <div 
                  className={`w-5 h-5 sm:w-6 sm:h-6 rounded-lg flex items-center justify-center text-xs transition-colors ${
                    isHovered ? "bg-white/20 text-white" : "bg-[var(--color-secondary,#b9d7ea)]/30 text-[var(--color-primary,#0a61af)]"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                </div>
                <span className="text-[11px] sm:text-xs font-semibold whitespace-nowrap font-sans">
                  {node.label}
                </span>
              </motion.button>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

export default memo(TechCoreVisual);

import React, { memo } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Landmark, TrendingUp, ShieldCheck, Users } from "lucide-react";

const VIKSIT_PILLARS = [
  {
    icon: Users,
    title: "Grassroots Talent Cultivation",
    desc: "Nurturing deep technical literacy across non-metro and rural schools to democratize India's future innovation talent pool."
  },
  {
    icon: TrendingUp,
    title: "Hands-On Maker Mindset",
    desc: "Shifting the paradigm from rote theory to active physical prototyping with microcontrollers, sensors, and real software logic."
  },
  {
    icon: ShieldCheck,
    title: "Self-Reliant Innovation",
    desc: "Empowering students with practical problem-solving capabilities to build indigenous solutions for local agriculture, climate, and community safety."
  }
];

function ViksitBharatSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="w-full font-sans">
      <div className="rounded-3xl bg-gradient-to-br from-white via-slate-50 to-blue-50/40 border border-slate-200/90 p-8 sm:p-10 lg:p-12 shadow-xl shadow-[var(--color-primary,#0a61af)]/5 relative overflow-hidden">
        {/* Background Subtle Flag Accent Watermark using Toimish Theme Palette */}
        <div 
          className="pointer-events-none absolute -right-20 -bottom-20 w-80 h-80 rounded-full blur-[100px] opacity-15"
          style={{ backgroundColor: "var(--color-primary, #0a61af)" }}
        />

        <div className="relative z-10 space-y-8">
          {/* Header */}
          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[var(--color-secondary,#b9d7ea)] bg-white text-[var(--color-primary,#0a61af)] text-xs font-mono font-bold uppercase tracking-wider shadow-2xs">
              <Landmark className="w-3.5 h-3.5" />
              <span>National Vision Alignment</span>
            </div>

            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-serif text-slate-900 leading-tight">
              Building Skills for a Future-Ready India &amp;{" "}
              <span className="text-[var(--color-primary,#0a61af)]">
                Viksit Bharat 2047
              </span>
            </h3>

            <p className="text-xs sm:text-sm md:text-base text-slate-600 leading-relaxed font-sans">
              As India progresses toward its centennial milestone in 2047, technological sovereignty and economic self-reliance depend on empowering today&apos;s learners. TOMISH is dedicated to building an accessible, high-standard educational foundation so every student—regardless of geography or economic background—can become an active contributor to India&apos;s knowledge economy.
            </p>
          </div>

          {/* Pillars Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
            {VIKSIT_PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={idx}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: idx * 0.1 }}
                  className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-sm hover:shadow-md hover:border-[var(--color-primary,#0a61af)]/40 transition-all space-y-3"
                >
                  <div 
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-white shadow-sm"
                    style={{
                      background: "linear-gradient(135deg, var(--color-primary, #0a61af), var(--color-accent, #4381b0))"
                    }}
                  >
                    <Icon className="w-5 h-5" />
                  </div>

                  <h4 className="text-base font-bold font-serif text-slate-900">
                    {pillar.title}
                  </h4>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {pillar.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default memo(ViksitBharatSection);

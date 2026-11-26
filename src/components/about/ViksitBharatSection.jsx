import React, { memo } from "react";
import { TrendingUp, ShieldCheck, Users } from "lucide-react";

const VIKSIT_PILLARS = [
  {
    icon: Users,
    title: "Grassroots Talent Cultivation",
    desc: "Nurturing practical technical literacy across non-metro and rural schools to broaden India's innovation talent pool.",
  },
  {
    icon: TrendingUp,
    title: "Hands-On Maker Mindset",
    desc: "Shifting classrooms from rote memorization to physical prototyping with microcontrollers, sensors, and software logic.",
  },
  {
    icon: ShieldCheck,
    title: "Self-Reliant Innovation",
    desc: "Equipping students with problem-solving skills to build practical solutions for agriculture, energy, and local community needs.",
  },
];

function ViksitBharatSection() {
  return (
    <div className="w-full font-sans">
      <div className="rounded-xl bg-slate-50 border border-slate-200 p-6 sm:p-10 space-y-8">
        <div className="max-w-3xl space-y-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            National Vision Alignment
          </p>

          <h2
            id="viksit-heading"
            className="text-2xl sm:text-3xl font-bold font-serif text-navy leading-tight"
          >
            Building Skills for a Future-Ready India &amp; Viksit Bharat 2047
          </h2>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            TOMISH is dedicated to building an accessible, practical STEM foundation so students—regardless of geography or school budget—can become active contributors to India&apos;s technological growth.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {VIKSIT_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="p-6 rounded-xl bg-white border border-slate-200 shadow-xs space-y-3"
              >
                <div className="w-10 h-10 rounded-lg bg-surface-tint border border-secondary/60 flex items-center justify-center text-primary">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>

                <h3 className="text-base font-bold font-serif text-navy">
                  {pillar.title}
                </h3>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default memo(ViksitBharatSection);

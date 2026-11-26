import React, { memo } from "react";
import { statsData, PARTNER_SCHOOLS } from "../constants/featureData";

function StateBar() {
  return (
    <section
      aria-label="Verified School Reach and Partner Institutions"
      className="w-full bg-white border-b border-slate-200 font-sans"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
        {/* Verified Reach Numbers */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {statsData.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.id}
                className="flex items-center gap-3.5"
              >
                <div className="w-10 h-10 rounded-lg bg-surface-tint border border-secondary/60 flex items-center justify-center text-primary shrink-0">
                  {Icon && <Icon className="w-5 h-5" aria-hidden="true" />}
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-bold tracking-tight text-navy tabular-nums leading-none">
                    {stat.value}
                  </p>
                  <p className="text-xs sm:text-sm font-medium text-slate-600 mt-1">
                    {stat.label}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Partner Schools & Featured Principal Endorsement */}
        <div className="pt-7 border-t border-slate-200 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          <div className="lg:col-span-7 space-y-2.5">
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">
              Verified Partner Institutions
            </p>
            <p className="text-sm text-slate-700 leading-relaxed">
              {PARTNER_SCHOOLS.slice(0, 6).join(" · ")}
            </p>
          </div>

          <blockquote className="lg:col-span-5 rounded-xl bg-slate-50 border border-slate-200 p-4 sm:p-5">
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              &ldquo;The STEM lab established by TOMISH Solutions has become the center of innovation in our school. Their teacher training and support have been outstanding.&rdquo;
            </p>
            <footer className="mt-2.5 text-xs font-semibold text-navy">
              Mahendra Barasiwal — <span className="font-normal text-slate-600">Principal, Jawahar Navodaya Vidyalaya, Mahisagar</span>
            </footer>
          </blockquote>
        </div>
      </div>
    </section>
  );
}

export default memo(StateBar);
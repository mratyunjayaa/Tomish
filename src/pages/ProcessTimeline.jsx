import React, { memo } from "react";
import { Link } from "react-router-dom";
import {
  UserPlus,
  UserCheck,
  GraduationCap,
  MonitorPlay,
  ClipboardCheck,
  BarChart3,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

const PARTNERSHIP_STEPS = [
  {
    id: 1,
    stepNumber: "01",
    title: "School Registration & Assessment",
    description:
      "Begin with an introductory consultation tailored to your school's board requirements, grade levels, and timetable slots.",
    icon: UserPlus,
  },
  {
    id: 2,
    stepNumber: "02",
    title: "Dedicated Program Manager",
    description:
      "A single Program Manager oversees hardware kit logistics, academic scheduling, and milestone delivery.",
    icon: UserCheck,
  },
  {
    id: 3,
    stepNumber: "03",
    title: "Trainer Recruitment & Faculty Enablement",
    description:
      "TOMISH deploys vetted STEM educators or trains your existing faculty with structured hands-on workshops.",
    icon: GraduationCap,
  },
  {
    id: 4,
    stepNumber: "04",
    title: "On-Campus Practical Classes",
    description:
      "Students build circuits, sensors, and AI/robotics models directly inside your school campus in small kit teams.",
    icon: MonitorPlay,
  },
  {
    id: 5,
    stepNumber: "05",
    title: "Regular Quality Audits",
    description:
      "Scheduled classroom observations, mentor evaluations, and lab checks maintain consistent teaching quality.",
    icon: ClipboardCheck,
  },
  {
    id: 6,
    stepNumber: "06",
    title: "Progress Tracking & Certifications",
    description:
      "School leadership monitors attendance, project completion, and student certificates across the academic year.",
    icon: BarChart3,
  },
];

function ProcessTimeline() {
  return (
    <section
      id="partnership"
      aria-labelledby="partnership-heading"
      className="w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-slate-50 font-sans border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">
              How Partnership Works
            </p>
            <h2
              id="partnership-heading"
              className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold tracking-tight text-navy [text-wrap:balance]"
            >
              From Initial Consultation to Certified Student Outcomes
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              TOMISH manages curriculum delivery, educator deployment, classroom audits, and student assessment across six clear phases.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm font-medium text-slate-700">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
              Turnkey onboarding
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
              Ongoing mentor audits
            </span>
          </div>
        </div>

        {/* Clean 6-Step Grid (Replaces circular animation and stock images) */}
        <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {PARTNERSHIP_STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <li
                key={step.id}
                className="rounded-xl bg-white border border-slate-200 p-6 shadow-xs flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-surface-tint border border-secondary/60 flex items-center justify-center text-primary shrink-0">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <span className="text-xs font-sans font-bold text-primary tabular-nums">
                      Step {step.stepNumber}
                    </span>
                  </div>

                  <h3 className="font-serif text-base sm:text-lg font-bold text-navy mb-2">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>

        <div className="rounded-xl bg-navy text-white p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-2xl">
            <h3 className="text-xl sm:text-2xl font-serif font-bold text-white [text-wrap:balance]">
              Ready to launch a STEM &amp; Robotics Lab at your school?
            </h3>
            <p className="text-sm text-slate-300">
              Schedule an on-campus or virtual walkthrough with our academic implementation team.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-primary hover:bg-primary-hover text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-navy"
          >
            <span>Book a School Demo</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default memo(ProcessTimeline);

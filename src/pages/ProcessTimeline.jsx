import React, { memo } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import {
  UserPlus,
  UserCheck,
  GraduationCap,
  MonitorPlay,
  ClipboardCheck,
  BarChart3,
  ArrowRight,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import CircularProcessWheel from "../components/common/CircularProcessWheel";

// Steps Data with tags for enhanced visual storytelling
const stepsData = [
  {
    id: 1,
    stepNumber: "01",
    phase: "Phase 1",
    title: "School signs-up with TOMISH",
    description: "Begin your journey with a simple registration process tailored to your school's vision and requirements.",
    tag: "Instant Onboarding",
    icon: UserPlus,
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: 2,
    stepNumber: "02",
    phase: "Phase 2",
    title: "Program Manager is assigned",
    description: "Get a dedicated expert to oversee curriculum delivery, logistics, and milestone tracking.",
    tag: "Dedicated Oversight",
    icon: UserCheck,
    image:
      "https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: 3,
    stepNumber: "03",
    phase: "Phase 3",
    title: "Teacher is recruited and trained",
    description: "We carefully select, vet, and prepare certified educators specialized in robotics and AI learning.",
    tag: "Certified Trainers",
    icon: GraduationCap,
    image:
      "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: 4,
    stepNumber: "04",
    phase: "Phase 4",
    title: "Teacher starts classes offline Mode",
    description: "Seamless classroom execution with hands-on STEM hardware kits and modern experiential learning.",
    tag: "Active Classroom",
    icon: MonitorPlay,
    image:
      "https://images.unsplash.com/photo-1571260899304-425eee4c7efc?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: 5,
    stepNumber: "05",
    phase: "Phase 5",
    title: "Regular audits by Program Manager",
    description: "Continuous quality assurance, classroom assessments, and mentor evaluations for optimal impact.",
    tag: "Quality Assurance",
    icon: ClipboardCheck,
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: 6,
    stepNumber: "06",
    phase: "Phase 6",
    title: "School tracks progress over platform",
    description: "Monitor student participation, skill acquisitions, and learning metrics through real-time dashboards.",
    tag: "Live Analytics",
    icon: BarChart3,
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600&auto=format&fit=crop",
  },
];

function ProcessTimeline() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section 
      className="relative w-full py-20 sm:py-24 overflow-hidden bg-slate-50 font-sans text-slate-800 border-t border-slate-200/60"
      aria-label="How TOMISH Works Process"
    >
      {/* Background Atmosphere & Ambient Theme Glows */}
      <div 
        className="pointer-events-none absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full blur-[140px]"
        style={{ backgroundColor: "var(--color-primary, #0a61af)", opacity: 0.07 }}
      />
      <div 
        className="pointer-events-none absolute top-1/2 -right-40 h-[600px] w-[600px] rounded-full blur-[150px]"
        style={{ backgroundColor: "var(--color-accent, #4381b0)", opacity: 0.06 }}
      />
      <div 
        className="pointer-events-none absolute -bottom-40 left-1/4 h-[500px] w-[500px] rounded-full blur-[140px]"
        style={{ backgroundColor: "var(--color-secondary, #b9d7ea)", opacity: 0.12 }}
      />

      {/* Background Precision Dot Grid Pattern */}
      <div 
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage: `radial-gradient(rgba(10, 97, 175, 0.6) 1px, transparent 1px)`,
          backgroundSize: "28px 28px",
        }}
      />

      <div className="relative mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 z-10">
        
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center mb-10 sm:mb-14">
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.4 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[var(--color-secondary,#b9d7ea)] bg-white text-[var(--color-primary,#0a61af)] text-xs font-mono font-semibold uppercase tracking-wider shadow-xs mb-4"
          >
            <Sparkles className="w-3.5 h-3.5 text-[var(--color-primary,#0a61af)]" />
            <span>Implementation Framework</span>
          </motion.div>

          <motion.h2
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.4, delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight font-serif text-slate-900 leading-tight"
          >
            Empowering Success with{" "}
            <span 
              className="relative inline-block text-[var(--color-primary,#0a61af)]"
            >
              TOMISH Solutions
              <span 
                className="absolute -bottom-1 left-0 right-0 h-1 rounded-full opacity-60"
                style={{ backgroundColor: "var(--color-secondary, #b9d7ea)" }}
              />
            </span>
          </motion.h2>

          <motion.p
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.4, delay: 0.2 }}
            className="mt-4 text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed font-sans"
          >
            We take end-to-end responsibility for STEM curriculum delivery, educator deployment, continuous quality audits, and verifiable student outcomes.
          </motion.p>
        </div>

        {/* Circular Orbital Process Wheel */}
        <div className="w-full">
          <CircularProcessWheel steps={stepsData} />
        </div>

        {/* Bottom Milestone Completion Badge & Call-To-Action */}
        <motion.div 
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.5, delay: 0.3 }}
          className="mt-16 sm:mt-20 text-center relative z-20"
        >
          {/* Supporting Micro-Trust Signals */}
          <div className="mb-6 flex flex-wrap items-center justify-center gap-4 sm:gap-8 text-xs font-medium text-slate-600">
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[var(--color-primary,#0a61af)]" />
              <span>Zero Setup Friction</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[var(--color-primary,#0a61af)]" />
              <span>Dedicated Mentor Support</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[var(--color-primary,#0a61af)]" />
              <span>Transparent Analytics</span>
            </div>
          </div>

          {/* CTA Button */}
          <motion.div
            whileHover={shouldReduceMotion ? {} : { scale: 1.03 }}
            whileTap={shouldReduceMotion ? {} : { scale: 0.97 }}
            className="inline-block"
          >
            <Link
              to="/contact"
              className="inline-flex items-center gap-2.5 rounded-2xl px-8 py-3.5 text-sm sm:text-base font-semibold text-white shadow-xl transition-all duration-300 active:scale-95 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--color-primary,#0a61af)]"
              style={{
                background: "linear-gradient(135deg, var(--color-primary, #0a61af), var(--color-accent, #4381b0))",
                boxShadow: "0 12px 25px -5px rgba(10, 97, 175, 0.35)",
              }}
            >
              <span>Get Started Today with TOMISH</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}

export default memo(ProcessTimeline);


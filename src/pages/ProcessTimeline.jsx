import React, { useState, useEffect, memo } from "react";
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
  ChevronRight,
  Orbit,
  ListOrdered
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
  const [activeView, setActiveView] = useState("circle"); // "circle" or "timeline"
  const [hoveredId, setHoveredId] = useState(null);
  const shouldReduceMotion = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const checkIsDesktop = () => {
      setIsDesktop(window.innerWidth >= 768);
    };
    checkIsDesktop();
    window.addEventListener("resize", checkIsDesktop);
    return () => window.removeEventListener("resize", checkIsDesktop);
  }, []);

  return (
    <section 
      className="relative w-full py-20 sm:py-24 overflow-hidden bg-slate-50 font-sans text-slate-800 border-t border-slate-200/60"
      aria-label="How TOMISH Works Process Timeline"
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

          {/* Interactive Layout View Switcher */}
          <div className="mt-8 flex items-center justify-center">
            <div className="inline-flex items-center p-1.5 rounded-2xl bg-white border border-slate-200 shadow-sm gap-1">
              <button
                type="button"
                id="view-circular-mode-btn"
                onClick={() => setActiveView("circle")}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  activeView === "circle"
                    ? "bg-[var(--color-primary,#0a61af)] text-white shadow-sm"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                }`}
              >
                <Orbit className="w-4 h-4" />
                <span>Circular Process Wheel</span>
              </button>

              <button
                type="button"
                id="view-timeline-mode-btn"
                onClick={() => setActiveView("timeline")}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  activeView === "timeline"
                    ? "bg-[var(--color-primary,#0a61af)] text-white shadow-sm"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                }`}
              >
                <ListOrdered className="w-4 h-4" />
                <span>Step-by-Step Pathway</span>
              </button>
            </div>
          </div>
        </div>

        {/* View Mode 1: Circular Orbital Process Wheel with Flubber Morphing */}
        {activeView === "circle" && (
          <motion.div
            key="circular-view"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="w-full"
          >
            <CircularProcessWheel steps={stepsData} />
          </motion.div>
        )}

        {/* View Mode 2: Step-by-Step Pathway Timeline */}
        {activeView === "timeline" && (
          <motion.div
            key="timeline-view"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="relative mx-auto"
          >
            {/* Central Track Spine */}
            <div className="relative">
              {/* Desktop Static Base Track */}
              <div 
                className="hidden md:block absolute left-1/2 top-6 bottom-6 w-1 -translate-x-1/2 rounded-full bg-slate-200/90" 
              />

              {/* Desktop Active Progress Line */}
              <motion.div
                initial={shouldReduceMotion ? { height: "100%" } : { height: "0%" }}
                whileInView={{ height: "100%" }}
                viewport={{ once: true }}
                transition={shouldReduceMotion ? { duration: 0 } : { duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                className="hidden md:block absolute left-1/2 top-6 bottom-6 w-1 -translate-x-1/2 rounded-full origin-top"
                style={{
                  background: "linear-gradient(to bottom, var(--color-primary, #0a61af), var(--color-accent, #4381b0) 50%, var(--color-secondary, #b9d7ea) 100%)",
                  boxShadow: "0 0 12px rgba(10, 97, 175, 0.35)",
                }}
              />

              {/* Mobile Static Base Track */}
              <div 
                className="block md:hidden absolute left-6 top-6 bottom-6 w-1 rounded-full bg-slate-200/90" 
              />

              {/* Mobile Active Progress Line */}
              <motion.div
                initial={shouldReduceMotion ? { height: "100%" } : { height: "0%" }}
                whileInView={{ height: "100%" }}
                viewport={{ once: true }}
                transition={shouldReduceMotion ? { duration: 0 } : { duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
                className="block md:hidden absolute left-6 top-6 bottom-6 w-1 rounded-full origin-top"
                style={{
                  background: "linear-gradient(to bottom, var(--color-primary, #0a61af), var(--color-accent, #4381b0) 50%, var(--color-secondary, #b9d7ea) 100%)",
                  boxShadow: "0 0 10px rgba(10, 97, 175, 0.3)",
                }}
              />

              {/* Timeline Steps Loop */}
              <div className="space-y-8 sm:space-y-12 lg:space-y-14">
                {stepsData.map((step, index) => {
                  const isLeft = index % 2 === 0;
                  const Icon = step.icon;
                  const isHovered = hoveredId === step.id;

                  const initialTransform = shouldReduceMotion
                    ? { opacity: 1, x: 0, y: 0 }
                    : {
                        opacity: 0,
                        x: isDesktop ? (isLeft ? -45 : 45) : 0,
                        y: isDesktop ? 15 : 30,
                      };

                  return (
                    <div
                      key={step.id}
                      className="relative flex flex-col md:flex-row items-start md:items-center justify-between group"
                      onMouseEnter={() => setHoveredId(step.id)}
                      onMouseLeave={() => setHoveredId(null)}
                    >
                      {/* Node / Milestone Badge */}
                      <div className="z-20 absolute left-6 -translate-x-1/2 md:left-1/2 md:-translate-x-1/2 top-4 md:top-1/2 md:-translate-y-1/2">
                        <motion.div
                          initial={shouldReduceMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true, margin: "-40px" }}
                          transition={
                            shouldReduceMotion
                              ? { duration: 0 }
                              : {
                                  duration: 0.5,
                                  delay: index * 0.1,
                                  type: "spring",
                                  stiffness: 300,
                                  damping: 20,
                                }
                          }
                          animate={
                            isHovered
                              ? {
                                  scale: 1.15,
                                  borderColor: "var(--color-primary, #0a61af)",
                                  boxShadow: "0 0 20px 4px rgba(10, 97, 175, 0.35)",
                                }
                              : {
                                  scale: 1,
                                  borderColor: "var(--color-secondary, #b9d7ea)",
                                  boxShadow: "0 4px 10px rgba(0, 0, 0, 0.06)",
                                }
                          }
                          className="relative flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-white border-2 transition-all duration-300"
                        >
                          <div 
                            className={`absolute inset-0 rounded-full transition-opacity duration-300 ${
                              isHovered ? "opacity-100 animate-ping" : "opacity-0"
                            }`}
                            style={{
                              backgroundColor: "rgba(10, 97, 175, 0.15)",
                              animationDuration: "2s",
                            }}
                          />

                          <div 
                            className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full text-xs sm:text-sm font-mono font-bold transition-colors duration-300 shadow-inner"
                            style={{
                              backgroundColor: isHovered ? "var(--color-primary, #0a61af)" : "rgba(185, 215, 234, 0.3)",
                              color: isHovered ? "#FFFFFF" : "var(--color-primary, #0a61af)",
                            }}
                          >
                            {step.stepNumber}
                          </div>
                        </motion.div>
                      </div>

                      {/* Horizontal Connector Stem (Desktop only) */}
                      <motion.div 
                        initial={shouldReduceMotion ? { opacity: 0.6, scaleX: 1 } : { opacity: 0, scaleX: 0 }}
                        whileInView={{ opacity: isHovered ? 1 : 0.6, scaleX: 1 }}
                        viewport={{ once: true, margin: "-40px" }}
                        transition={
                          shouldReduceMotion
                            ? { duration: 0 }
                            : { duration: 0.4, delay: index * 0.1 + 0.15 }
                        }
                        className={`hidden md:block absolute top-1/2 -translate-y-1/2 h-0.5 transition-all duration-300 ${
                          isLeft 
                            ? "right-1/2 mr-6 w-8 origin-right" 
                            : "left-1/2 ml-6 w-8 origin-left"
                        }`}
                        style={{
                          backgroundColor: isHovered ? "var(--color-primary, #0a61af)" : "var(--color-secondary, #b9d7ea)",
                        }}
                      />

                      {/* Step Card Container */}
                      <div
                        className={`w-full pl-16 md:pl-0 md:w-[calc(50%-3rem)] ${
                          isLeft ? "md:mr-auto" : "md:ml-auto"
                        }`}
                      >
                        <motion.div
                          initial={initialTransform}
                          whileInView={{ opacity: 1, x: 0, y: 0 }}
                          viewport={{ once: true, margin: "-50px" }}
                          transition={
                            shouldReduceMotion
                              ? { duration: 0 }
                              : {
                                  duration: 0.6,
                                  delay: index * 0.1,
                                  ease: [0.16, 1, 0.3, 1],
                                }
                          }
                          animate={
                            isHovered
                              ? {
                                  y: -4,
                                  boxShadow: "0 20px 30px -10px rgba(10, 97, 175, 0.15), 0 8px 12px -6px rgba(0, 0, 0, 0.04)",
                                  borderColor: "var(--color-accent, #4381b0)",
                                }
                              : {
                                  y: 0,
                                  boxShadow: "0 4px 12px -2px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03)",
                                  borderColor: "rgba(226, 232, 240, 0.9)",
                                }
                          }
                          className="relative overflow-hidden rounded-2xl bg-white border p-4 sm:p-5 transition-colors duration-300"
                        >
                          <div 
                            className="pointer-events-none absolute top-0 left-0 right-0 h-1 transition-opacity duration-300"
                            style={{
                              background: "linear-gradient(90deg, var(--color-primary, #0a61af), var(--color-accent, #4381b0), var(--color-secondary, #b9d7ea))",
                              opacity: isHovered ? 1 : 0,
                            }}
                          />

                          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                            <div 
                              className="relative h-28 sm:h-28 w-full sm:w-36 flex-shrink-0 overflow-hidden rounded-xl border border-slate-100 shadow-xs"
                              style={{ backgroundColor: "var(--color-secondary, #b9d7ea)" }}
                            >
                              <img
                                src={step.image}
                                alt={step.title}
                                width="400"
                                height="267"
                                loading="lazy"
                                className={`h-full w-full object-cover transition-transform duration-700 ease-out ${
                                  isHovered && !shouldReduceMotion ? "scale-110" : "scale-100"
                                }`}
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                              <div 
                                className="absolute bottom-2 left-2 p-1.5 rounded-lg text-white shadow-md transition-transform duration-300 group-hover:scale-105"
                                style={{ backgroundColor: "var(--color-primary, #0a61af)" }}
                              >
                                <Icon className="h-3.5 w-3.5" />
                              </div>
                              <div className="absolute top-2 right-2 px-2 py-0.5 rounded-md bg-slate-900/70 backdrop-blur-xs text-[10px] font-mono font-semibold text-white">
                                {step.phase}
                              </div>
                            </div>

                            <div className="flex-1 min-w-0 space-y-1.5">
                              <div className="flex items-center gap-2">
                                <span 
                                  className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[var(--color-accent,#4381b0)]"
                                >
                                  {step.tag}
                                </span>
                              </div>

                              <h3
                                className="text-base sm:text-lg font-bold font-serif leading-snug transition-colors duration-200"
                                style={{
                                  color: isHovered ? "var(--color-primary, #0a61af)" : "#0f172a",
                                }}
                              >
                                {step.title}
                              </h3>

                              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-2 sm:line-clamp-3 font-sans">
                                {step.description}
                              </p>

                              <div className="pt-1 flex items-center gap-1 text-[11px] font-semibold text-[var(--color-primary,#0a61af)] opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                                <span>Learn more</span>
                                <ChevronRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5" />
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}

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


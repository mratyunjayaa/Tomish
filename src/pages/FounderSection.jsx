import React, { memo, useEffect } from "react";
import { useLocation, Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import {
  Sparkles,
  ArrowRight,
  MapPin,
  HeartHandshake,
  Cpu,
  GraduationCap,
  CheckCircle2,
  Compass,
  Lightbulb,
  Brain,
  Bot
} from "lucide-react";
import SEO from "../components/common/SEO";
import TechCoreVisual from "../components/about/TechCoreVisual";
import VisionJourneyStepper from "../components/about/VisionJourneyStepper";
import ImpactDomainsGrid from "../components/about/ImpactDomainsGrid";
import WhyTomishExistsMatrix from "../components/about/WhyTomishExistsMatrix";
import SkillProgressionBar from "../components/about/SkillProgressionBar";
import ViksitBharatSection from "../components/about/ViksitBharatSection";

const aboutSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://tomish.in/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "About Us",
          "item": "https://tomish.in/about"
        }
      ]
    },
    {
      "@type": "AboutPage",
      "@id": "https://tomish.in/about#webpage",
      "name": "About TOMISH | Founder Vision, Mission & Tech Education",
      "url": "https://tomish.in/about",
      "description":
        "Discover Abhishek Mishra's vision at TOMISH to empower students in rural, semi-urban, and urban communities with affordable, hands-on AI, Robotics, IoT, Cybersecurity, and STEM education.",
      "mainEntity": {
        "@type": "Person",
        "name": "Abhishek Mishra",
        "jobTitle": "Founder",
        "worksFor": {
          "@type": "EducationalOrganization",
          "name": "TOMISH",
          "url": "https://tomish.in"
        }
      }
    }
  ]
};

// Compact Homepage Teaser Component
const HomeFounderTeaser = memo(function HomeFounderTeaser({ prefersReducedMotion }) {
  return (
    <section
      id="story"
      aria-label="Founder's Vision Teaser"
      className="relative w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-8 overflow-hidden font-sans border-t border-slate-200/80"
      style={{
        backgroundColor: "rgba(118, 159, 205, 0.12)"
      }}
    >
      {/* Background Soft Glow Decorators */}
      <div
        className="pointer-events-none absolute -top-20 -left-20 w-80 h-80 rounded-full blur-[100px] opacity-25"
        style={{ backgroundColor: "var(--color-primary, #0a61af)" }}
      />
      <div
        className="pointer-events-none absolute -bottom-20 -right-20 w-80 h-80 rounded-full blur-[100px] opacity-20"
        style={{ backgroundColor: "var(--color-secondary, #b9d7ea)" }}
      />

      <div className="relative z-10 max-w-5xl mx-auto">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
        >
          <Link
            to="/about#vision"
            id="home-founder-vision-card"
            className="group relative block rounded-3xl bg-white/95 backdrop-blur-md border border-slate-200/90 p-8 sm:p-10 lg:p-12 shadow-lg shadow-[var(--color-primary,#0a61af)]/8 hover:shadow-2xl hover:shadow-[var(--color-primary,#0a61af)]/15 hover:border-[var(--color-primary,#0a61af)]/50 transition-all duration-300 hover:-translate-y-1 cursor-pointer overflow-hidden"
          >
            {/* Top Accent Gradient Border */}
            <div
              className="absolute top-0 left-0 right-0 h-1.5 rounded-t-3xl transition-opacity duration-300"
              style={{
                background:
                  "linear-gradient(90deg, var(--color-primary, #0a61af), var(--color-accent, #4381b0), var(--color-secondary, #b9d7ea))"
              }}
            />

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              {/* Left Content Area */}
              <div className="md:col-span-8 space-y-4">
                {/* Eyebrow / Category Tag */}
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--color-secondary,#b9d7ea)]/25 text-[var(--color-primary,#0a61af)] text-xs font-mono font-bold uppercase tracking-wider border border-[var(--color-secondary,#b9d7ea)]/70">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Our Founder's Vision</span>
                </div>

                {/* Heading */}
                <h2 className="text-2xl sm:text-3xl lg:text-3xl font-extrabold text-slate-900 font-serif tracking-tight leading-snug group-hover:text-[var(--color-primary,#0a61af)] transition-colors duration-200">
                  Empowering Every Student with Future-Ready Skills
                </h2>

                {/* Short Meaningful Description */}
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-sans max-w-2xl">
                  We believe every student should have access to affordable, future-ready education in AI, Robotics, STEM, and emerging technologies—regardless of where they come from.
                </p>

                {/* Clear Meaningful CTA */}
                <div className="pt-2 flex items-center gap-2 text-sm sm:text-base font-bold text-[var(--color-primary,#0a61af)]">
                  <span>Discover Our Vision</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                </div>
              </div>

              {/* Right Visual Element: Compact Animated Technology Graphic */}
              <div className="md:col-span-4 flex items-center justify-center">
                <div className="relative flex items-center justify-center w-40 h-40 sm:w-44 sm:h-44">
                  {/* Subtle Orbit Track */}
                  <div
                    className="absolute inset-0 rounded-full border border-dashed border-[var(--color-primary,#0a61af)]/25 animate-[spin_30s_linear_infinite]"
                    style={{ animationDuration: prefersReducedMotion ? "0s" : "30s" }}
                  />

                  {/* Central Glowing Core */}
                  <div
                    className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl flex flex-col items-center justify-center text-white shadow-md transition-transform duration-300 group-hover:scale-105"
                    style={{
                      background:
                        "linear-gradient(135deg, var(--color-primary, #0a61af), var(--color-accent, #4381b0))"
                    }}
                  >
                    <Cpu className="w-8 h-8 sm:w-10 sm:h-10 animate-pulse" />
                    <span className="text-[9px] font-mono uppercase font-bold tracking-wider mt-1 opacity-90">
                      TOMISH
                    </span>
                  </div>

                  {/* Orbiting Satellite 1: AI */}
                  <div className="absolute -top-1 -right-1 flex items-center gap-1 px-2.5 py-1 rounded-xl bg-white/95 border border-slate-200/90 shadow-sm text-[10px] font-semibold font-mono text-slate-800">
                    <Brain className="w-3 h-3 text-[var(--color-primary,#0a61af)]" />
                    <span>AI</span>
                  </div>

                  {/* Orbiting Satellite 2: Robotics */}
                  <div className="absolute -bottom-1 -left-1 flex items-center gap-1 px-2.5 py-1 rounded-xl bg-white/95 border border-slate-200/90 shadow-sm text-[10px] font-semibold font-mono text-slate-800">
                    <Bot className="w-3 h-3 text-[var(--color-primary,#0a61af)]" />
                    <span>Robotics</span>
                  </div>

                  {/* Orbiting Satellite 3: STEM */}
                  <div className="absolute -bottom-1 -right-2 flex items-center gap-1 px-2 py-0.5 rounded-lg bg-[var(--color-secondary,#b9d7ea)]/40 border border-[var(--color-secondary,#b9d7ea)] text-[9px] font-mono font-bold text-[var(--color-primary,#0a61af)]">
                    <span>STEM</span>
                  </div>
                </div>
              </div>
            </div>
          </Link>
        </motion.div>
      </div>
    </section>
  );
});

function FounderSection() {
  const location = useLocation();
  const isAboutPage = location.pathname === "/about";
  const prefersReducedMotion = useReducedMotion();

  // Smooth scroll support when landing on /about#vision
  useEffect(() => {
    if (isAboutPage && location.hash) {
      const id = location.hash.replace("#", "");
      const element = document.getElementById(id);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: "smooth" });
        }, 100);
      }
    }
  }, [isAboutPage, location.hash]);

  // If on Homepage or another embedded route, render the compact, premium teaser card
  if (!isAboutPage) {
    return <HomeFounderTeaser prefersReducedMotion={prefersReducedMotion} />;
  }

  // If on /about, render the complete, high-craft interactive vision experience
  return (
    <>
      <SEO
        title="About TOMISH | AI, Robotics & Technology Solutions"
        description="Discover Abhishek Mishra's vision at TOMISH: empowering students across India with affordable, hands-on AI, Robotics, STEM, IoT, and future-ready technology education."
        canonicalPath="/about"
        schema={aboutSchema}
      />

      <div className="w-full font-sans bg-slate-50/60 text-slate-800 selection:bg-[var(--color-secondary,#b9d7ea)] selection:text-[var(--color-primary,#0a61af)]">
        {/* =========================================================
            SECTION 1: HERO & FOUNDER VISION LEAD (Dedicated id="vision")
        ========================================================= */}
        <section
          id="vision"
          aria-labelledby="vision-heading"
          className="relative w-full py-16 sm:py-24 px-4 sm:px-6 lg:px-8 overflow-hidden border-b border-slate-200/80"
          style={{
            background:
              "radial-gradient(120% 80% at 50% 0%, rgba(185, 215, 234, 0.35) 0%, rgba(248, 250, 252, 0.8) 100%)"
          }}
        >
          {/* Ambient Background Soft Glows */}
          <div
            className="pointer-events-none absolute top-10 left-1/4 w-96 h-96 rounded-full blur-[120px] opacity-25"
            style={{ backgroundColor: "var(--color-primary, #0a61af)" }}
          />
          <div
            className="pointer-events-none absolute bottom-10 right-1/4 w-96 h-96 rounded-full blur-[120px] opacity-20"
            style={{ backgroundColor: "var(--color-secondary, #b9d7ea)" }}
          />

          <div className="relative z-10 max-w-7xl mx-auto space-y-12 sm:space-y-16">
            {/* Header Title Block */}
            <div className="text-center max-w-3xl mx-auto space-y-4">
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[var(--color-secondary,#b9d7ea)] bg-white/90 backdrop-blur-xs text-[var(--color-primary,#0a61af)] text-xs font-mono font-bold tracking-wider uppercase shadow-xs"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Founder's Vision &amp; Mission</span>
              </motion.div>

              <h1
                id="vision-heading"
                className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 font-serif tracking-tight leading-[1.15]"
              >
                Empowering the Next Generation{" "}
                <span className="text-[var(--color-primary,#0a61af)]">
                  Through Technology
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-600 font-sans max-w-2xl mx-auto leading-relaxed">
                Making AI, Robotics, and Future-Ready Skills Accessible to Every Learner.
              </p>
            </div>

            {/* Grid: Founder Narrative Card + Interactive 3D Tech Core Visual */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Left Column: Founder Narrative Card */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="lg:col-span-6 rounded-3xl bg-white/95 backdrop-blur-md border border-slate-200/90 p-8 sm:p-10 shadow-xl shadow-[var(--color-primary,#0a61af)]/5 space-y-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center text-white font-serif font-bold text-lg shadow-md"
                      style={{
                        background:
                          "linear-gradient(135deg, var(--color-primary, #0a61af), var(--color-accent, #4381b0))"
                      }}
                    >
                      AM
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 font-serif">
                        Abhishek Mishra
                      </h3>
                      <p className="text-xs font-mono text-[var(--color-primary,#0a61af)] font-semibold">
                        Founder, TOMISH
                      </p>
                    </div>
                  </div>

                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-sans">
                    <strong className="text-slate-900 font-semibold">
                      Abhishek Mishra founded TOMISH with a belief that access to future-ready technology education should not depend on where a student lives or what they can afford.
                    </strong>
                  </p>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-sans">
                    TOMISH aims to make practical learning in{" "}
                    <strong className="text-slate-800 font-medium">
                      Artificial Intelligence, Robotics, Automation, IoT, Cybersecurity, and STEM
                    </strong>{" "}
                    accessible to students through affordable and hands-on education.
                  </p>

                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 border-l-4 border-l-[var(--color-primary,#0a61af)]">
                    <p className="text-xs sm:text-sm text-slate-800 font-medium italic leading-relaxed">
                      &ldquo;We want students to learn, build, experiment, solve real problems, and create opportunities for themselves and their communities.&rdquo;
                    </p>
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--color-secondary,#b9d7ea)]/25 text-[var(--color-primary,#0a61af)] text-xs font-mono font-semibold border border-[var(--color-secondary,#b9d7ea)]">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Affordable &amp; Practical
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-mono font-semibold border border-slate-200">
                    <MapPin className="w-3.5 h-3.5 text-slate-500" />
                    Grassroots Inclusion
                  </span>
                </div>
              </motion.div>

              {/* Right Column: 3D Technology Core & Satellite Nodes Visual */}
              <div className="lg:col-span-6">
                <TechCoreVisual />
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            SECTION 2: 7-STAGE INTERACTIVE TRANSFORMATION JOURNEY
        ========================================================= */}
        <section
          id="transformation-journey"
          aria-labelledby="journey-heading"
          className="relative w-full py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white"
        >
          <div className="max-w-7xl mx-auto space-y-10 sm:space-y-12">
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[var(--color-secondary,#b9d7ea)] bg-[var(--color-secondary,#b9d7ea)]/15 text-[var(--color-primary,#0a61af)] text-xs font-mono font-bold uppercase tracking-wider">
                <Compass className="w-3.5 h-3.5" />
                <span>The Interactive Pathway</span>
              </div>
              <h2
                id="journey-heading"
                className="text-2xl sm:text-3xl lg:text-4xl font-bold font-serif text-slate-900 tracking-tight"
              >
                From First Spark to Self-Reliance
              </h2>
              <p className="text-xs sm:text-sm md:text-base text-slate-600 leading-relaxed font-sans max-w-2xl mx-auto">
                Explore the 7 developmental milestones that turn curious learners into confident technological innovators.
              </p>
            </div>

            {/* Interactive Stepper Component */}
            <VisionJourneyStepper />
          </div>
        </section>

        {/* =========================================================
            SECTION 3: INTERACTIVE IMPACT TECHNOLOGY DOMAINS
        ========================================================= */}
        <section
          id="impact-domains"
          aria-labelledby="domains-heading"
          className="relative w-full py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-slate-50/70 border-t border-slate-200/80"
        >
          <div className="max-w-7xl mx-auto space-y-10 sm:space-y-12">
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[var(--color-secondary,#b9d7ea)] bg-white text-[var(--color-primary,#0a61af)] text-xs font-mono font-bold uppercase tracking-wider">
                <Cpu className="w-3.5 h-3.5" />
                <span>Core Technology Disciplines</span>
              </div>
              <h2
                id="domains-heading"
                className="text-2xl sm:text-3xl lg:text-4xl font-bold font-serif text-slate-900 tracking-tight"
              >
                Interactive Impact Areas
              </h2>
              <p className="text-xs sm:text-sm md:text-base text-slate-600 leading-relaxed font-sans max-w-2xl mx-auto">
                Discover the 6 foundational domains TOMISH makes accessible through hands-on kits and structured school curriculum. Click any track to reveal core modules.
              </p>
            </div>

            {/* 6 Technology Domains Grid */}
            <ImpactDomainsGrid />
          </div>
        </section>

        {/* =========================================================
            SECTION 4: WHY TOMISH EXISTS (PROBLEM - APPROACH - OUTCOME)
        ========================================================= */}
        <section
          id="why-tomish-exists"
          aria-labelledby="why-heading"
          className="relative w-full py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white border-t border-slate-200/80"
        >
          <div className="max-w-7xl mx-auto space-y-10 sm:space-y-12">
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[var(--color-secondary,#b9d7ea)] bg-[var(--color-secondary,#b9d7ea)]/15 text-[var(--color-primary,#0a61af)] text-xs font-mono font-bold uppercase tracking-wider">
                <Lightbulb className="w-3.5 h-3.5" />
                <span>Purpose &amp; Problem Solving</span>
              </div>
              <h2
                id="why-heading"
                className="text-2xl sm:text-3xl lg:text-4xl font-bold font-serif text-slate-900 tracking-tight"
              >
                Why TOMISH Exists
              </h2>
              <p className="text-xs sm:text-sm md:text-base text-slate-600 leading-relaxed font-sans max-w-2xl mx-auto">
                Future-ready education should be accessible, not a privilege. Here is how TOMISH bridges the gap between theoretical exposure and real-world capability.
              </p>
            </div>

            {/* 3-Stage Contrast Matrix */}
            <WhyTomishExistsMatrix />
          </div>
        </section>

        {/* =========================================================
            SECTION 5: RURAL & UNDERSERVED INCLUSION
        ========================================================= */}
        <section
          id="rural-inclusion"
          aria-labelledby="rural-heading"
          className="relative w-full py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-slate-50/80 border-t border-slate-200/80"
        >
          <div className="max-w-7xl mx-auto">
            <div className="rounded-3xl bg-white border border-slate-200/90 p-8 sm:p-12 lg:p-16 shadow-xl shadow-[var(--color-primary,#0a61af)]/5">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                <div className="lg:col-span-7 space-y-5">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[var(--color-secondary,#b9d7ea)] bg-[var(--color-secondary,#b9d7ea)]/20 text-[var(--color-primary,#0a61af)] text-xs font-mono font-bold uppercase tracking-wider">
                    <HeartHandshake className="w-3.5 h-3.5" />
                    <span>Empowerment &amp; Dignity</span>
                  </div>

                  <h2
                    id="rural-heading"
                    className="text-2xl sm:text-3xl lg:text-4xl font-bold font-serif text-slate-900 leading-tight"
                  >
                    Technology Should Reach{" "}
                    <span className="text-[var(--color-primary,#0a61af)]">
                      Beyond the Cities
                    </span>
                  </h2>

                  <p className="text-xs sm:text-sm md:text-base text-slate-700 leading-relaxed font-sans">
                    Every community holds brilliant young minds eager to solve pressing local challenges. TOMISH partners with schools in rural and semi-urban areas to introduce modular hardware, low-voltage experimental kits, and bilingual mentoring—ensuring geographic location never limits a student&apos;s technological horizon.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    <div className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200/70">
                      <CheckCircle2 className="w-5 h-5 text-[var(--color-primary,#0a61af)] shrink-0 mt-0.5" />
                      <div>
                        <h3 className="text-xs sm:text-sm font-bold text-slate-900">
                          Bilingual Learning Modules
                        </h3>
                        <p className="text-[11px] sm:text-xs text-slate-600 mt-0.5">
                          Simplifying high-tech terminology into intuitive local explanations.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200/70">
                      <CheckCircle2 className="w-5 h-5 text-[var(--color-primary,#0a61af)] shrink-0 mt-0.5" />
                      <div>
                        <h3 className="text-xs sm:text-sm font-bold text-slate-900">
                          Affordable Lab Architecture
                        </h3>
                        <p className="text-[11px] sm:text-xs text-slate-600 mt-0.5">
                          Reinventing kit costs so schools can build labs without exorbitant budgets.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5 flex flex-col items-center justify-center p-8 rounded-2xl bg-gradient-to-b from-slate-50 to-[var(--color-secondary,#b9d7ea)]/20 border border-[var(--color-secondary,#b9d7ea)]/60 text-center space-y-4">
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center text-white shadow-md"
                    style={{
                      background:
                        "linear-gradient(135deg, var(--color-primary, #0a61af), var(--color-accent, #4381b0))"
                    }}
                  >
                    <GraduationCap className="w-8 h-8" />
                  </div>

                  <h3 className="text-lg font-bold font-serif text-slate-900">
                    Inclusive Skill Development
                  </h3>

                  <p className="text-xs text-slate-600 leading-relaxed max-w-sm">
                    Connecting young creators to state and national exhibitions, robotics challenges, and future-ready career opportunities.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            SECTION 6: 8-STEP PROGRESSION FROM CURIOSITY TO SELF-RELIANCE
        ========================================================= */}
        <section
          id="skill-progression"
          aria-labelledby="progression-heading"
          className="relative w-full py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white border-t border-slate-200/80"
        >
          <div className="max-w-7xl mx-auto space-y-10 sm:space-y-12">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="text-center max-w-3xl mx-auto space-y-3"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[var(--color-secondary,#b9d7ea)] bg-[var(--color-secondary,#b9d7ea)]/15 text-[var(--color-primary,#0a61af)] text-xs font-mono font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Continuous Growth Arc</span>
              </div>
              <h2
                id="progression-heading"
                className="text-2xl sm:text-3xl lg:text-4xl font-bold font-serif text-slate-900 tracking-tight"
              >
                From Learning to Self-Reliance
              </h2>
              <p className="text-xs sm:text-sm md:text-base text-slate-600 leading-relaxed font-sans max-w-2xl mx-auto">
                How systematic hands-on experimentation transforms innate wonder into lasting creative autonomy.
              </p>
            </motion.div>

            {/* 8-Step Visual Progression Component */}
            <SkillProgressionBar />
          </div>
        </section>

        {/* =========================================================
            SECTION 7: VIKSIT BHARAT 2047 ALIGNMENT
        ========================================================= */}
        <section
          id="viksit-bharat"
          aria-labelledby="viksit-heading"
          className="relative w-full py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-slate-50/70 border-t border-slate-200/80"
        >
          <div className="max-w-7xl mx-auto">
            <ViksitBharatSection />
          </div>
        </section>

        {/* =========================================================
            SECTION 8: MISSION STATEMENT & ACTION BANNER
        ========================================================= */}
        <section
          id="mission-statement"
          className="relative w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-white border-t border-slate-200/80"
        >
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white shadow-2xl relative overflow-hidden">
              {/* Subtle Ambient Glow */}
              <div
                className="absolute top-0 right-0 w-64 h-64 rounded-full blur-3xl opacity-20 pointer-events-none"
                style={{ backgroundColor: "var(--color-primary, #0a61af)" }}
              />

              <div className="relative z-10 space-y-6">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/10 text-[var(--color-secondary,#b9d7ea)] text-xs font-mono font-semibold uppercase tracking-wider border border-white/10">
                  TOMISH Mission Statement
                </span>

                <p className="text-xl sm:text-2xl lg:text-3xl font-serif font-semibold text-slate-100 leading-snug max-w-2xl mx-auto">
                  &ldquo;Every learner deserves the opportunity to understand the technologies shaping tomorrow.&rdquo;
                </p>

                <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <Link
                    to="/services"
                    id="founder-explore-curriculum-btn"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[var(--color-primary,#0a61af)] hover:bg-[var(--color-accent,#4381b0)] text-white text-xs sm:text-sm font-bold shadow-md transition active:scale-95"
                  >
                    <span>Explore Our Curriculum</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>

                  <Link
                    to="/contact"
                    id="founder-connect-btn"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs sm:text-sm font-semibold transition active:scale-95"
                  >
                    <span>Connect With TOMISH</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

export default memo(FounderSection);

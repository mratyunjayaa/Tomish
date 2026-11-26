import React, { memo, useEffect } from "react";
import { useLocation, Link } from "react-router-dom";
import { ArrowRight, MapPin, CheckCircle2, GraduationCap } from "lucide-react";
import SEO from "../components/common/SEO";
import Breadcrumbs from "../components/common/Breadcrumbs";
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
      "@type": "EducationalOrganization",
      "@id": "https://tomish.in/#organization",
      "name": "TOMISH",
      "url": "https://tomish.in",
      "logo": "https://tomish.in/favicon.svg",
      "email": "info@tomish.in",
      "telephone": "+91-9478070741",
      "sameAs": ["https://www.instagram.com/tomish.in"]
    },
    {
      "@type": "AboutPage",
      "@id": "https://tomish.in/about#webpage",
      "name": "About TOMISH | STEM, AI & Robotics Education",
      "url": "https://tomish.in/about",
      "description":
        "Learn about TOMISH and its work with schools to deliver practical STEM, AI, robotics and technology education.",
      "mainEntity": {
        "@type": "Person",
        "name": "Abhishek Mishra",
        "jobTitle": "Founder",
        "worksFor": {
          "@id": "https://tomish.in/#organization"
        }
      }
    }
  ]
};

const HomeFounderTeaser = memo(function HomeFounderTeaser() {
  return (
    <section
      id="story"
      aria-labelledby="home-vision-heading"
      className="w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-surface-tint font-sans border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto">
        <div className="rounded-xl bg-white border border-slate-200 p-6 sm:p-10 shadow-xs grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">
              Our Founder&apos;s Vision
            </p>

            <h2
              id="home-vision-heading"
              className="text-2xl sm:text-3xl font-serif font-bold text-navy tracking-tight leading-snug"
            >
              Accessible AI, Robotics &amp; STEM Education Beyond Metro Cities
            </h2>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
              Founded by Abhishek Mishra, TOMISH builds affordable modular hardware kits, bilingual mentoring, and structured school programs so students in urban, semi-urban, and rural schools can learn by building.
            </p>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <div className="flex items-center gap-3.5">
                <div className="w-14 h-14 rounded-xl overflow-hidden border border-slate-200 bg-white shadow-xs shrink-0">
                  <img
                    src="/assets/aistudio/image_d0a881e7.png"
                    alt="Abhishek Mishra, Founder of TOMISH"
                    className="w-full h-full object-cover object-[54%_12%] block"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div>
                  <p className="text-sm font-bold text-navy font-serif">
                    Abhishek Mishra
                  </p>
                  <p className="text-xs font-semibold text-primary">
                    Founder, TOMISH
                  </p>
                </div>
              </div>

              <Link
                to="/about#vision"
                id="home-founder-vision-card"
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-hover transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-md"
              >
                <span>Read About Our Mission &amp; Approach</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-4 rounded-xl bg-slate-50 border border-slate-200 p-5 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-navy">
              Core Principles
            </p>
            <ul className="space-y-2.5 text-sm text-slate-700">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                <span>Affordable, reusable 5V DC lab kits</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                <span>Bilingual, hands-on classroom guidance</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                <span>Built for Grades 1–12 across 19+ states</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
});

function FounderSection() {
  const location = useLocation();
  const isAboutPage = location.pathname === "/about";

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

  if (!isAboutPage) {
    return <HomeFounderTeaser />;
  }

  return (
    <>
      <SEO
        title="About TOMISH | STEM, AI & Robotics Education"
        description="Learn about TOMISH and its work with schools to deliver practical STEM, AI, robotics and technology education."
        canonicalPath="/about"
        schema={aboutSchema}
      />

      <div className="w-full font-sans bg-slate-50 text-slate-800">
        {/* Section 1: Hero & Founder Narrative */}
        <section
          id="vision"
          aria-labelledby="vision-heading"
          className="w-full py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-white border-b border-slate-200"
        >
          <div className="max-w-7xl mx-auto space-y-12">
            <div className="max-w-3xl space-y-3.5">
              <Breadcrumbs
                items={[
                  { label: "Home", path: "/" },
                  { label: "About TOMISH" },
                ]}
                className="pb-1"
              />
              <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                About TOMISH
              </p>

              <h1
                id="vision-heading"
                className="text-3xl sm:text-4xl lg:text-5xl font-bold text-navy font-serif tracking-tight leading-[1.15]"
              >
                Empowering the Next Generation Through Practical Technology
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                Making AI, Robotics, and STEM skills accessible and affordable for every school and learner across India.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
              <div className="lg:col-span-6 h-full rounded-xl bg-slate-50 border border-slate-200 p-6 sm:p-8 flex flex-col justify-between gap-5">
                <div className="space-y-5">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden border border-slate-200 bg-white shadow-xs shrink-0">
                      <img
                        src="/assets/aistudio/image_d0a881e7.png"
                        alt="Abhishek Mishra, Founder of TOMISH"
                        className="w-full h-full object-cover object-[54%_12%] block"
                        loading="eager"
                        decoding="async"
                      />
                    </div>
                    <div>
                      <h2 className="text-lg sm:text-xl font-bold text-navy font-serif">
                        Abhishek Mishra
                      </h2>
                      <p className="text-xs sm:text-sm font-semibold text-primary">
                        Founder, TOMISH
                      </p>
                    </div>
                  </div>

                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                    Abhishek Mishra founded TOMISH with the conviction that access to future-ready technology education should not depend on where a student lives or what a school can afford.
                  </p>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    TOMISH makes practical learning in Artificial Intelligence, Robotics, Automation, IoT, Cybersecurity, and STEM accessible through modular kits and structured classroom delivery.
                  </p>

                  <blockquote className="p-4 rounded-lg bg-white border border-slate-200 text-sm text-navy font-medium italic leading-relaxed">
                    &ldquo;We want students to learn, build, experiment, solve real problems, and create opportunities for themselves and their communities.&rdquo;
                  </blockquote>
                </div>

                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-slate-700 pt-1">
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                    Affordable &amp; Practical
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                    Urban, Semi-Urban &amp; Rural Inclusion
                  </span>
                </div>
              </div>

              <div className="lg:col-span-6 flex">
                <TechCoreVisual />
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: 7-Stage Transformation Journey */}
        <section
          id="transformation-journey"
          aria-labelledby="journey-heading"
          className="w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-slate-50 border-b border-slate-200"
        >
          <div className="max-w-7xl mx-auto space-y-10">
            <div className="max-w-3xl space-y-2.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                Learning Pathway
              </p>
              <h2
                id="journey-heading"
                className="text-2xl sm:text-3xl lg:text-4xl font-bold font-serif text-navy tracking-tight"
              >
                From First Spark to Self-Reliance
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Explore the 7 developmental milestones that move students from curiosity to confident technological problem-solving.
              </p>
            </div>

            <VisionJourneyStepper />
          </div>
        </section>

        {/* Section 3: Core Technology Disciplines */}
        <section
          id="impact-domains"
          aria-labelledby="domains-heading"
          className="w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-white border-b border-slate-200"
        >
          <div className="max-w-7xl mx-auto space-y-10">
            <div className="max-w-3xl space-y-2.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                Core Technology Disciplines
              </p>
              <h2
                id="domains-heading"
                className="text-2xl sm:text-3xl lg:text-4xl font-bold font-serif text-navy tracking-tight"
              >
                Curriculum Impact Areas
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Select any discipline below to view core classroom modules and hands-on concepts.
              </p>
            </div>

            <ImpactDomainsGrid />
          </div>
        </section>

        {/* Section 4: Why TOMISH Exists */}
        <section
          id="why-tomish-exists"
          aria-labelledby="why-heading"
          className="w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-slate-50 border-b border-slate-200"
        >
          <div className="max-w-7xl mx-auto space-y-10">
            <div className="max-w-3xl space-y-2.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                Purpose &amp; Approach
              </p>
              <h2
                id="why-heading"
                className="text-2xl sm:text-3xl lg:text-4xl font-bold font-serif text-navy tracking-tight"
              >
                Why TOMISH Exists
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Bridging the gap between theoretical schooling and real-world engineering capability.
              </p>
            </div>

            <WhyTomishExistsMatrix />
          </div>
        </section>

        {/* Section 5: Rural & Semi-Urban Inclusion */}
        <section
          id="rural-inclusion"
          aria-labelledby="rural-heading"
          className="w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-white border-b border-slate-200"
        >
          <div className="max-w-7xl mx-auto">
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                  Inclusive Education
                </p>
                <h2
                  id="rural-heading"
                  className="text-2xl sm:text-3xl font-bold font-serif text-navy leading-tight"
                >
                  Technology Should Reach Beyond the Cities
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  TOMISH partners with schools in rural and semi-urban districts to introduce modular hardware, low-voltage 5V experimental kits, and bilingual mentoring—ensuring geography never limits a student&apos;s horizon.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="p-4 rounded-lg bg-white border border-slate-200">
                    <h3 className="font-serif text-sm font-bold text-navy mb-1">
                      Bilingual Learning Modules
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Explaining core engineering concepts clearly in English and Hindi.
                    </p>
                  </div>
                  <div className="p-4 rounded-lg bg-white border border-slate-200">
                    <h3 className="font-serif text-sm font-bold text-navy mb-1">
                      Affordable Lab Architecture
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Reusable hardware sets built to fit practical school budgets.
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-4 rounded-xl bg-white border border-slate-200 p-6 text-center space-y-3">
                <div className="w-12 h-12 rounded-lg bg-surface-tint border border-secondary/70 flex items-center justify-center text-primary mx-auto">
                  <GraduationCap className="w-6 h-6" aria-hidden="true" />
                </div>
                <h3 className="text-base font-bold font-serif text-navy">
                  Inclusive Skill Development
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Preparing students to participate in school exhibitions, robotics challenges, and STEM careers.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 6: 8-Step Skill Progression */}
        <section
          id="skill-progression"
          aria-labelledby="progression-heading"
          className="w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-slate-50 border-b border-slate-200"
        >
          <div className="max-w-7xl mx-auto space-y-10">
            <div className="max-w-3xl space-y-2.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                Student Growth Arc
              </p>
              <h2
                id="progression-heading"
                className="text-2xl sm:text-3xl lg:text-4xl font-bold font-serif text-navy tracking-tight"
              >
                From Learning to Self-Reliance
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Select any milestone to see how hands-on experimentation builds creative confidence.
              </p>
            </div>

            <SkillProgressionBar />
          </div>
        </section>

        {/* Section 7: Viksit Bharat Alignment */}
        <section
          id="viksit-bharat"
          aria-labelledby="viksit-heading"
          className="w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-white border-b border-slate-200"
        >
          <div className="max-w-7xl mx-auto">
            <ViksitBharatSection />
          </div>
        </section>

        {/* Section 8: Mission Statement & Action Banner */}
        <section
          id="mission-statement"
          className="w-full py-16 px-4 sm:px-6 lg:px-8 bg-slate-50"
        >
          <div className="max-w-4xl mx-auto">
            <div className="p-8 sm:p-12 rounded-xl bg-navy text-white text-center space-y-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-secondary">
                TOMISH Mission
              </p>

              <p className="text-xl sm:text-2xl lg:text-3xl font-serif font-semibold text-white leading-snug max-w-2xl mx-auto">
                &ldquo;Every learner deserves the opportunity to understand the technologies shaping tomorrow.&rdquo;
              </p>

              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                <Link
                  to="/contact"
                  id="founder-connect-btn"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-primary hover:bg-primary-hover text-white text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-navy"
                >
                  <span>Book a School Demo</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>

                <Link
                  to="/services"
                  id="founder-explore-curriculum-btn"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-transparent hover:bg-white/10 border border-white/30 text-white text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-navy"
                >
                  <span>Explore Programs</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

export default memo(FounderSection);

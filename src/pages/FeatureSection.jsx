import React, { memo } from "react";
import { useLocation, Link } from "react-router-dom";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { statsData, featuresData } from "../constants/featureData";
import SEO from "../components/common/SEO";
import Breadcrumbs from "../components/common/Breadcrumbs";

const featureSchema = {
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
          "name": "School Lab Setup",
          "item": "https://tomish.in/school-lab-setup"
        }
      ]
    },
    {
      "@type": "Organization",
      "@id": "https://tomish.in/#organization",
      "name": "TOMISH",
      "url": "https://tomish.in",
      "logo": "https://tomish.in/favicon.svg",
      "email": "info@tomish.in",
      "telephone": "+91-9478070741",
      "sameAs": ["https://www.instagram.com/tomish.in"]
    },
    {
      "@type": "WebPage",
      "@id": "https://tomish.in/school-lab-setup#webpage",
      "name": "School STEM & Robotics Lab Setup | TOMISH",
      "url": "https://tomish.in/school-lab-setup",
      "description": "Explore school innovation lab planning with TOMISH, including relevant hardware, curriculum, teacher training and implementation support.",
      "isPartOf": {
        "@id": "https://tomish.in/#website"
      },
      "about": {
        "@id": "https://tomish.in/#organization"
      }
    }
  ]
};

const LAB_REQUIREMENTS = [
  "Standard classroom with basic desks and electrical outlets",
  "Computers, laptops, or tablets for coding exercises",
  "Low-voltage 5V DC modular kits & tools supplied by TOMISH",
  "Batches of 20–35 students collaborating in teams of 2–3 per kit",
];

function FeatureSection() {
  const location = useLocation();
  const isLabPage =
    location.pathname === "/school-lab-setup" ||
    location.pathname === "/features";
  const stats = statsData || [];
  const features = featuresData || [];

  return (
    <>
      {isLabPage && (
        <SEO
          title="School STEM & Robotics Lab Setup | TOMISH"
          description="Explore school innovation lab planning with TOMISH, including relevant hardware, curriculum, teacher training and implementation support."
          canonicalPath="/school-lab-setup"
          schema={featureSchema}
        />
      )}

      <section
        id="lab-setup"
        aria-labelledby="features-heading"
        className="w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-white font-sans border-b border-slate-200"
      >
        <div className="max-w-7xl mx-auto space-y-12">
          {isLabPage && (
            <Breadcrumbs
              items={[
                { label: "Home", path: "/" },
                { label: "School Lab Setup" },
              ]}
            />
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-6 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                School Lab Setup &amp; Teacher Enablement
              </p>
              {isLabPage ? (
                <h1
                  id="features-heading"
                  className="text-3xl sm:text-4xl font-serif font-bold text-navy tracking-tight [text-wrap:balance]"
                >
                  School STEM &amp; Robotics Lab Setup
                </h1>
              ) : (
                <h2
                  id="features-heading"
                  className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-navy tracking-tight [text-wrap:balance]"
                >
                  Everything Needed to Run a Practical STEM Lab on Campus
                </h2>
              )}
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Schools do not need complex infrastructure or prior technical faculty to launch AI and Robotics education. TOMISH supplies classroom-safe 5V DC hardware, structured lesson plans, teacher training, and ongoing implementation support.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary hover:bg-primary-hover text-white text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                >
                  <span>Book a School Demo</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                {!isLabPage && (
                  <Link
                    to="/school-lab-setup"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white hover:bg-slate-100 border border-slate-300 text-navy text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                  >
                    <span>Explore Lab Setup Guide</span>
                  </Link>
                )}
              </div>
            </div>

            <div className="lg:col-span-6 rounded-xl bg-slate-50 border border-slate-200 p-6 sm:p-7 space-y-4">
              <h3 className="font-serif text-base sm:text-lg font-bold text-navy">
                School Infrastructure Checklist
              </h3>
              <ul className="space-y-3">
                {LAB_REQUIREMENTS.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {isLabPage && (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {stats.map((stat) => (
                <div
                  key={stat.id}
                  className="rounded-xl bg-surface-tint border border-secondary/60 p-5 sm:p-6 text-center"
                >
                  <p className="text-2xl sm:text-3xl font-bold text-navy tabular-nums">
                    {stat.value}
                  </p>
                  <p className="mt-1.5 text-xs sm:text-sm font-medium text-slate-600">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.id}
                  className="rounded-xl bg-white p-6 border border-slate-200 shadow-xs flex flex-col justify-start"
                >
                  {Icon && (
                    <div className="w-10 h-10 rounded-lg bg-surface-tint border border-secondary/60 flex items-center justify-center text-primary mb-4 shrink-0">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                  )}

                  <h3 className="font-serif text-base font-bold text-navy mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>

          {isLabPage && (
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-sm text-slate-700 font-medium">
                Looking for educator workshops or specific curriculum tracks for your school lab?
              </p>
              <div className="flex flex-wrap items-center gap-4 text-sm font-semibold">
                <Link to="/teacher-training" className="text-primary hover:text-primary-hover underline underline-offset-4">
                  Teacher Training
                </Link>
                <Link to="/stem-education" className="text-primary hover:text-primary-hover underline underline-offset-4">
                  STEM Education
                </Link>
                <Link to="/robotics-automation" className="text-primary hover:text-primary-hover underline underline-offset-4">
                  Robotics &amp; Automation
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export default memo(FeatureSection);

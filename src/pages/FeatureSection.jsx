import React, { memo } from "react";
import { useLocation, Link } from "react-router-dom";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { statsData, featuresData } from "../constants/featureData";
import SEO from "../components/common/SEO";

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
          "name": "Innovation Labs & Setup",
          "item": "https://tomish.in/features"
        }
      ]
    },
    {
      "@type": "WebPage",
      "name": "Innovation Labs & Setup | TOMISH",
      "url": "https://tomish.in/features",
      "description": "Discover TOMISH's STEM lab setup, 5V DC classroom hardware kits, teacher enablement, and curriculum alignment across 50+ partner schools."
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
  const isFeaturesPage = location.pathname === "/features";
  const stats = statsData || [];
  const features = featuresData || [];

  return (
    <>
      {isFeaturesPage && (
        <SEO
          title="Innovation Labs & Setup | TOMISH"
          description="Discover TOMISH's STEM lab setup, 5V DC classroom hardware kits, teacher enablement, and curriculum alignment across 50+ partner schools."
          canonicalPath="/features"
          schema={featureSchema}
        />
      )}

      <section
        id="lab-setup"
        aria-labelledby="features-heading"
        className="w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-white font-sans border-b border-slate-200"
      >
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-6 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                School Lab Setup &amp; Teacher Enablement
              </p>
              {isFeaturesPage ? (
                <h1
                  id="features-heading"
                  className="text-3xl sm:text-4xl font-serif font-bold text-navy tracking-tight [text-wrap:balance]"
                >
                  Everything Needed to Run a Practical STEM Lab on Campus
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
                Schools do not need complex infrastructure or prior technical faculty to launch AI and Robotics education. TOMISH supplies classroom-safe hardware, structured lesson plans, and trained instructors or faculty training.
              </p>

              <div className="pt-2">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary hover:bg-primary-hover text-white text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                >
                  <span>Book a School Demo</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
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

          {isFeaturesPage && (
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
        </div>
      </section>
    </>
  );
}

export default memo(FeatureSection);

import React from "react";
import { Link } from "react-router-dom";
import { Newspaper, ArrowLeft, Clock } from "lucide-react";
import SEO from "../components/common/SEO";

const newsSchema = {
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
          "name": "News & Media Desk",
          "item": "https://tomish.in/news"
        }
      ]
    },
    {
      "@type": "WebPage",
      "name": "News & Press Desk | TOMISH Education Updates",
      "url": "https://tomish.in/news",
      "description": "Stay updated on the latest STEM education initiatives, school lab launches, robotics competitions, and press releases from TOMISH."
    }
  ]
};

export default function UnderMaintenance() {
  return (
    <>
      <SEO
        title="Press & Updates | TOMISH"
        description="Stay updated on the latest STEM education initiatives, school lab launches, robotics competitions, and press releases from TOMISH."
        canonicalPath="/news"
        schema={newsSchema}
      />

      <section className="w-full py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-slate-50 font-sans text-slate-800">
        <div className="max-w-2xl mx-auto text-center bg-white border border-slate-200 rounded-xl p-8 sm:p-12 shadow-xs">
          <div className="w-14 h-14 rounded-xl bg-surface-tint border border-secondary/70 flex items-center justify-center text-primary mx-auto mb-6">
            <Newspaper className="w-7 h-7" aria-hidden="true" />
          </div>

          <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-2">
            Press &amp; Media Desk
          </p>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold tracking-tight text-navy mb-4">
            News &amp; Updates Portal Coming Soon
          </h1>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-lg mx-auto mb-6">
            We are preparing our News &amp; Media section featuring school lab launches, STEM workshops, and student project updates.
          </p>

          <div className="p-3.5 mb-8 rounded-lg bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-700 inline-flex items-center justify-center gap-2.5">
            <Clock className="w-4 h-4 shrink-0 text-primary" aria-hidden="true" />
            <span>
              Status: <strong className="text-navy">Publishing Updates Soon</strong>
            </span>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              to="/"
              className="w-full sm:w-auto px-5 py-2.5 rounded-lg bg-primary hover:bg-primary-hover text-white text-sm font-semibold transition-colors inline-flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to Home</span>
            </Link>

            <Link
              to="/contact"
              className="w-full sm:w-auto px-5 py-2.5 rounded-lg bg-white hover:bg-slate-50 border border-slate-300 text-navy text-sm font-semibold transition-colors inline-flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              Book a School Demo
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

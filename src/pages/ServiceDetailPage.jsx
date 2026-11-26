import React, { memo } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import SEO from "../components/common/SEO";
import Breadcrumbs from "../components/common/Breadcrumbs";
import CtaBanner from "../components/common/CtaBanner";
import { SERVICE_PAGES_DATA } from "../constants/servicePagesData";

function buildServiceSchema(page) {
  const canonicalUrl = `https://tomish.in${page.slug}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://tomish.in/",
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": page.breadcrumbLabel,
            "item": canonicalUrl,
          },
        ],
      },
      {
        "@type": "Organization",
        "@id": "https://tomish.in/#organization",
        "name": "TOMISH",
        "url": "https://tomish.in",
        "logo": "https://tomish.in/favicon.svg",
        "email": "info@tomish.in",
        "telephone": "+91-9478070741",
        "sameAs": ["https://www.instagram.com/tomish.in"],
      },
      {
        "@type": "WebPage",
        "@id": `${canonicalUrl}#webpage`,
        "name": page.title,
        "url": canonicalUrl,
        "description": page.description,
        "isPartOf": {
          "@id": "https://tomish.in/#website",
        },
        "about": {
          "@id": "https://tomish.in/#organization",
        },
      },
    ],
  };
}

function ServiceDetailPage({ pageKey }) {
  const page = SERVICE_PAGES_DATA[pageKey];
  if (!page) return null;

  const schema = buildServiceSchema(page);

  return (
    <>
      <SEO
        title={page.title}
        description={page.description}
        canonicalPath={page.slug}
        schema={schema}
      />

      <div className="w-full font-sans bg-slate-50 text-slate-800">
        {/* Hero / Header */}
        <section
          aria-labelledby="service-page-heading"
          className="w-full py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-slate-50 border-b border-slate-200"
        >
          <div className="max-w-7xl mx-auto space-y-5">
            <Breadcrumbs
              items={[
                { label: "Home", path: "/" },
                { label: page.breadcrumbLabel },
              ]}
            />

            <div className="max-w-3xl space-y-3.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                {page.eyebrow}
              </p>
              <h1
                id="service-page-heading"
                className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-navy tracking-tight leading-[1.15]"
              >
                {page.h1}
              </h1>
              <p className="text-sm sm:text-base lg:text-lg text-slate-600 leading-relaxed">
                {page.intro}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[48px] rounded-lg bg-primary hover:bg-primary-hover text-white text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                <span>Book a School Demo</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>

              <Link
                to="/services"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[48px] rounded-lg bg-white hover:bg-slate-100 border border-slate-300 text-navy text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                <span>View All Programs</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Detailed Program Overview */}
        <section
          aria-label={`${page.breadcrumbLabel} details`}
          className="w-full py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-white border-b border-slate-200"
        >
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
              {page.overview.map((item) => (
                <article
                  key={item.heading}
                  className="rounded-xl bg-slate-50 border border-slate-200 p-6 space-y-2.5"
                >
                  <h2 className="text-lg font-serif font-bold text-navy">
                    {item.heading}
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {item.body}
                  </p>
                </article>
              ))}
            </div>

            <aside className="lg:col-span-4 space-y-6">
              <div className="rounded-xl bg-surface-tint border border-secondary/70 p-6 space-y-4">
                <h2 className="text-lg font-serif font-bold text-navy">
                  Program Highlights
                </h2>
                <ul className="space-y-3">
                  {page.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm text-slate-700"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-primary shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl bg-slate-50 border border-slate-200 p-6 space-y-3">
                <h2 className="text-base font-serif font-bold text-navy">
                  Related TOMISH Pages
                </h2>
                <ul className="space-y-2 text-sm">
                  {page.relatedLinks.map((link) => (
                    <li key={link.path}>
                      <Link
                        to={link.path}
                        className="inline-flex items-center gap-1.5 font-semibold text-primary hover:text-primary-hover transition-colors focus-visible:outline-none focus-visible:underline"
                      >
                        <span>{link.label}</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </section>

        <CtaBanner />
      </div>
    </>
  );
}

export default memo(ServiceDetailPage);

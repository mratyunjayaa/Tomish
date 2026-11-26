import React, { memo } from "react";
import { Link } from "react-router-dom";
import {
  Mail,
  MessageCircle,
  Paperclip,
  Bot,
  Cpu,
  GraduationCap,
  Workflow,
  ArrowRight,
} from "lucide-react";
import SEO from "../components/common/SEO";
import Breadcrumbs from "../components/common/Breadcrumbs";
import {
  CAREERS_EMAIL,
  CAREERS_WHATSAPP_NUMBER,
  buildCareersMailtoUrl,
  buildCareersWhatsAppUrl,
} from "../utils/careersLinks";

const CAREERS_TITLE = "Careers at TOMISH | STEM, AI & Robotics Education";
const CAREERS_DESCRIPTION =
  "Explore career opportunities at TOMISH and help bring STEM, coding, AI and robotics learning to schools. Send your CV to info@tomish.in.";

const careersSchema = {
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
          "name": "Careers at TOMISH",
          "item": "https://tomish.in/careers",
        },
      ],
    },
    {
      "@type": "Organization",
      "@id": "https://tomish.in/#organization",
      "name": "TOMISH",
      "url": "https://tomish.in",
      "logo": "https://tomish.in/favicon.svg",
      "email": CAREERS_EMAIL,
      "telephone": `+91-${CAREERS_WHATSAPP_NUMBER}`,
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Lucknow",
        "addressRegion": "Uttar Pradesh",
        "postalCode": "226010",
        "addressCountry": "IN",
      },
    },
    {
      "@type": "WebPage",
      "@id": "https://tomish.in/careers#webpage",
      "name": CAREERS_TITLE,
      "url": "https://tomish.in/careers",
      "description": CAREERS_DESCRIPTION,
      "isPartOf": {
        "@id": "https://tomish.in/#website",
      },
      "about": {
        "@id": "https://tomish.in/#organization",
      },
    },
  ],
};

const FOCUS_AREAS = [
  {
    icon: GraduationCap,
    title: "Classroom STEM Teaching",
    description:
      "Guiding school students through practical experiments, project reviews, and conceptual clarity.",
  },
  {
    icon: Bot,
    title: "Robotics & Prototyping",
    description:
      "Helping learners assemble circuits, sensors, and mechanical models during lab sessions.",
  },
  {
    icon: Cpu,
    title: "AI & Applied Computing",
    description:
      "Introducing artificial intelligence concepts and logical problem-solving in age-appropriate ways.",
  },
  {
    icon: Workflow,
    title: "Automation & Lab Delivery",
    description:
      "Supporting hands-on automation workshops and school technology lab activities.",
  },
];

function CareersPage() {
  const mailtoUrl = buildCareersMailtoUrl();
  const whatsappUrl = buildCareersWhatsAppUrl();

  return (
    <>
      <SEO
        title={CAREERS_TITLE}
        description={CAREERS_DESCRIPTION}
        canonicalPath="/careers"
        schema={careersSchema}
      />

      <div className="w-full font-sans bg-slate-50 text-slate-800">
        {/* Page Header */}
        <section
          aria-labelledby="careers-heading"
          className="w-full py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-slate-50 border-b border-slate-200"
        >
          <div className="max-w-7xl mx-auto space-y-4">
            <Breadcrumbs
              items={[
                { label: "Home", path: "/" },
                { label: "Careers" },
              ]}
            />
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">
              TOMISH Careers
            </p>
            <h1
              id="careers-heading"
              className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-navy tracking-tight leading-[1.15]"
            >
              Careers at TOMISH
            </h1>
            <p className="text-sm sm:text-base lg:text-lg text-slate-600 max-w-3xl leading-relaxed">
              Help students build the skills of tomorrow. At TOMISH, educators and technology enthusiasts bring AI, robotics, STEM, and automation to life through hands-on learning. If you enjoy teaching, building, and learning with students, we&rsquo;d love to hear from you. Share your CV for current or future opportunities.
            </p>
          </div>
        </section>

        {/* Application Actions & Work Areas */}
        <section
          aria-labelledby="careers-apply-heading"
          className="w-full py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-white border-b border-slate-200"
        >
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Primary CV Sharing Card */}
            <div className="lg:col-span-7 rounded-xl bg-slate-50 border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6">
              <div className="space-y-2.5">
                <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                  Share Your CV
                </p>
                <h2
                  id="careers-apply-heading"
                  className="text-2xl sm:text-3xl font-serif font-bold text-navy tracking-tight"
                >
                  Apply for Current or Future Opportunities
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  We welcome interest from educators, trainers, and engineering enthusiasts who want to work with schools. Send us your CV directly by email or WhatsApp.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                <a
                  href={mailtoUrl}
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 min-h-[48px] rounded-lg bg-primary hover:bg-primary-hover text-white text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                >
                  <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Email Your CV</span>
                </a>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 min-h-[48px] rounded-lg bg-[#16a34a] hover:bg-[#15803d] text-white text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16a34a] focus-visible:ring-offset-2"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Send Your CV on WhatsApp</span>
                </a>
              </div>

              <div className="p-4 rounded-lg bg-surface-tint border border-secondary/70 flex items-start gap-3 text-xs sm:text-sm text-navy">
                <Paperclip className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                <p className="leading-relaxed">
                  <strong>Important:</strong> Both buttons open a prefilled draft for you. Please remember to attach your CV file to your email or upload and share your CV in the WhatsApp chat before sending.
                </p>
              </div>

              <div className="pt-2 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-600">
                <span>
                  Email:{" "}
                  <a
                    href={mailtoUrl}
                    className="font-semibold text-navy hover:text-primary transition-colors underline underline-offset-2"
                  >
                    {CAREERS_EMAIL}
                  </a>
                </span>
                <span>
                  WhatsApp:{" "}
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-navy hover:text-primary transition-colors underline underline-offset-2"
                  >
                    +91 {CAREERS_WHATSAPP_NUMBER}
                  </a>
                </span>
              </div>
            </div>

            {/* Focus Areas */}
            <div className="lg:col-span-5 rounded-xl bg-white border border-slate-200 p-6 sm:p-8 shadow-xs space-y-5">
              <div className="space-y-1.5">
                <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                  Our Focus Areas
                </p>
                <h2 className="text-xl font-serif font-bold text-navy">
                  Bringing Practical STEM to Schools
                </h2>
              </div>

              <ul className="space-y-4">
                {FOCUS_AREAS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <li key={item.title} className="flex items-start gap-3.5">
                      <div className="w-9 h-9 rounded-lg bg-surface-tint border border-secondary/60 flex items-center justify-center text-primary shrink-0 mt-0.5">
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="text-sm font-serif font-bold text-navy">
                          {item.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-0.5">
                          {item.description}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </section>

        {/* Explore More Links */}
        <section
          aria-label="Learn more about TOMISH"
          className="w-full py-12 px-4 sm:px-6 lg:px-8 bg-slate-50"
        >
          <div className="max-w-7xl mx-auto rounded-xl bg-navy text-white p-6 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-secondary">
                Learn About Our Work
              </p>
              <h2 className="text-xl sm:text-2xl font-serif font-bold text-white leading-snug">
                Explore TOMISH Programs &amp; Classroom Updates
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                See how TOMISH works with schools across India on practical robotics, AI, and STEM education.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto shrink-0">
              <Link
                to="/about"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-primary hover:bg-primary-hover text-white text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-navy"
              >
                <span>About TOMISH</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>

              <Link
                to="/news"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-transparent hover:bg-white/10 border border-white/30 text-white text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-navy"
              >
                <span>News &amp; Updates</span>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

export default memo(CareersPage);

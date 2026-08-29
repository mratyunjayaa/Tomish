import React from "react";
import SEO from "../components/common/SEO";
import HeroSection from "../components/hero/HeroSection";
import StateBar from "./StateBar";
import ServicesSection from "../components/ServicesSection";
import FounderSection from "./FounderSection";
import FeatureSection from "./FeatureSection";
import ProcessTimeline from "./ProcessTimeline";
import TestimonialsSection from "./TestimonialsSection";
import FaqSection from "../components/FaqSection";
import ContactForm from "../components/ContactForm";
import { FAQ_ITEMS } from "../constants/faqData";

const homeSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "EducationalOrganization",
      "@id": "https://tomish.in/#organization",
      "name": "TOMISH",
      "url": "https://tomish.in",
      "logo": "https://tomish.in/favicon.svg",
      "image": "https://tomish.in/og-image.svg",
      "description": "TOMISH empowers students and educational institutions with hands-on AI, Robotics, IoT, and STEM curriculum and labs.",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Lucknow",
        "addressRegion": "Uttar Pradesh",
        "addressCountry": "IN"
      },
      "contactPoint": {
        "@type": "ContactPoint",
        "contactType": "customer service",
        "email": "connect@tomish.in",
        "telephone": "+91-9478070741"
      }
    },
    {
      "@type": "WebSite",
      "@id": "https://tomish.in/#website",
      "url": "https://tomish.in",
      "name": "TOMISH",
      "description": "AI, Robotics & Technology Solutions",
      "publisher": {
        "@id": "https://tomish.in/#organization"
      }
    },
    {
      "@type": "FAQPage",
      "@id": "https://tomish.in/#faq",
      "mainEntity": FAQ_ITEMS.map((item) => ({
        "@type": "Question",
        "name": item.question,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": item.answer,
        },
      })),
    }
  ]
};

export default function HomePage() {
  return (
    <div className="flex flex-col w-full">
      <SEO
        title="TOMISH | AI, Robotics & Technology Solutions"
        description="Empowering students and schools with cutting-edge STEM, Robotics, AI, and IoT education programs. Discover hands-on learning kits and workshops."
        canonicalPath="/"
        schema={homeSchema}
      />
      <HeroSection />
      <StateBar />
      <ServicesSection />
      <FounderSection />
      <FeatureSection />
      <ProcessTimeline />
      <TestimonialsSection />
      <FaqSection />
      <ContactForm />
    </div>
  );
}

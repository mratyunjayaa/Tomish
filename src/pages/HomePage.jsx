import React from "react";
import SEO from "../components/common/SEO";
import HeroSection from "../components/hero/HeroSection";
import StateBar from "./StateBar";
import ServicesSection from "../components/ServicesSection";
import FeatureSection from "./FeatureSection";
import ProcessTimeline from "./ProcessTimeline";
import TestimonialsSection from "./TestimonialsSection";
import FounderSection from "./FounderSection";
import NewsPage from "./NewsPage";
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
      "description": "TOMISH supports schools with hands-on STEM, coding, AI, robotics and IoT learning through curriculum, teacher training and lab programs.",
      "email": "info@tomish.in",
      "telephone": "+91-9478070741",
      "sameAs": ["https://www.instagram.com/tomish.in"],
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Lucknow",
        "addressRegion": "Uttar Pradesh",
        "postalCode": "226010",
        "addressCountry": "IN"
      },
      "contactPoint": {
        "@type": "ContactPoint",
        "contactType": "customer service",
        "email": "info@tomish.in",
        "telephone": "+91-9478070741",
        "availableLanguage": ["English", "Hindi"]
      }
    },
    {
      "@type": "WebSite",
      "@id": "https://tomish.in/#website",
      "url": "https://tomish.in",
      "name": "TOMISH",
      "description": "TOMISH supports schools with hands-on STEM, coding, AI, robotics and IoT learning through curriculum, teacher training and lab programs.",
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
        title="TOMISH | STEM, Coding, AI & Robotics Education for Schools"
        description="TOMISH supports schools with hands-on STEM, coding, AI, robotics and IoT learning through curriculum, teacher training and lab programs."
        canonicalPath="/"
        schema={homeSchema}
      />
      <HeroSection />
      <StateBar />
      <ServicesSection />
      <FeatureSection />
      <ProcessTimeline />
      <TestimonialsSection />
      <FounderSection />
      <NewsPage isHomePreview />
      <FaqSection />
      <ContactForm />
    </div>
  );
}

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
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Which grade levels and age groups does the TOMISH STEM curriculum cater to?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "TOMISH curriculum is architected for K-12 students (Grades 1 through 12), split across Primary, Middle, and Senior tiers covering visual coding, Python, IoT with ESP32/Arduino, and Machine Learning."
          }
        },
        {
          "@type": "Question",
          "name": "Is the TOMISH curriculum aligned with NEP 2020, CBSE, and ICSE frameworks?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. All TOMISH course modules are mapped directly to India's National Education Policy (NEP 2020) recommendations and standard CBSE/ICSE computer science timetables."
          }
        },
        {
          "@type": "Question",
          "name": "What is included in the TOMISH Robotics & STEM hardware kits?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Kits include dual-core ESP32 and Arduino boards, modular sensor arrays (ultrasonic, PIR, IR, temperature), servo/DC motors, and solderless breadboards with child-safe 5V DC low-voltage protection."
          }
        },
        {
          "@type": "Question",
          "name": "How does TOMISH train school teachers with no prior coding background?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "We provide a turnkey 40-hour immersion bootcamp, minute-by-minute lesson scripts, visual schematics, code repositories, and weekly dedicated master engineer mentoring."
          }
        },
        {
          "@type": "Question",
          "name": "What is the typical timeline to launch a school STEM lab?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A standard school lab deployment and teacher certification rollout is completed in 7 to 14 business days from agreement."
          }
        }
      ]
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

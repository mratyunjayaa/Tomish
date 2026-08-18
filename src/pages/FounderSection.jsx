import React from "react";
import { useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import SEO from "../components/common/SEO";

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
      "name": "About TOMISH Solutions & Founder's Vision",
      "url": "https://tomish.in/about",
      "description": "Learn about Abhishek Mishra's vision to empower students in rural and urban communities with quality AI, STEM, and robotics learning.",
      "mainEntity": {
        "@type": "Person",
        "name": "Abhishek Mishra",
        "jobTitle": "Founder",
        "worksFor": {
          "@type": "EducationalOrganization",
          "name": "TOMISH"
        }
      }
    }
  ]
};

export default function FounderSection() {
  const location = useLocation();
  const isAboutPage = location.pathname === "/about";

  return (
    <>
      {isAboutPage && (
        <SEO
          title="About Us & Founder's Vision | TOMISH STEM Education"
          description="Learn about Abhishek Mishra's vision at TOMISH to empower students in rural and urban communities with quality AI, STEM, and robotics learning."
          canonicalPath="/about"
          schema={aboutSchema}
        />
      )}
      <section
        id="story"
        className="relative w-full py-20 px-4 flex items-center justify-center overflow-hidden font-sans"
        style={{
          backgroundColor: "rgba(118, 159, 205, 0.15)",
        }}
      >
        {/* Background Soft Glow Decorators */}
        <div 
          className="absolute -top-24 -left-24 h-72 w-72 rounded-full blur-3xl opacity-30 pointer-events-none"
          style={{ backgroundColor: "var(--color-primary, #0a61af)" }}
        />
        <div 
          className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full blur-3xl opacity-30 pointer-events-none"
          style={{ backgroundColor: "var(--color-secondary, #b9d7ea)" }}
        />

        {/* Main Vision Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative z-10 w-full max-w-2xl rounded-2xl p-8 sm:p-12 text-center border backdrop-blur-md shadow-lg transition-all duration-300"
          style={{
            backgroundColor: "rgba(255, 255, 255, 0.95)",
            borderColor: "var(--color-secondary, #b9d7ea)",
            boxShadow: "0 10px 30px -10px rgba(10, 97, 175, 0.15)",
          }}
        >
          {/* Title */}
          {isAboutPage ? (
            <h1
              className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-4 font-serif"
              style={{ color: "var(--color-primary, #0a61af)" }}
            >
              Our Founder's Vision
            </h1>
          ) : (
            <h2
              className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-4 font-serif"
              style={{ color: "var(--color-primary, #0a61af)" }}
            >
              Our Founder's Vision
            </h2>
          )}

          {/* Vision Statement */}
          <p className="text-sm sm:text-base italic leading-relaxed text-slate-700 max-w-xl mx-auto mb-6">
            Recognising that many students, especially in rural communities, lack access to future-ready education, Abhishek Mishra{" "}
            took the initiative to ensure they are not left behind in the AI-driven world through quality STEM learning.
          </p>

          {/* Action Link using Standard Smooth Anchor */}
          <motion.div whileHover={{ x: 3 }} className="inline-block">
            <a
              href="#story"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold transition-colors cursor-pointer hover:opacity-80"
              style={{ color: "var(--color-accent, #4381b0)" }}
            >
              <span>Read the full story</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </motion.div>
        </motion.div>
      </section>
    </>
  );
}

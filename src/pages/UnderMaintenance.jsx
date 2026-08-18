import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Newspaper, ArrowLeft, Bell, Sparkles, Clock } from "lucide-react";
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
        title="News & Press Desk | TOMISH Education Updates"
        description="Stay updated on the latest STEM education initiatives, school lab launches, robotics competitions, and press releases from TOMISH."
        canonicalPath="/news"
        schema={newsSchema}
      />
      <div className="relative min-h-[85vh] w-full bg-slate-50 font-sans text-slate-800 overflow-hidden flex items-center justify-center px-4 sm:px-6 lg:px-8">
        
        {/* Background Glow Blobs styled with Theme Tokens */}
        <div 
          className="pointer-events-none absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full blur-[140px] animate-pulse duration-1000"
          style={{ backgroundColor: "var(--color-primary, #0a61af)", opacity: 0.08 }}
        />
        <div 
          className="pointer-events-none absolute -bottom-40 -right-40 h-[500px] w-[500px] rounded-full blur-[140px]" 
          style={{ backgroundColor: "var(--color-accent, #4381b0)", opacity: 0.08 }}
        />

        {/* Background Grid Pattern Overlay */}
        <div 
          className="pointer-events-none absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `radial-gradient(rgba(10, 97, 175, 0.5) 1px, transparent 1px)`,
            backgroundSize: "28px 28px",
          }}
        />

        {/* Main Glassmorphism Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="relative z-10 max-w-2xl w-full text-center bg-white border border-slate-200/80 rounded-3xl p-8 sm:p-12 shadow-xl overflow-hidden"
        >
          {/* Animated Icon Badge */}
          <div className="relative inline-flex items-center justify-center mb-8">
            <div 
              className="w-20 h-20 rounded-2xl flex items-center justify-center shadow-md border"
              style={{ 
                backgroundColor: "rgba(10, 97, 175, 0.08)",
                borderColor: "rgba(67, 129, 176, 0.3)",
              }}
            >
              <Newspaper 
                className="w-10 h-10 animate-pulse text-[var(--color-primary,#0a61af)]" 
              />
            </div>
            
            <div 
              className="absolute -bottom-2 -right-2 p-1.5 rounded-lg text-white shadow-md"
              style={{ backgroundColor: "var(--color-primary, #0a61af)" }}
            >
              <Bell className="w-4 h-4" />
            </div>
          </div>

          {/* Status Pill Badge */}
          <div 
            className="mb-4 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-slate-200 bg-slate-50 text-xs font-mono font-semibold uppercase tracking-widest text-[var(--color-primary,#0a61af)]"
          >
            <Sparkles className="w-3.5 h-3.5 text-[var(--color-primary,#0a61af)]" />
            <span>Press &amp; Media Desk</span>
          </div>

          {/* Main Heading */}
          <h1 
            className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold tracking-tight text-[var(--color-primary,#0a61af)] mb-4"
            style={{ fontFamily: 'var(--font-serif, "Ivar Display", serif)' }}
          >
            News &amp; Updates Portal Under Maintenance
          </h1>

          {/* Subtitle / Description */}
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-lg mx-auto mb-8 font-sans">
            We are currently updating our News &amp; Media center with our latest school partnerships, STEM workshops, press releases, and student success stories.
          </p>

          {/* Launch Status Box */}
          <div className="p-4 mb-8 rounded-2xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-600 flex items-center justify-center gap-3 max-w-md mx-auto">
            <Clock className="w-5 h-5 shrink-0 text-[var(--color-primary,#0a61af)]" />
            <span>News Hub Live In: <strong className="text-slate-900">Coming Soon</strong></span>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/"
              className="w-full sm:w-auto px-6 py-3 rounded-xl text-white text-sm font-semibold transition-all duration-300 flex items-center justify-center gap-2 shadow-md active:scale-95"
              style={{ 
                backgroundColor: "var(--color-primary, #0a61af)",
                boxShadow: "0 10px 20px -5px rgba(10, 97, 175, 0.3)" 
              }}
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Home</span>
            </Link>

            <Link
              to="/contact"
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 hover:text-slate-900 text-sm font-semibold transition-all duration-300 flex items-center justify-center active:scale-95 shadow-xs"
            >
              Contact Media Team
            </Link>
          </div>
        </motion.div>
      </div>
    </>
  );
}

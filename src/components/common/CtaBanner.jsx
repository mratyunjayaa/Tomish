import React, { memo } from "react";
import { Link } from "react-router-dom";
import { MessageCircle, Calendar, ArrowRight, Sparkles } from "lucide-react";

const WHATSAPP_NUMBER = "9478070741";
const WHATSAPP_MESSAGE = encodeURIComponent(
  "Hello! I am interested in partnering with your STEM education programs."
);
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`;

function CtaBanner() {
  return (
    <section className="w-full py-8 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-4xl mx-auto">
        {/* Main Banner Card */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[var(--color-primary,#0a61af)] to-[var(--color-accent,#4381b0)] p-6 sm:p-8 shadow-xl text-white">
          
          {/* Animated Background Mesh using Theme Tokens */}
          <div className="pointer-events-none absolute -top-20 -left-20 h-64 w-64 rounded-full bg-white/10 blur-[80px]" />
          <div 
            className="pointer-events-none absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-white/10 blur-[80px]" 
          />

          {/* Grid Pattern Overlay */}
          <div 
            className="pointer-events-none absolute inset-0 opacity-[0.06]"
            style={{
              backgroundImage: `radial-gradient(rgba(255, 255, 255, 0.8) 1px, transparent 1px)`,
              backgroundSize: "20px 20px",
            }}
          />

          {/* Horizontal Split Content Layout */}
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-6 text-left">
            
            {/* Left Column: Text & Badge */}
            <div className="space-y-3 max-w-xl text-center lg:text-left">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-[11px] font-mono tracking-wide text-white font-medium">
                <Sparkles className="w-3.5 h-3.5 text-secondary animate-spin" style={{ animationDuration: '8s' }} />
                Transforming STEM Education
              </span>

              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white leading-tight font-serif">
                Ready to Elevate Learning?
              </h2>

              <p className="text-xs sm:text-sm text-slate-100 leading-relaxed font-sans">
                Join the revolution in educational excellence with practical AI, Robotics, and IoT programs.
              </p>
            </div>

            {/* Right Column: CTAs */}
            <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-center gap-3 w-full lg:w-auto shrink-0">
              {/* WhatsApp Action Button */}
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-5 py-2.5 bg-white/15 hover:bg-white/25 border border-white/30 text-white text-xs sm:text-sm font-semibold rounded-xl shadow-md transition-all duration-300 flex items-center justify-center gap-2 active:scale-95 group backdrop-blur-md"
              >
                <MessageCircle className="w-4 h-4 transition-transform group-hover:scale-110" />
                <span>Chat on WhatsApp</span>
              </a>

              {/* Schedule Demo Button (Routes to /contact via React Router Link) */}
              <Link
                to="/contact"
                className="w-full sm:w-auto px-5 py-2.5 bg-white hover:bg-slate-100 text-[var(--color-primary,#0a61af)] text-xs sm:text-sm font-bold rounded-xl shadow-md transition-all duration-300 flex items-center justify-center gap-2 active:scale-95 group"
              >
                <Calendar className="w-4 h-4 text-[var(--color-primary,#0a61af)]" />
                <span>Schedule Demo</span>
                <ArrowRight className="w-3.5 h-3.5 text-[var(--color-primary,#0a61af)] transition-transform group-hover:translate-x-1" />
              </Link>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

export default memo(CtaBanner);
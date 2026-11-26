import React, { memo } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="w-full bg-slate-50 text-navy font-sans border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-center">
          {/* Primary Message & Actions */}
          <div className="lg:col-span-6 space-y-5 sm:space-y-6 text-left">
            <h1
              id="hero-heading"
              className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] xl:text-[3rem] font-bold leading-[1.15] tracking-tight text-navy [text-wrap:balance]"
            >
              Practical AI, Robotics &amp; STEM Learning Built for Schools
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
              TOMISH partners with K–12 schools across India to deliver hands-on hardware kits, structured curriculum, trained educators, and ongoing classroom support.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-lg bg-primary hover:bg-primary-hover text-white text-sm sm:text-base font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-slate-50"
              >
                <span>Book a School Demo</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>

              <Link
                to="/services"
                className="inline-flex items-center justify-center min-h-[48px] px-6 py-3 rounded-lg bg-white hover:bg-slate-100 text-navy border border-slate-300 text-sm sm:text-base font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-slate-50"
              >
                Explore Programs
              </Link>
            </div>
          </div>

          {/* Classroom Illustration */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-md aspect-[4/3] sm:aspect-video">
              <img
                src="/assets/aistudio/image_af63a448.png"
                alt="Illustration of an educator guiding school students seated at classroom desks with laptops and textbooks during a practical STEM session"
                className="w-full h-full object-cover object-[65%_45%] sm:object-center block"
                loading="eager"
                decoding="async"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default memo(HeroSection);
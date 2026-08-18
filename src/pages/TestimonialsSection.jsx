import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Star, Quote, ArrowLeft, ArrowRight } from "lucide-react";
import { testimonialsData } from "../constants/testimonialsData";

export default function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [itemsPerPage, setItemsPerPage] = useState(1);

  const testimonials = testimonialsData || [];
  const totalItems = testimonials.length;
  const maxIndex = Math.max(0, totalItems - itemsPerPage);

  // Track window resize safely for responsive slide steps
  useEffect(() => {
    const updateItemsPerPage = () => {
      const perPage = window.innerWidth >= 768 ? 3 : 1;
      setItemsPerPage(perPage);
      setCurrentIndex((prev) => Math.min(prev, Math.max(0, totalItems - perPage)));
    };

    updateItemsPerPage();
    window.addEventListener("resize", updateItemsPerPage);
    return () => window.removeEventListener("resize", updateItemsPerPage);
  }, [totalItems]);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  // Auto-play timer
  useEffect(() => {
    if (isHovered || maxIndex <= 0) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, 4500);

    return () => clearInterval(interval);
  }, [isHovered, maxIndex]);

  return (
    <section className="relative w-full py-16 sm:py-20 px-4 sm:px-8 md:px-12 bg-slate-50/60 font-sans text-slate-800 overflow-hidden border-t border-slate-200/80">
      
      {/* Background Animated Subtle Theme Glows */}
      <div className="pointer-events-none absolute -top-40 -left-40 h-96 w-96 rounded-full bg-[var(--color-primary,#0a61af)]/10 blur-[130px]" />
      <div 
        className="pointer-events-none absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-[var(--color-accent,#4381b0)]/10 blur-[130px]"
      />

      {/* Grid Pattern Texture */}
      <div 
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `radial-gradient(rgba(10, 97, 175, 0.5) 1px, transparent 1px)`,
          backgroundSize: "28px 28px",
        }}
      />

      <div className="mx-auto max-w-7xl relative z-10">
        
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center mb-10 sm:mb-14">
          <span className="text-xs font-mono uppercase tracking-widest px-3.5 py-1.5 rounded-full border border-[var(--color-accent,#4381b0)]/40 text-[var(--color-primary,#0a61af)] bg-white shadow-xs inline-block mb-3 font-semibold">
            Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight font-serif text-[var(--color-primary,#0a61af)]">
            Voices of Transformation
          </h2>
          <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
            Hear from the educators, partners, and students who experience our impact firsthand.
          </p>
        </div>

        {/* Carousel Container */}
        <div
          className="relative w-full"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Smooth Sliding Track */}
          <div className="overflow-hidden py-4">
            <motion.div
              className="flex transition-transform duration-500 ease-out"
              style={{
                transform: `translateX(-${currentIndex * (100 / itemsPerPage)}%)`,
              }}
            >
              {testimonials.map((testimonial, idx) => (
                <div
                  key={testimonial.id || idx}
                  className="w-full md:w-1/3 shrink-0 px-3 sm:px-4"
                >
                  <motion.div
                    whileHover={{ y: -6, transition: { duration: 0.2 } }}
                    className="h-full bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 shadow-md flex flex-col justify-between relative group hover:border-[var(--color-primary,#0a61af)]/60 hover:shadow-xl transition-all duration-300"
                  >
                    <div>
                      {/* Rating & Quote Watermark */}
                      <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-1 text-[var(--color-accent,#4381b0)]">
                          {[...Array(testimonial.rating || 5)].map((_, i) => (
                            <Star key={i} className="w-4 h-4 fill-[var(--color-accent,#4381b0)] stroke-[var(--color-accent,#4381b0)]" />
                          ))}
                        </div>
                        <Quote className="w-8 h-8 text-slate-200 group-hover:text-[var(--color-accent,#4381b0)] transition-colors" />
                      </div>

                      {/* Quote Text */}
                      <p className="text-xs sm:text-sm italic leading-relaxed text-slate-600 mb-8 font-sans">
                        "{testimonial.quote}"
                      </p>
                    </div>

                    {/* Author Details */}
                    <div className="border-t border-slate-100 pt-4">
                      <h3 className="text-sm sm:text-base font-bold text-slate-900 group-hover:text-[var(--color-primary,#0a61af)] transition-colors">
                        {testimonial.name}
                      </h3>
                      <p className="text-xs text-[var(--color-accent,#4381b0)] mt-0.5 font-medium">
                        {testimonial.role}
                      </p>
                    </div>
                  </motion.div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Centered Navigation Buttons */}
          {totalItems > 1 && (
            <div className="flex items-center justify-center gap-4 mt-8">
              <button
                onClick={handlePrev}
                aria-label="Previous testimonial"
                className="w-11 h-11 rounded-full bg-white hover:bg-[var(--color-primary,#0a61af)] border border-slate-200 text-slate-700 hover:text-white flex items-center justify-center transition-all duration-200 active:scale-95 shadow-md"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>

              <button
                onClick={handleNext}
                aria-label="Next testimonial"
                className="w-11 h-11 rounded-full bg-white hover:bg-[var(--color-primary,#0a61af)] border border-slate-200 text-slate-700 hover:text-white flex items-center justify-center transition-all duration-200 active:scale-95 shadow-md"
              >
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          )}

          {/* Pagination Indicators / Dots */}
          {maxIndex > 0 && (
            <div className="flex items-center justify-center gap-2 mt-5">
              {Array.from({ length: maxIndex + 1 }).map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  aria-label={`Go to slide ${index + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-300 focus:outline-none focus:ring-1 focus:ring-[var(--color-primary,#0a61af)] ${
                    currentIndex === index
                      ? "w-7 bg-[var(--color-primary,#0a61af)]"
                      : "w-2 bg-slate-300 hover:bg-slate-400"
                  }`}
                />
              ))}
            </div>
          )}

        </div>
      </div>
    </section>
  );
}
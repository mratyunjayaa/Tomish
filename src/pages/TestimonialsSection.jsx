import React, { useState, useEffect, useCallback, memo } from "react";
import { Quote, ArrowLeft, ArrowRight } from "lucide-react";
import { testimonialsData } from "../constants/testimonialsData";

const TestimonialCard = memo(function TestimonialCard({ testimonial }) {
  return (
    <article className="h-full bg-white rounded-xl p-6 border border-slate-200 shadow-xs flex flex-col justify-between">
      <div>
        <Quote className="w-6 h-6 text-secondary mb-4" aria-hidden="true" />
        <p className="text-sm leading-relaxed text-slate-700 mb-6 font-sans">
          &ldquo;{testimonial.quote}&rdquo;
        </p>
      </div>

      <div className="border-t border-slate-100 pt-4">
        <h3 className="text-sm font-bold text-navy">
          {testimonial.name}
        </h3>
        <p className="text-xs text-slate-600 mt-0.5 leading-snug">
          {testimonial.role}
        </p>
      </div>
    </article>
  );
});

function TestimonialsSection() {
  const [currentPage, setCurrentPage] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(3);

  const testimonials = testimonialsData || [];
  const totalItems = testimonials.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / itemsPerPage));

  useEffect(() => {
    const updateItemsPerPage = () => {
      const perPage = window.innerWidth >= 1024 ? 3 : window.innerWidth >= 768 ? 2 : 1;
      setItemsPerPage(perPage);
      setCurrentPage((prev) => {
        const nextTotalPages = Math.max(1, Math.ceil(totalItems / perPage));
        return Math.min(prev, nextTotalPages - 1);
      });
    };

    updateItemsPerPage();
    window.addEventListener("resize", updateItemsPerPage);
    return () => window.removeEventListener("resize", updateItemsPerPage);
  }, [totalItems]);

  const handleNext = useCallback(() => {
    setCurrentPage((prev) => (prev + 1 >= totalPages ? 0 : prev + 1));
  }, [totalPages]);

  const handlePrev = useCallback(() => {
    setCurrentPage((prev) => (prev <= 0 ? totalPages - 1 : prev - 1));
  }, [totalPages]);

  const startIndex = currentPage * itemsPerPage;
  const visibleTestimonials = testimonials.slice(startIndex, startIndex + itemsPerPage);

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-white font-sans border-b border-slate-200"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl space-y-2.5">
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">
              School Leadership &amp; Parent Feedback
            </p>
            <h2
              id="testimonials-heading"
              className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold tracking-tight text-navy"
            >
              Voices from Partner Schools
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Feedback from school principals and parents across India running TOMISH programs.
            </p>
          </div>

          {totalPages > 1 && (
            <div className="flex items-center gap-3 shrink-0">
              <span className="text-xs font-medium text-slate-500 tabular-nums">
                {currentPage + 1} / {totalPages}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous testimonial"
                  className="w-10 h-10 rounded-lg bg-white hover:bg-slate-50 border border-slate-300 text-navy flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next testimonial"
                  className="w-10 h-10 rounded-lg bg-white hover:bg-slate-50 border border-slate-300 text-navy flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleTestimonials.map((testimonial, idx) => (
            <TestimonialCard
              key={testimonial.id || startIndex + idx}
              testimonial={testimonial}
            />
          ))}
        </div>

        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 mt-7">
            {Array.from({ length: totalPages }).map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setCurrentPage(index)}
                aria-label={`Show testimonial page ${index + 1}`}
                aria-current={currentPage === index ? "true" : undefined}
                className={`h-2 rounded-full transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                  currentPage === index
                    ? "w-6 bg-primary"
                    : "w-2 bg-slate-300 hover:bg-slate-400"
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default memo(TestimonialsSection);
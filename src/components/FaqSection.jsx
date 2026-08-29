import React, { useState, useCallback, memo } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { Plus, ArrowRight, MessageCircle } from "lucide-react";
import { FAQ_ITEMS } from "../constants/faqData";

const WHATSAPP_NUMBER = "9478070741";
const WHATSAPP_MESSAGE = encodeURIComponent(
  "Hello TOMISH! I would like to inquire about your STEM and Robotics programs for our school."
);
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`;

function FaqSection() {
  const prefersReducedMotion = useReducedMotion();
  // Only one FAQ open at a time; null means all closed by default
  const [openId, setOpenId] = useState(null);

  const toggleItem = useCallback((id) => {
    setOpenId((prev) => (prev === id ? null : id));
  }, []);

  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="relative w-full py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-slate-50/60 font-sans text-slate-800 border-t border-slate-200/70"
    >
      <div className="relative z-10 mx-auto max-w-3xl">
        
        {/* Section Header */}
        <div className="text-center mb-10 sm:mb-14">
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-[var(--color-primary,#0a61af)] mb-2">
            FAQ
          </p>

          <h2
            id="faq-title"
            className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-slate-900 leading-tight"
          >
            Frequently Asked Questions
          </h2>

          <p className="mt-3 text-sm sm:text-base text-slate-600 max-w-xl mx-auto leading-relaxed">
            Essential information for school administrators, coordinators, and educators exploring TOMISH STEM and Robotics programs.
          </p>
        </div>

        {/* Minimal Accordion List */}
        <div className="space-y-3">
          {FAQ_ITEMS.map((faq) => {
            const isOpen = openId === faq.id;

            return (
              <div
                key={faq.id}
                id={`faq-item-${faq.id}`}
                className={`rounded-2xl border transition-all duration-200 bg-white ${
                  isOpen
                    ? "border-[var(--color-primary,#0a61af)]/40 shadow-sm"
                    : "border-slate-200/80 hover:border-slate-300"
                }`}
              >
                <h3>
                  <button
                    type="button"
                    id={`faq-btn-${faq.id}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${faq.id}`}
                    onClick={() => toggleItem(faq.id)}
                    className="w-full text-left p-4 sm:p-5 flex items-center justify-between gap-4 cursor-pointer rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary,#0a61af)] transition-colors group"
                  >
                    <span className="text-sm sm:text-base font-medium text-slate-900 group-hover:text-[var(--color-primary,#0a61af)] transition-colors leading-snug">
                      {faq.question}
                    </span>

                    <span
                      aria-hidden="true"
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                        isOpen
                          ? "bg-[var(--color-primary,#0a61af)] text-white rotate-45"
                          : "bg-slate-100 text-slate-600 group-hover:bg-slate-200 group-hover:text-slate-900 rotate-0"
                      }`}
                    >
                      <Plus className="h-4 w-4 stroke-[2.5]" />
                    </span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-answer-${faq.id}`}
                      role="region"
                      aria-labelledby={`faq-btn-${faq.id}`}
                      initial={
                        prefersReducedMotion
                          ? { opacity: 1, height: "auto" }
                          : { opacity: 0, height: 0 }
                      }
                      animate={{ opacity: 1, height: "auto" }}
                      exit={
                        prefersReducedMotion
                          ? { opacity: 0 }
                          : { opacity: 0, height: 0 }
                      }
                      transition={{
                        duration: prefersReducedMotion ? 0 : 0.25,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="overflow-hidden"
                    >
                      <div className="px-4 sm:px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                        <p className="pt-2">{faq.answer}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Minimal Bottom Help CTA */}
        <div className="mt-12 text-center pt-8 border-t border-slate-200/60">
          <p className="text-xs sm:text-sm text-slate-600 mb-4">
            Still have questions about implementing STEM education at your institution?
          </p>
          
          <div className="inline-flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/contact"
              id="faq-contact-link"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[var(--color-primary,#0a61af)] text-white text-xs sm:text-sm font-semibold hover:bg-[var(--color-accent,#4381b0)] transition-all shadow-xs active:scale-95"
            >
              <span>Request School Consultation</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              id="faq-whatsapp-link"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 text-xs sm:text-sm font-medium hover:bg-slate-50 transition active:scale-95"
            >
              <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
              <span>WhatsApp Us</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}

export default memo(FaqSection);

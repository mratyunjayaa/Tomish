import React, { useState, useCallback, memo } from "react";
import { Link } from "react-router-dom";
import { Plus, ArrowRight, MessageCircle } from "lucide-react";
import { FAQ_ITEMS } from "../constants/faqData";

const WHATSAPP_NUMBER = "9478070741";
const WHATSAPP_MESSAGE = encodeURIComponent(
  "Hello TOMISH! I would like to inquire about your STEM and Robotics programs for our school."
);
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`;

function FaqSection() {
  const [openId, setOpenId] = useState(null);

  const toggleItem = useCallback((id) => {
    setOpenId((prev) => (prev === id ? null : id));
  }, []);

  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-slate-50 font-sans text-slate-800 border-b border-slate-200"
    >
      <div className="mx-auto max-w-4xl">
        <div className="text-center mb-10 sm:mb-12 space-y-2.5">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            Frequently Asked Questions
          </p>
          <h2
            id="faq-title"
            className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-navy leading-tight"
          >
            Answers for School Administrators &amp; Coordinators
          </h2>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Practical details on curriculum alignment, hardware safety, batch sizes, and on-campus training.
          </p>
        </div>

        <div className="space-y-3">
          {FAQ_ITEMS.map((faq) => {
            const isOpen = openId === faq.id;

            return (
              <div
                key={faq.id}
                id={`faq-item-${faq.id}`}
                className={`rounded-xl border transition-colors duration-150 bg-white ${
                  isOpen
                    ? "border-primary/50 shadow-xs"
                    : "border-slate-200 hover:border-slate-300"
                }`}
              >
                <h3>
                  <button
                    type="button"
                    id={`faq-btn-${faq.id}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${faq.id}`}
                    onClick={() => toggleItem(faq.id)}
                    className="w-full text-left px-5 py-4 flex items-center justify-between gap-4 cursor-pointer rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary group"
                  >
                    <span className="text-sm sm:text-base font-semibold text-navy group-hover:text-primary transition-colors leading-snug">
                      {faq.question}
                    </span>

                    <span
                      aria-hidden="true"
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-transform duration-150 ${
                        isOpen
                          ? "bg-primary text-white rotate-45"
                          : "bg-slate-100 text-slate-600 group-hover:bg-slate-200 group-hover:text-navy"
                      }`}
                    >
                      <Plus className="h-4 w-4 stroke-[2.25]" />
                    </span>
                  </button>
                </h3>

                {isOpen && (
                  <div
                    id={`faq-answer-${faq.id}`}
                    role="region"
                    aria-labelledby={`faq-btn-${faq.id}`}
                    className="px-5 pb-5 pt-1 text-sm text-slate-600 leading-relaxed border-t border-slate-100"
                  >
                    <p className="pt-2.5">{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-10 text-center pt-8 border-t border-slate-200">
          <p className="text-sm text-slate-600 mb-4">
            Have specific questions about your school&apos;s timetable or infrastructure?
          </p>

          <div className="inline-flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/contact"
              id="faq-contact-link"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary hover:bg-primary-hover text-white text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              <span>Book a School Demo</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              id="faq-whatsapp-link"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white border border-slate-300 text-navy text-sm font-semibold hover:bg-slate-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              <MessageCircle className="w-4 h-4 text-primary" aria-hidden="true" />
              <span>WhatsApp Us</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default memo(FaqSection);

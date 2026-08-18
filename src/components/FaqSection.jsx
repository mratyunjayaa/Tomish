import React, { useState, useMemo, useCallback, memo } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  ChevronDown,
  Search,
  X,
  HelpCircle,
  Sparkles,
  ArrowRight,
  MessageCircle,
  Check,
  Share2,
  ThumbsUp,
  ThumbsDown,
} from "lucide-react";
import { FAQ_CATEGORIES, FAQ_ITEMS } from "../constants/faqData";

const WHATSAPP_NUMBER = "9478070741";
const WHATSAPP_MESSAGE = encodeURIComponent(
  "Hello TOMISH! I have a question regarding your STEM curriculum, hardware kits, and school lab setups."
);
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`;

function FaqSection() {
  const prefersReducedMotion = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [openIds, setOpenIds] = useState(() => new Set(["grade-levels", "hardware-components"]));
  const [copiedId, setCopiedId] = useState(null);
  const [feedbackState, setFeedbackState] = useState({});

  // Category & search filtering
  const filteredFaqs = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();
    return FAQ_ITEMS.filter((item) => {
      const matchesCategory =
        selectedCategory === "all" || item.category === selectedCategory;
      const matchesSearch =
        !query ||
        item.question.toLowerCase().includes(query) ||
        item.answer.toLowerCase().includes(query) ||
        item.summary.toLowerCase().includes(query) ||
        item.tags.some((tag) => tag.toLowerCase().includes(query));

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  // Toggle single item accordion state (allows multiple open or accordion mode)
  const toggleItem = useCallback((id) => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }, []);

  const expandAll = useCallback(() => {
    setOpenIds(new Set(filteredFaqs.map((f) => f.id)));
  }, [filteredFaqs]);

  const collapseAll = useCallback(() => {
    setOpenIds(new Set());
  }, []);

  // Copy shareable anchor link
  const handleCopyLink = useCallback((id, e) => {
    e.stopPropagation();
    const url = `${window.location.origin}${window.location.pathname}#faq-${id}`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(url);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    }
  }, []);

  // Feedback handler
  const handleFeedback = useCallback((id, isPositive, e) => {
    e.stopPropagation();
    setFeedbackState((prev) => ({
      ...prev,
      [id]: isPositive ? "helpful" : "unhelpful",
    }));
  }, []);

  // Count items per category for tab badges
  const categoryCounts = useMemo(() => {
    const counts = { all: FAQ_ITEMS.length };
    FAQ_ITEMS.forEach((item) => {
      counts[item.category] = (counts[item.category] || 0) + 1;
    });
    return counts;
  }, []);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative w-full py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-slate-50/70 font-sans text-slate-800 overflow-hidden border-t border-slate-200/80"
    >
      {/* Background Animated Theme Glow Blobs */}
      <div className="pointer-events-none absolute -top-40 -left-40 h-[450px] w-[450px] rounded-full bg-[var(--color-primary,#0a61af)]/10 blur-[130px]" />
      <div className="pointer-events-none absolute -bottom-40 -right-40 h-[450px] w-[450px] rounded-full bg-[var(--color-accent,#4381b0)]/10 blur-[130px]" />

      {/* Subtle Matrix Dot Texture */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `radial-gradient(var(--color-primary, #0a61af) 1px, transparent 1px)`,
          backgroundSize: "24px 24px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-5xl">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--color-primary,#0a61af)]/10 border border-[var(--color-primary,#0a61af)]/20 text-xs sm:text-sm font-semibold text-[var(--color-primary,#0a61af)] mb-4 shadow-xs">
            <HelpCircle className="w-4 h-4 text-[var(--color-primary,#0a61af)] shrink-0" />
            <span>Frequently Asked Questions</span>
          </div>

          <h2
            id="faq-heading"
            className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-slate-900 leading-tight"
          >
            Everything You Need to Know About{" "}
            <span className="text-[var(--color-primary,#0a61af)]">TOMISH Programs</span>
          </h2>

          <p className="mt-4 text-sm sm:text-base md:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Clear, transparent answers on our K-12 STEM curriculum, student hardware kits,
            faculty certifications, and turnkey school laboratory setups.
          </p>

          {/* Quick Metrics Strip */}
          <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-3xl mx-auto">
            <div className="p-3 bg-white/80 backdrop-blur-xs rounded-xl border border-slate-200/80 text-center shadow-xs">
              <span className="block text-xl sm:text-2xl font-bold text-[var(--color-primary,#0a61af)]">K-12</span>
              <span className="text-[11px] sm:text-xs text-slate-500 font-medium">Curriculum Range</span>
            </div>
            <div className="p-3 bg-white/80 backdrop-blur-xs rounded-xl border border-slate-200/80 text-center shadow-xs">
              <span className="block text-xl sm:text-2xl font-bold text-[var(--color-primary,#0a61af)]">100%</span>
              <span className="text-[11px] sm:text-xs text-slate-500 font-medium">Child-Safe 5V DC</span>
            </div>
            <div className="p-3 bg-white/80 backdrop-blur-xs rounded-xl border border-slate-200/80 text-center shadow-xs">
              <span className="block text-xl sm:text-2xl font-bold text-[var(--color-primary,#0a61af)]">40 Hrs</span>
              <span className="text-[11px] sm:text-xs text-slate-500 font-medium">Teacher Training</span>
            </div>
            <div className="p-3 bg-white/80 backdrop-blur-xs rounded-xl border border-slate-200/80 text-center shadow-xs">
              <span className="block text-xl sm:text-2xl font-bold text-[var(--color-primary,#0a61af)]">7-14 Days</span>
              <span className="text-[11px] sm:text-xs text-slate-500 font-medium">Turnkey Launch</span>
            </div>
          </div>
        </div>

        {/* Interactive Controls: Search Bar & Actions */}
        <div className="space-y-6 mb-8">
          <div className="relative max-w-2xl mx-auto">
            <div className="relative flex items-center">
              <Search className="absolute left-4 w-5 h-5 text-slate-400 pointer-events-none" />
              <input
                id="faq-search-input"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search topics (e.g., NEP 2020, ESP32, teacher training, replacements)..."
                className="w-full pl-11 pr-10 py-3.5 bg-white border border-slate-200 rounded-2xl text-slate-900 text-sm placeholder-slate-400 shadow-xs focus:outline-none focus:ring-2 focus:ring-[var(--color-primary,#0a61af)] focus:border-transparent transition-all"
                aria-label="Search frequently asked questions"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3.5 p-1 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition"
                  aria-label="Clear search query"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center justify-center flex-wrap gap-2 pt-1">
            {FAQ_CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              const isSelected = selectedCategory === cat.id;
              const count = categoryCounts[cat.id] || 0;

              return (
                <button
                  key={cat.id}
                  id={`faq-tab-${cat.id}`}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-150 active:scale-95 border ${
                    isSelected
                      ? "bg-[var(--color-primary,#0a61af)] text-white border-[var(--color-primary,#0a61af)] shadow-sm shadow-[var(--color-primary,#0a61af)]/25"
                      : "bg-white text-slate-700 hover:text-[var(--color-primary,#0a61af)] hover:bg-slate-50 border-slate-200/80 shadow-2xs"
                  }`}
                  aria-selected={isSelected}
                  role="tab"
                >
                  <Icon className={`w-4 h-4 ${isSelected ? "text-white" : "text-[var(--color-primary,#0a61af)]"}`} />
                  <span>{cat.label}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                      isSelected
                        ? "bg-white/20 text-white"
                        : "bg-slate-100 text-slate-600 group-hover:bg-slate-200"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Expand/Collapse All Subheader */}
          <div className="flex items-center justify-between text-xs text-slate-500 max-w-4xl mx-auto px-1 pt-1">
            <span>
              Showing{" "}
              <strong className="font-semibold text-slate-900">
                {filteredFaqs.length}
              </strong>{" "}
              {filteredFaqs.length === 1 ? "question" : "questions"}
              {searchQuery && ` for "${searchQuery}"`}
            </span>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={expandAll}
                className="hover:text-[var(--color-primary,#0a61af)] font-medium transition cursor-pointer"
              >
                Expand all
              </button>
              <span className="text-slate-300">|</span>
              <button
                type="button"
                onClick={collapseAll}
                className="hover:text-[var(--color-primary,#0a61af)] font-medium transition cursor-pointer"
              >
                Collapse all
              </button>
            </div>
          </div>
        </div>

        {/* FAQ Accordion List */}
        {filteredFaqs.length > 0 ? (
          <div className="space-y-3.5 max-w-4xl mx-auto">
            {filteredFaqs.map((faq, index) => {
              const isOpen = openIds.has(faq.id);
              const isHelpful = feedbackState[faq.id];

              return (
                <motion.div
                  key={faq.id}
                  id={`faq-${faq.id}`}
                  layout={!prefersReducedMotion}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, delay: index * 0.03 }}
                  className={`group rounded-2xl border transition-all duration-200 bg-white ${
                    isOpen
                      ? "border-[var(--color-primary,#0a61af)]/40 shadow-md shadow-[var(--color-primary,#0a61af)]/5 ring-1 ring-[var(--color-primary,#0a61af)]/20"
                      : "border-slate-200/80 hover:border-slate-300 shadow-xs"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleItem(faq.id)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${faq.id}`}
                    id={`faq-btn-${faq.id}`}
                    className="w-full text-left p-5 sm:p-6 flex items-start justify-between gap-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary,#0a61af)] rounded-2xl"
                  >
                    <div className="space-y-1.5 pr-2">
                      <div className="flex flex-wrap items-center gap-2">
                        {faq.tags.map((tag) => (
                          <span
                            key={tag}
                            className="inline-block text-[10px] sm:text-[11px] font-medium px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 border border-slate-200/60"
                          >
                            {tag}
                          </span>
                        ))}
                        {faq.featured && (
                          <span className="inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-md bg-[var(--color-primary,#0a61af)]/10 text-[var(--color-primary,#0a61af)] border border-[var(--color-primary,#0a61af)]/20">
                            <Sparkles className="w-2.5 h-2.5" />
                            Popular
                          </span>
                        )}
                      </div>

                      <h3 className="text-base sm:text-lg font-semibold text-slate-900 leading-snug group-hover:text-[var(--color-primary,#0a61af)] transition-colors">
                        {faq.question}
                      </h3>

                      {!isOpen && (
                        <p className="text-xs sm:text-sm text-slate-500 line-clamp-1">
                          {faq.summary}
                        </p>
                      )}
                    </div>

                    <div
                      className={`p-2 rounded-xl border transition-all duration-200 shrink-0 mt-0.5 ${
                        isOpen
                          ? "bg-[var(--color-primary,#0a61af)] text-white border-[var(--color-primary,#0a61af)]"
                          : "bg-slate-50 text-slate-500 border-slate-200 group-hover:text-slate-700 group-hover:bg-slate-100"
                      }`}
                    >
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-300 ${
                          isOpen ? "rotate-180" : "rotate-0"
                        }`}
                      />
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-answer-${faq.id}`}
                        role="region"
                        aria-labelledby={`faq-btn-${faq.id}`}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 sm:px-6 pb-6 pt-1 border-t border-slate-100 space-y-4">
                          <div className="text-sm sm:text-base text-slate-600 leading-relaxed whitespace-pre-line pt-2">
                            {faq.answer}
                          </div>

                          {/* Item Footer Micro-interactions */}
                          <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-500">
                            <div className="flex items-center gap-2">
                              <span>Was this answer helpful?</span>
                              <div className="flex items-center gap-1">
                                <button
                                  type="button"
                                  onClick={(e) => handleFeedback(faq.id, true, e)}
                                  className={`p-1.5 rounded-lg border transition ${
                                    isHelpful === "helpful"
                                      ? "bg-[var(--color-primary,#0a61af)] text-white border-[var(--color-primary,#0a61af)]"
                                      : "bg-slate-50 hover:bg-slate-100 text-slate-600 border-slate-200"
                                  }`}
                                  aria-label="Mark answer as helpful"
                                >
                                  <ThumbsUp className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={(e) => handleFeedback(faq.id, false, e)}
                                  className={`p-1.5 rounded-lg border transition ${
                                    isHelpful === "unhelpful"
                                      ? "bg-slate-800 text-white border-slate-800"
                                      : "bg-slate-50 hover:bg-slate-100 text-slate-600 border-slate-200"
                                  }`}
                                  aria-label="Mark answer as unhelpful"
                                >
                                  <ThumbsDown className="w-3.5 h-3.5" />
                                </button>
                              </div>
                              {isHelpful && (
                                <span className="text-[11px] text-[var(--color-primary,#0a61af)] font-medium">
                                  Thank you for your feedback!
                                </span>
                              )}
                            </div>

                            <button
                              type="button"
                              onClick={(e) => handleCopyLink(faq.id, e)}
                              className="inline-flex items-center gap-1.5 text-slate-500 hover:text-[var(--color-primary,#0a61af)] transition cursor-pointer self-start sm:self-auto"
                              aria-label="Copy direct question link"
                            >
                              {copiedId === faq.id ? (
                                <>
                                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                                  <span className="text-emerald-600 font-medium">Link Copied!</span>
                                </>
                              ) : (
                                <>
                                  <Share2 className="w-3.5 h-3.5" />
                                  <span>Share Question</span>
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        ) : (
          /* Empty Search Results State */
          <div className="text-center py-12 px-4 max-w-md mx-auto bg-white rounded-2xl border border-slate-200/80 shadow-xs">
            <div className="w-12 h-12 rounded-full bg-[var(--color-primary,#0a61af)]/10 text-[var(--color-primary,#0a61af)] flex items-center justify-center mx-auto mb-4">
              <Search className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-semibold text-slate-900 mb-1">
              No matching questions found
            </h3>
            <p className="text-sm text-slate-500 mb-5">
              We couldn't find any results for "{searchQuery}". Try searching for another keyword or browse by category.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("all");
              }}
              className="px-4 py-2 text-xs font-semibold rounded-xl bg-[var(--color-primary,#0a61af)] text-white hover:bg-[var(--color-accent,#4381b0)] transition active:scale-95"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Bottom "Still Have Questions?" Support Card */}
        <div className="mt-14 max-w-4xl mx-auto rounded-3xl bg-gradient-to-br from-white via-slate-50/80 to-[var(--color-secondary,#b9d7ea)]/20 border border-slate-200/80 p-6 sm:p-8 shadow-sm">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center md:text-left">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--color-primary,#0a61af)]/10 text-[var(--color-primary,#0a61af)] text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Dedicated Institutional Support</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
                Have a specific question about your school?
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 max-w-lg">
                Our STEM education consultants are ready to share sample syllabi, customized lab layout plans, and live kit demonstrations.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto shrink-0">
              <Link
                to="/contact"
                id="faq-book-demo-btn"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[var(--color-primary,#0a61af)] hover:bg-[var(--color-accent,#4381b0)] text-white text-xs sm:text-sm font-semibold shadow-md shadow-[var(--color-primary,#0a61af)]/20 transition-all active:scale-95"
              >
                <span>Book a School Demo</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                id="faq-whatsapp-btn"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 text-slate-800 text-xs sm:text-sm font-semibold transition active:scale-95"
              >
                <MessageCircle className="w-4 h-4 text-emerald-600" />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default memo(FaqSection);

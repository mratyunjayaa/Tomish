import React, { memo } from "react";
import { Link } from "react-router-dom";
import { MessageCircle, Calendar, ArrowRight } from "lucide-react";

const WHATSAPP_NUMBER = "9478070741";
const WHATSAPP_MESSAGE = encodeURIComponent(
  "Hello! I am interested in partnering with your STEM education programs."
);
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`;

function CtaBanner() {
  return (
    <section className="w-full py-12 px-4 sm:px-6 lg:px-8 bg-slate-50 font-sans">
      <div className="max-w-7xl mx-auto">
        <div className="rounded-xl bg-navy p-6 sm:p-10 text-white flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-secondary">
              School Partnerships
            </p>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white leading-tight">
              Bring Hands-On AI &amp; Robotics to Your Campus
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Speak with our academic team to review curriculum modules, hardware kits, and implementation schedules.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto shrink-0">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-primary hover:bg-primary-hover text-white text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-navy"
            >
              <Calendar className="w-4 h-4" aria-hidden="true" />
              <span>Book a School Demo</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-transparent hover:bg-white/10 border border-white/30 text-white text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-navy"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default memo(CtaBanner);
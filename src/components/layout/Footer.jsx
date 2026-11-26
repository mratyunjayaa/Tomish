import React, { memo } from "react";
import { Link } from "react-router-dom";
import { BotMessageSquare, Mail, Phone, MapPin, Clock, ArrowUp } from "lucide-react";
import { FaInstagram, FaLinkedin, FaFacebookF, FaYoutube } from "react-icons/fa6";

const WHATSAPP_NUMBER = "9478070741";
const CURRENT_YEAR = new Date().getFullYear();

const NAVIGATION_LINKS = [
  { label: "Home", path: "/" },
  { label: "Programs", path: "/services" },
  { label: "Innovation Labs", path: "/features" },
  { label: "About TOMISH", path: "/about" },
  { label: "News & Updates", path: "/news" },
  { label: "Careers", path: "/careers" },
  { label: "Book a School Demo", path: "/contact" },
];

const PROGRAM_LINKS = [
  { label: "Robotics & AI", path: "/services" },
  { label: "Internet of Things (IoT)", path: "/services" },
  { label: "Coding & Web Development", path: "/services" },
  { label: "Teacher Training & Audits", path: "/features" },
  { label: "Institutional FAQs", path: "/#faq" },
];

const SOCIAL_LINKS = [
  { icon: FaInstagram, href: "https://www.instagram.com/tomish.in", label: "TOMISH on Instagram" },
  { icon: FaLinkedin, href: "https://linkedin.com", label: "TOMISH on LinkedIn" },
  { icon: FaFacebookF, href: "https://facebook.com", label: "TOMISH on Facebook" },
  { icon: FaYoutube, href: "https://youtube.com", label: "TOMISH on YouTube" },
];

function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="w-full bg-navy text-slate-300 font-sans border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-10 border-b border-white/10">
          {/* Brand & Mission */}
          <div className="lg:col-span-4 space-y-4">
            <Link
              to="/"
              aria-label="TOMISH Homepage"
              className="inline-flex items-center gap-2.5 rounded-md py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
            >
              <BotMessageSquare className="h-6 w-6 text-secondary shrink-0" aria-hidden="true" />
              <span className="text-lg font-bold tracking-tight text-white">
                TOMISH
              </span>
            </Link>

            <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
              Practical AI, Robotics, IoT, and STEM lab programs built for K–12 schools across India, combining hands-on hardware kits with trained educators.
            </p>

            <div className="flex items-center gap-2.5 pt-1">
              {SOCIAL_LINKS.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="p-2.5 rounded-lg bg-navy-light border border-white/10 text-slate-300 hover:text-white hover:border-secondary/50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Site Navigation */}
          <div className="lg:col-span-2 space-y-3.5">
            <h3 className="text-sm font-semibold text-white">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              {NAVIGATION_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.path}
                    className="text-slate-300 hover:text-white transition-colors focus-visible:outline-none focus-visible:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs & Guides */}
          <div className="lg:col-span-3 space-y-3.5">
            <h3 className="text-sm font-semibold text-white">
              Programs &amp; Support
            </h3>
            <ul className="space-y-2.5 text-sm">
              {PROGRAM_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.path}
                    className="text-slate-300 hover:text-white transition-colors focus-visible:outline-none focus-visible:underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3 space-y-3.5">
            <h3 className="text-sm font-semibold text-white">
              Contact Information
            </h3>
            <div className="space-y-3 text-sm text-slate-300">
              <a
                href="mailto:info@tomish.in"
                className="flex items-center gap-2.5 hover:text-white transition-colors focus-visible:outline-none focus-visible:underline"
              >
                <Mail className="w-4 h-4 text-secondary shrink-0" aria-hidden="true" />
                <span className="break-all">info@tomish.in</span>
              </a>

              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:text-white transition-colors focus-visible:outline-none focus-visible:underline"
              >
                <Phone className="w-4 h-4 text-secondary shrink-0" aria-hidden="true" />
                <span>+91 {WHATSAPP_NUMBER}</span>
              </a>

              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-secondary shrink-0 mt-0.5" aria-hidden="true" />
                <span>Lucknow - 226010, Uttar Pradesh, India</span>
              </div>

              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-secondary shrink-0 mt-0.5" aria-hidden="true" />
                <span>Mon–Sat, 09:00 AM – 05:00 PM IST</span>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-2">
            <p>© {CURRENT_YEAR} TOMISH Solutions. All rights reserved.</p>
            <div className="flex items-center gap-3">
              <Link to="/news" className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <span aria-hidden="true">·</span>
              <Link to="/news" className="hover:text-white transition-colors">
                Terms of Service
              </Link>
              <span aria-hidden="true">·</span>
              <Link to="/news" className="hover:text-white transition-colors">
                Refund Policy
              </Link>
            </div>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll to top of page"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-navy-light border border-white/15 text-slate-200 hover:text-white hover:border-secondary/50 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}

export default memo(Footer);
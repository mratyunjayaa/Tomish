import React from "react";
import { Link } from "react-router-dom";
import { 
  BotMessageSquare, 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  ArrowUp,
  Sparkles,
  ChevronRight,
  BookOpen,
  ShieldCheck,
  Headphones
} from "lucide-react";
import { FaInstagram, FaLinkedin, FaFacebookF, FaYoutube } from "react-icons/fa6";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const whatsappNumber = "9478070741";
  const currentYear = new Date().getFullYear();

  const navigationLinks = [
    { label: "Home", path: "/" },
    { label: "STEM Programs", path: "/services" },
    { label: "About TOMISH", path: "/about" },
    { label: "Innovation Labs", path: "/features" },
    { label: "Latest Updates", path: "/news" },
    { label: "Book a Demo", path: "/contact" },
  ];

  const resourceLinks = [
    { label: "Robotics & AI Curriculum", path: "/services" },
    { label: "IoT & Embedded Tracks", path: "/services" },
    { label: "Teacher Training & Audits", path: "/services" },
    { label: "School Lab Setup Guidelines", path: "/features" },
    { label: "Student Project Showcase", path: "/features" },
    { label: "Institutional FAQs", path: "/about" },
  ];

  const socialLinks = [
    { icon: FaInstagram, href: "https://www.instagram.com/tomish.in", label: "Instagram" },
    { icon: FaLinkedin, href: "https://linkedin.com", label: "LinkedIn" },
    { icon: FaFacebookF, href: "https://facebook.com", label: "Facebook" },
    { icon: FaYoutube, href: "https://youtube.com", label: "YouTube" },
  ];

  return (
    <footer className="relative w-full bg-slate-100/80 text-slate-600 font-sans border-t border-slate-200/80 overflow-hidden">
      
      {/* Subtle Background Glow Spheres using Theme Tokens */}
      <div className="pointer-events-none absolute -top-40 -left-40 h-[450px] w-[450px] rounded-full bg-[var(--color-primary,#0a61af)]/5 blur-[140px]" />
      <div 
        className="pointer-events-none absolute -bottom-40 -right-40 h-[450px] w-[450px] rounded-full bg-[var(--color-accent,#4381b0)]/5 blur-[140px]" 
      />
      
      {/* Grid Pattern Overlay */}
      <div 
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `radial-gradient(rgba(10, 97, 175, 0.4) 1px, transparent 1px)`,
          backgroundSize: "28px 28px",
        }}
      />

      {/* Main Footer Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        
        {/* Top Feature Highlight Pill */}
        <div className="mb-12 pb-8 border-b border-slate-200/80 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3.5 text-left">
            <div className="p-2.5 rounded-xl bg-white border border-slate-200 text-[var(--color-primary,#0a61af)] shadow-xs">
              <Sparkles className="w-5 h-5 text-[var(--color-primary,#0a61af)]" />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-900">
                Empowering Over 50+ Partner Schools &amp; 1,000+ Students
              </p>
              <p className="text-xs text-slate-600">
                End-to-end curriculum design, certified teacher training, and hardware lab implementations across India.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/contact"
              className="px-5 py-2.5 rounded-xl bg-[var(--color-primary,#0a61af)] hover:bg-[var(--color-accent,#4381b0)] text-white text-xs sm:text-sm font-semibold shadow-md shadow-[var(--color-primary,#0a61af)]/20 transition-all active:scale-95 flex items-center gap-2"
            >
              <Headphones className="w-4 h-4" />
              <span>Request School Demo</span>
            </Link>
          </div>
        </div>

        {/* 4-Column Professional Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-slate-200/80">
          
          {/* Column 1: Brand & Mission (4 cols on lg) */}
          <div className="lg:col-span-4 space-y-4 sm:pr-4">
            <Link
              to="/"
              aria-label="TOMISH Solutions Homepage"
              className="flex items-center gap-2.5 font-sans group inline-flex"
            >
              <BotMessageSquare className="h-7 w-7 text-accent shrink-0 sm:h-8 sm:w-8 transition-transform group-hover:scale-105" />
              <div className="flex flex-col leading-tight">
                <span className="text-lg font-extrabold tracking-tight text-[var(--color-primary,#0a61af)] sm:text-xl">
                  TOMISH
                </span>
                <span className="-mt-1 ml-1 text-[9px] font-medium tracking-widest text-slate-500 uppercase">
                  Solutions
                </span>
              </div>
            </Link>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-sm font-sans">
              Pioneering practical STEM, AI, Robotics, and IoT education for schools. Delivering experiential learning frameworks that inspire the next generation of engineers and creators.
            </p>

            <div className="pt-2">
              <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-slate-500 block mb-2.5">
                Connect With Us
              </span>
              <div className="flex items-center gap-2.5">
                {socialLinks.map((social, idx) => (
                  <a
                    key={idx}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="p-2.5 rounded-xl bg-white border border-slate-200 text-slate-600 hover:text-white hover:bg-[var(--color-primary,#0a61af)] hover:border-[var(--color-primary,#0a61af)] transition-all duration-200 active:scale-95 shadow-xs flex items-center justify-center"
                  >
                    <social.icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Column 2: Navigation Section (2 cols on lg) */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <h3 className="text-xs sm:text-sm font-bold tracking-wider text-slate-900 font-mono uppercase">
                Navigation
              </h3>
            </div>
            <div className="w-8 h-0.5 bg-[var(--color-primary,#0a61af)] rounded-full -mt-2" />
            
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-600 font-sans">
              {navigationLinks.map((link, index) => (
                <li key={index}>
                  <Link 
                    to={link.path} 
                    className="hover:text-[var(--color-primary,#0a61af)] transition-colors flex items-center gap-1.5 py-0.5 group"
                  >
                    <ChevronRight className="w-3 h-3 text-slate-400 group-hover:text-[var(--color-primary,#0a61af)] group-hover:translate-x-0.5 transition-all" />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Resources Section (3 cols on lg) */}
          <div className="lg:col-span-3 space-y-4">
            <div className="flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-[var(--color-primary,#0a61af)]" />
              <h3 className="text-xs sm:text-sm font-bold tracking-wider text-slate-900 font-mono uppercase">
                Resources
              </h3>
            </div>
            <div className="w-8 h-0.5 bg-[var(--color-primary,#0a61af)] rounded-full -mt-2" />

            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-600 font-sans">
              {resourceLinks.map((item, index) => (
                <li key={index}>
                  <Link 
                    to={item.path} 
                    className="hover:text-[var(--color-primary,#0a61af)] transition-colors flex items-center gap-1.5 py-0.5 group"
                  >
                    <ChevronRight className="w-3 h-3 text-slate-400 group-hover:text-[var(--color-primary,#0a61af)] group-hover:translate-x-0.5 transition-all" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Information Section (3 cols on lg) */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs sm:text-sm font-bold tracking-wider text-slate-900 font-mono uppercase">
              Contact Us
            </h3>
            <div className="w-8 h-0.5 bg-[var(--color-primary,#0a61af)] rounded-full -mt-2" />
            
            <div className="space-y-3 text-xs sm:text-sm text-slate-600 font-sans">
              <a 
                href="mailto:info@tomish.in" 
                className="flex items-center gap-3 hover:text-[var(--color-primary,#0a61af)] transition-colors group"
              >
                <div className="p-2 rounded-lg bg-white border border-slate-200 text-slate-500 group-hover:text-[var(--color-primary,#0a61af)] group-hover:border-[var(--color-primary,#0a61af)]/40 shadow-xs shrink-0 transition-colors">
                  <Mail className="w-4 h-4" />
                </div>
                <span className="break-all">info@tomish.in</span>
              </a>

              <a 
                href={`https://wa.me/${whatsappNumber}`} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="flex items-center gap-3 hover:text-[var(--color-primary,#0a61af)] transition-colors group"
              >
                <div className="p-2 rounded-lg bg-white border border-slate-200 text-slate-500 group-hover:text-[var(--color-primary,#0a61af)] group-hover:border-[var(--color-primary,#0a61af)]/40 shadow-xs shrink-0 transition-colors">
                  <Phone className="w-4 h-4" />
                </div>
                <span>+91 - {whatsappNumber}</span>
              </a>

              <div className="flex items-start gap-3 text-slate-600">
                <div className="p-2 rounded-lg bg-white border border-slate-200 text-slate-500 shadow-xs shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4" />
                </div>
                <span className="text-xs leading-relaxed">
                  Lucknow - 226010, Uttar Pradesh, India
                </span>
              </div>
            </div>

            {/* Operating Hours Card */}
            <div className="mt-4 p-3.5 rounded-xl bg-white border border-slate-200/80 shadow-xs space-y-1.5 font-sans">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-900">
                  <Clock className="w-3.5 h-3.5 text-[var(--color-primary,#0a61af)]" />
                  <span>Lab Hours</span>
                </div>
                <span className="inline-flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 border border-emerald-500/20 font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Mon-Sat
                </span>
              </div>
              <p className="text-xs text-slate-600">
                09:00 AM – 05:00 PM IST
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Sub-Footer Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 font-sans">
          
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left">
            <p>
              © {currentYear} <span className="text-slate-900 font-semibold">TOMISH Solutions</span>. All rights reserved.
            </p>
            <div className="hidden sm:block text-slate-300">•</div>
            <div className="flex items-center gap-3 text-[11px] text-slate-500">
              <Link to="/news" className="hover:text-slate-800 transition-colors">Privacy Policy</Link>
              <span>•</span>
              <Link to="/news" className="hover:text-slate-800 transition-colors">Terms of Service</Link>
              <span>•</span>
              <Link to="/news" className="hover:text-slate-800 transition-colors">Refund Policy</Link>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden md:flex items-center gap-1 text-[11px] text-slate-500">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
              <span>Certified STEM Partner</span>
            </div>
            
            <button
              onClick={scrollToTop}
              aria-label="Scroll to top of page"
              className="p-3 rounded-xl bg-white hover:bg-[var(--color-primary,#0a61af)] border border-slate-200 text-slate-700 hover:text-white shadow-xs transition-all duration-200 active:scale-90 cursor-pointer flex items-center justify-center"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>
    </footer>
  );
}
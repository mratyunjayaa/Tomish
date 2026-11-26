import React, { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import WhatsAppFloatingButton from "../components/common/WhatsAppFloatingButton";

const PAGE_TITLES = {
  "/": "TOMISH | AI, Robotics & Technology Solutions",
  "/services": "Programs & Curriculum | TOMISH",
  "/about": "About TOMISH | Founder Vision & STEM Mission",
  "/contact": "Book a School Demo | TOMISH",
  "/features": "Innovation Labs & Setup | TOMISH",
  "/news": "News & Updates | TOMISH",
  "/careers": "Careers at TOMISH | Join Our STEM, Robotics & AI Education Team",
};

export default function MainLayout() {
  const location = useLocation();

  useEffect(() => {
    const currentTitle =
      PAGE_TITLES[location.pathname] ||
      "TOMISH | AI, Robotics & Technology Solutions";
    document.title = currentTitle;

    if (location.hash) {
      const elementId = location.hash.replace("#", "");
      const element = document.getElementById(elementId);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: "smooth" });
        }, 100);
      }
    } else {
      window.scrollTo({ top: 0 });
    }
  }, [location.pathname, location.hash]);

  return (
    <div className="min-h-screen flex flex-col justify-between bg-slate-50 text-slate-800 font-sans">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-primary focus:text-white focus:text-sm focus:font-semibold"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" className="flex-1">
        <Outlet />
      </main>

      <Footer />
      <WhatsAppFloatingButton />
    </div>
  );
}
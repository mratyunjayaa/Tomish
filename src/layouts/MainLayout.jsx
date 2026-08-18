import React, { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

const PAGE_TITLES = {
  "/": "TOMISH | AI, Robotics & Technology Solutions",
  "/services": "TOMISH | AI, Robotics & Automation Services",
  "/about": "About TOMISH | AI & Technology Solutions",
  "/contact": "Contact TOMISH | Technology Solutions",
  "/features": "Innovation Labs & Products | TOMISH",
  "/news": "Press & Media Desk | TOMISH",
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
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [location.pathname, location.hash]);

  return (
    <div className="min-h-screen flex flex-col justify-between bg-slate-50 font-sans">
      <Navbar />

      <main className="flex-1">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}
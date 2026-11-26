import React from "react";
import { Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import HomePage from "./pages/HomePage";
import NewsPage from "./pages/NewsPage";
import CareersPage from "./pages/CareersPage";
import FounderSection from "./pages/FounderSection";
import FeatureSection from "./pages/FeatureSection";
import ServicesSection from "./components/ServicesSection";
import ContactForm from "./components/ContactForm";

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/services" element={<ServicesSection />} />
        <Route path="/about" element={<FounderSection />} />
        <Route path="/features" element={<FeatureSection />} />
        <Route path="/news" element={<NewsPage />} />
        <Route path="/careers" element={<CareersPage />} />
        <Route path="/contact" element={<ContactForm />} />
      </Route>
    </Routes>
  );
}
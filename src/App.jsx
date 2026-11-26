import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import HomePage from "./pages/HomePage";
import NewsPage from "./pages/NewsPage";
import CareersPage from "./pages/CareersPage";
import FounderSection from "./pages/FounderSection";
import FeatureSection from "./pages/FeatureSection";
import ServiceDetailPage from "./pages/ServiceDetailPage";
import ServicesSection from "./components/ServicesSection";
import ContactForm from "./components/ContactForm";

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route
          path="/stem-education"
          element={<ServiceDetailPage pageKey="stem-education" />}
        />
        <Route
          path="/coding-education"
          element={<ServiceDetailPage pageKey="coding-education" />}
        />
        <Route
          path="/ai-in-schools"
          element={<ServiceDetailPage pageKey="ai-in-schools" />}
        />
        <Route
          path="/robotics-automation"
          element={<ServiceDetailPage pageKey="robotics-automation" />}
        />
        <Route
          path="/cyber-security-bootcamp"
          element={<ServiceDetailPage pageKey="cyber-security-bootcamp" />}
        />
        <Route
          path="/teacher-training"
          element={<ServiceDetailPage pageKey="teacher-training" />}
        />
        <Route path="/school-lab-setup" element={<FeatureSection />} />
        <Route path="/features" element={<Navigate to="/school-lab-setup" replace />} />
        <Route path="/services" element={<ServicesSection />} />
        <Route path="/about" element={<FounderSection />} />
        <Route path="/news" element={<NewsPage />} />
        <Route path="/careers" element={<CareersPage />} />
        <Route path="/contact" element={<ContactForm />} />
      </Route>
    </Routes>
  );
}
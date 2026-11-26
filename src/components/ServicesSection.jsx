import React, { useState, useEffect, useCallback, memo } from "react";
import { useLocation, Link } from "react-router-dom";
import { X, CheckCircle2, ArrowRight } from "lucide-react";
import { SERVICES_DATA } from "../constants/services";
import CtaBanner from "./common/CtaBanner";
import SEO from "./common/SEO";

const servicesSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://tomish.in/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Programs & Services",
          "item": "https://tomish.in/services"
        }
      ]
    },
    {
      "@type": "Service",
      "name": "STEM & Robotics Learning Programs",
      "provider": {
        "@type": "EducationalOrganization",
        "name": "TOMISH",
        "url": "https://tomish.in"
      },
      "serviceType": "STEM Education, Robotics Labs, AI Training",
      "areaServed": "IN",
      "description": "Comprehensive school and student learning tracks covering AI, Robotics, IoT, Microcontrollers, and Cybersecurity."
    }
  ]
};

function ServicesSection() {
  const [selectedService, setSelectedService] = useState(null);
  const location = useLocation();
  const isServicesPage = location.pathname === "/services";
  const services = SERVICES_DATA || [];

  const handleCloseModal = useCallback(() => {
    setSelectedService(null);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setSelectedService(null);
      }
    };
    if (selectedService) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedService]);

  return (
    <>
      {isServicesPage && (
        <SEO
          title="Programs & Curriculum | TOMISH"
          description="Explore TOMISH's comprehensive STEM tracks including AI & Machine Learning, Robotics & Automation, IoT Microcontrollers, and Cybersecurity Labs."
          canonicalPath="/services"
          schema={servicesSchema}
        />
      )}

      <section
        id="services"
        aria-labelledby="services-heading"
        className="w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-slate-50 font-sans border-b border-slate-200"
      >
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="max-w-2xl mb-10 sm:mb-12 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">
              Curriculum &amp; Programs
            </p>
            {isServicesPage ? (
              <h1
                id="services-heading"
                className="text-3xl sm:text-4xl font-serif font-bold tracking-tight text-navy [text-wrap:balance]"
              >
                Programs &amp; Skill Tracks for K–12 Schools
              </h1>
            ) : (
              <h2
                id="services-heading"
                className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold tracking-tight text-navy [text-wrap:balance]"
              >
                Programs &amp; Skill Tracks for K–12 Schools
              </h2>
            )}
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Structured, hands-on tracks tailored for Primary, Middle, and Senior school students. Select any program to view classroom details.
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <button
                  key={service.id || service.title}
                  type="button"
                  onClick={() => setSelectedService(service)}
                  className="group text-left h-full flex flex-col justify-between rounded-xl bg-white p-6 border border-slate-200 shadow-xs hover:border-primary/60 hover:shadow-md transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <div className="w-10 h-10 rounded-lg bg-surface-tint border border-secondary/60 flex items-center justify-center text-primary shrink-0">
                        {Icon && <Icon className="w-5 h-5" aria-hidden="true" />}
                      </div>
                      <span className="text-xs font-sans font-semibold text-slate-400 tabular-nums">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <h3 className="font-serif text-base sm:text-lg font-bold tracking-tight text-navy group-hover:text-primary transition-colors mb-2">
                      {service.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-3.5 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-primary">
                    <span>View curriculum details</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Program Details Modal */}
        {selectedService && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div
              onClick={handleCloseModal}
              className="fixed inset-0 bg-navy/60 backdrop-blur-xs"
              aria-hidden="true"
            />

            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="service-modal-title"
              className="relative z-10 w-full max-w-lg bg-white rounded-xl p-6 sm:p-8 shadow-xl border border-slate-200"
            >
              <button
                type="button"
                onClick={handleCloseModal}
                aria-label="Close program details"
                className="absolute top-4 right-4 p-2 rounded-lg text-slate-500 hover:text-navy hover:bg-slate-100 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-3.5 mb-5 pr-8">
                <div className="w-11 h-11 rounded-lg bg-surface-tint border border-secondary/70 flex items-center justify-center text-primary shrink-0">
                  {selectedService.icon && (
                    <selectedService.icon className="w-6 h-6" aria-hidden="true" />
                  )}
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                    Program Overview
                  </p>
                  <h3
                    id="service-modal-title"
                    className="text-xl sm:text-2xl font-serif font-bold text-navy tracking-tight"
                  >
                    {selectedService.title}
                  </h3>
                </div>
              </div>

              <div className="space-y-4">
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  {selectedService.detailedInfo || selectedService.description}
                </p>

                <div className="p-3.5 rounded-lg bg-surface-tint border border-secondary/70 flex items-center gap-3 text-xs sm:text-sm font-medium text-navy">
                  <CheckCircle2 className="w-5 h-5 shrink-0 text-primary" aria-hidden="true" />
                  <span>Hands-on hardware kits, lesson plans, and mentor support included.</span>
                </div>
              </div>

              <div className="mt-7 flex flex-col-reverse sm:flex-row justify-end gap-3">
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="px-5 py-2.5 rounded-lg text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  Close
                </button>
                <Link
                  to="/contact"
                  onClick={handleCloseModal}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold text-white bg-primary hover:bg-primary-hover transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                >
                  <span>Book a School Demo</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        )}
      </section>

      {isServicesPage && <CtaBanner />}
    </>
  );
}

export default memo(ServicesSection);
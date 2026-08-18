import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import { Send, CheckCircle2, AlertCircle, ChevronDown } from "lucide-react";
import SEO from "./common/SEO";

const contactSchema = {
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
          "name": "Book Free Demo",
          "item": "https://tomish.in/contact"
        }
      ]
    },
    {
      "@type": "ContactPage",
      "name": "Book a Free Demo | Partner with TOMISH STEM Labs",
      "url": "https://tomish.in/contact",
      "description": "Schedule a personalized STEM, AI, and Robotics lab demo for your school or institution. Connect with our education experts today."
    }
  ]
};

// Webhook endpoint configuration for easy backend migration
const SCRIPT_WEBHOOK_URL = import.meta.env.VITE_SCRIPT_WEBHOOK || "";

// Static Services List
const SERVICES_LIST = [
  "AI & Machine Learning",
  "Robotics & Automation",
  "IoT & Embedded Systems",
  "Cybersecurity Lab Tracks",
  "STEM Innovation Lab",
];

// Initial Form State Definition
const INITIAL_FORM_STATE = {
  fullName: "",
  email: "",
  phone: "",
  schoolName: "",
  city: "",
  schoolAddress: "",
  selectedService: "",
  message: "",
};

// Initial Status State Definition
const INITIAL_STATUS_STATE = {
  loading: false,
  success: false,
  error: "",
};

/**
 * Sanitizes input string to prevent CSV/Excel Injection and basic XSS attacks.
 */
const sanitizeInput = (input) => {
  if (typeof input !== "string") return "";

  let sanitized = input.trim();

  // Prevent Excel / CSV Formula Injection
  if (/^[=+\-@\t\r]/.test(sanitized)) {
    sanitized = `'${sanitized}`;
  }

  // Strip potential HTML script tags for basic XSS prevention
  sanitized = sanitized.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "");

  return sanitized;
};

/**
 * Validates form input fields including email format and Indian phone numbers.
 */
const validateForm = (data) => {
  const { fullName, email, phone, schoolName, city, schoolAddress, selectedService } = data;

  if (!fullName.trim()) return "Full Name is required.";
  
  // Email Validation Regular Expression
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email.trim() || !emailRegex.test(email.trim())) {
    return "Please enter a valid email address.";
  }

  // Indian Phone Number Validation
  const phoneClean = phone.replace(/[\s\-()]/g, "");
  const indianPhoneRegex = /^(?:\+91|0)?[6-9]\d{9}$/;
  if (!phoneClean || !indianPhoneRegex.test(phoneClean)) {
    return "Please enter a valid 10-digit Indian phone number.";
  }

  if (!schoolName.trim()) return "School Name is required.";
  if (!city.trim()) return "City is required.";
  if (!schoolAddress.trim()) return "School Address is required.";
  if (!selectedService.trim()) return "Please select a service for the call.";

  return null;
};

export default function ContactForm() {
  const [formData, setFormData] = useState(INITIAL_FORM_STATE);
  const [status, setStatus] = useState(INITIAL_STATUS_STATE);
  const location = useLocation();
  const isContactPage = location.pathname === "/contact";

  /**
   * Reusable form reset function
   */
  const resetForm = () => {
    setFormData(INITIAL_FORM_STATE);
    setStatus(INITIAL_STATUS_STATE);
  };

  /**
   * Optimized input change handler
   */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    
    // Clear existing error state on typing
    if (status.error) {
      setStatus((prev) => ({ ...prev, error: "" }));
    }
  };

  /**
   * Form submission handler
   */
  const handleSubmit = async (e) => {
    e.preventDefault();

    // 1. Validate Form Fields
    const validationError = validateForm(formData);
    if (validationError) {
      setStatus({ loading: false, success: false, error: validationError });
      return;
    }

    if (!SCRIPT_WEBHOOK_URL) {
      setStatus({
        loading: false,
        success: false,
        error: "Webhook endpoint not configured. Please set VITE_SCRIPT_WEBHOOK environment variable.",
      });
      return;
    }

    setStatus({ loading: true, success: false, error: "" });

    // 2. Sanitize Data Payload
    const sanitizedPayload = {
      fullName: sanitizeInput(formData.fullName),
      email: sanitizeInput(formData.email),
      phone: sanitizeInput(formData.phone),
      schoolName: sanitizeInput(formData.schoolName),
      city: sanitizeInput(formData.city),
      schoolAddress: sanitizeInput(formData.schoolAddress),
      selectedService: sanitizeInput(formData.selectedService),
      message: sanitizeInput(formData.message),
      submittedAt: new Date().toISOString(),
    };

    // 3. Submit Data to Endpoint
    try {
      const response = await fetch(SCRIPT_WEBHOOK_URL, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain;charset=utf-8",
        },
        body: JSON.stringify(sanitizedPayload),
      });

      if (!response.ok) {
        throw new Error(`Server responded with status ${response.status}`);
      }

      // Show success state and reset input fields
      setStatus({ loading: false, success: true, error: "" });
      setFormData(INITIAL_FORM_STATE);

    } catch (err) {
      if (import.meta.env.DEV) {
        console.error("Submission Error:", err);
      }

      setStatus({
        loading: false,
        success: false,
        error: "Failed to submit demo request. Please try again later.",
      });
    }
  };

  return (
    <>
      {isContactPage && (
        <SEO
          title="Book a Free Demo | Partner with TOMISH STEM Labs"
          description="Schedule a personalized STEM, AI, and Robotics lab demo for your school or institution. Connect with our education experts today."
          canonicalPath="/contact"
          schema={contactSchema}
        />
      )}
      <section id="contact" className="relative w-full py-16 px-4 sm:px-6 lg:px-8 bg-slate-50 font-sans text-slate-800 overflow-hidden border-t border-slate-200/60">
        
        {/* Background Animated Glow Blobs */}
        <div className="pointer-events-none absolute -top-32 -left-32 h-96 w-96 rounded-full bg-[var(--color-primary,#0a61af)]/10 blur-[130px]" />
        <div 
          className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-[var(--color-accent,#4381b0)]/10 blur-[130px]" 
        />

        {/* Grid Overlay Texture */}
        <div 
          className="pointer-events-none absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `radial-gradient(rgba(10, 97, 175, 0.5) 1px, transparent 1px)`,
            backgroundSize: "24px 24px",
          }}
        />

        <div className="relative z-10 max-w-4xl mx-auto">
          
          {/* Header */}
          <div className="text-center mb-10 space-y-3">
            {isContactPage ? (
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold tracking-tight text-[var(--color-primary,#0a61af)]">
                Book Your Free Demo
              </h1>
            ) : (
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold tracking-tight text-[var(--color-primary,#0a61af)]">
                Book Your Free Demo
              </h2>
            )}
            <p className="text-sm sm:text-base text-slate-600 max-w-xl mx-auto leading-relaxed font-sans">
              Experience the future of education. Schedule a personalized demo tailored to your school's needs.
            </p>
          </div>

        {/* Form Container */}
        <div className="relative rounded-3xl bg-white p-6 sm:p-10 border border-slate-200/80 shadow-xl">
          
          {status.success ? (
            <div className="py-12 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-[var(--color-primary,#0a61af)]/10 text-[var(--color-primary,#0a61af)] border border-[var(--color-primary,#0a61af)]/25 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 font-serif">
                Demo Request Submitted!
              </h3>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                Thank you for reaching out. Our team at Tomish Solution will contact you shortly to confirm your scheduled slot.
              </p>
              <button
                onClick={resetForm}
                className="mt-4 px-6 py-2.5 rounded-xl bg-[var(--color-primary,#0a61af)] hover:bg-[var(--color-accent,#4381b0)] text-white text-sm font-semibold transition-all shadow-md active:scale-95"
              >
                Book Another Demo
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6" noValidate>
              
              {status.error && (
                <div className="p-4 rounded-xl bg-slate-100 border border-slate-300 text-slate-800 flex items-center gap-3 text-sm">
                  <AlertCircle className="w-5 h-5 shrink-0 text-[var(--color-primary,#0a61af)]" />
                  <span>{status.error}</span>
                </div>
              )}

              {/* Row 1: Full Name & Email */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-mono font-medium text-slate-700 mb-2">
                    <span className="text-[var(--color-primary,#0a61af)]">•</span> Full Name *
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    required
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Enter full name"
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-[var(--color-primary,#0a61af)] focus:ring-1 focus:ring-[var(--color-primary,#0a61af)] transition-all text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono font-medium text-slate-700 mb-2">
                    <span className="text-[var(--color-primary,#0a61af)]">•</span> Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="name@school.com"
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-[var(--color-primary,#0a61af)] focus:ring-1 focus:ring-[var(--color-primary,#0a61af)] transition-all text-sm"
                  />
                </div>
              </div>

              {/* Row 2: Phone Number */}
              <div>
                <label className="block text-xs font-mono font-medium text-slate-700 mb-2">
                  <span className="text-[var(--color-primary,#0a61af)]">•</span> Phone Number *
                </label>
                <input
                  type="tel"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+91 9876543210"
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-[var(--color-primary,#0a61af)] focus:ring-1 focus:ring-[var(--color-primary,#0a61af)] transition-all text-sm"
                />
              </div>

              {/* Row 3: School Name & City */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-mono font-medium text-slate-700 mb-2">
                    School Name *
                  </label>
                  <input
                    type="text"
                    name="schoolName"
                    required
                    value={formData.schoolName}
                    onChange={handleChange}
                    placeholder="Springfield High School"
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-[var(--color-primary,#0a61af)] focus:ring-1 focus:ring-[var(--color-primary,#0a61af)] transition-all text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono font-medium text-slate-700 mb-2">
                    City *
                  </label>
                  <input
                    type="text"
                    name="city"
                    required
                    value={formData.city}
                    onChange={handleChange}
                    placeholder="e.g. Nawanshahr"
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-[var(--color-primary,#0a61af)] focus:ring-1 focus:ring-[var(--color-primary,#0a61af)] transition-all text-sm"
                  />
                </div>
              </div>

              {/* Row 4: School Address & Schedule Call For Dropdown */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-mono font-medium text-slate-700 mb-2">
                    School Address *
                  </label>
                  <input
                    type="text"
                    name="schoolAddress"
                    required
                    value={formData.schoolAddress}
                    onChange={handleChange}
                    placeholder="123 Education Street, Suite 100"
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-[var(--color-primary,#0a61af)] focus:ring-1 focus:ring-[var(--color-primary,#0a61af)] transition-all text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono font-medium text-slate-700 mb-2">
                    Schedule Call For *
                  </label>
                  <div className="relative">
                    <select
                      name="selectedService"
                      required
                      value={formData.selectedService}
                      onChange={handleChange}
                      className="w-full px-4 py-3 pr-10 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:bg-white focus:border-[var(--color-primary,#0a61af)] focus:ring-1 focus:ring-[var(--color-primary,#0a61af)] transition-all text-sm appearance-none cursor-pointer"
                    >
                      <option value="" disabled>Select Option</option>
                      {SERVICES_LIST.map((service, idx) => (
                        <option key={idx} value={service} className="bg-white text-slate-900">
                          {service}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
                  </div>
                </div>
              </div>

              {/* Additional Message */}
              <div>
                <label className="block text-xs font-mono font-medium text-slate-700 mb-2">
                  Additional Message (Optional)
                </label>
                <textarea
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your specific requirements, preferred demo time, or any questions you have..."
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-[var(--color-primary,#0a61af)] focus:ring-1 focus:ring-[var(--color-primary,#0a61af)] transition-all text-sm resize-none"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={status.loading}
                className="w-full py-3.5 px-6 rounded-xl bg-[var(--color-primary,#0a61af)] hover:bg-[var(--color-accent,#4381b0)] text-white font-semibold shadow-lg shadow-[var(--color-primary,#0a61af)]/25 transition-all duration-300 flex items-center justify-center gap-2 active:scale-98 disabled:opacity-50"
              >
                <span>{status.loading ? "Submitting..." : "Submit Demo Request"}</span>
                <Send className="w-4 h-4" />
              </button>

            </form>
          )}

        </div>
      </div>
    </section>
  </>
  );
}
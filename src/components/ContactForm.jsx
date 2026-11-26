import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import {
  Send,
  CheckCircle2,
  AlertCircle,
  ChevronDown,
  Mail,
  Phone,
  MapPin,
  Clock,
} from "lucide-react";
import SEO from "./common/SEO";
import Breadcrumbs from "./common/Breadcrumbs";
import { sanitizeInput, validateForm } from "../utils/contactValidation";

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
          "name": "Contact",
          "item": "https://tomish.in/contact"
        }
      ]
    },
    {
      "@type": "EducationalOrganization",
      "@id": "https://tomish.in/#organization",
      "name": "TOMISH",
      "url": "https://tomish.in",
      "logo": "https://tomish.in/favicon.svg",
      "email": "info@tomish.in",
      "telephone": "+91-9478070741",
      "sameAs": ["https://www.instagram.com/tomish.in"]
    },
    {
      "@type": "ContactPage",
      "@id": "https://tomish.in/contact#webpage",
      "name": "Contact TOMISH | Book a School Demo",
      "url": "https://tomish.in/contact",
      "description": "Contact TOMISH about STEM, coding, AI, robotics, teacher training or school lab programs. Request a demo for your school.",
      "isPartOf": {
        "@id": "https://tomish.in/#website"
      },
      "about": {
        "@id": "https://tomish.in/#organization"
      }
    }
  ]
};

const SCRIPT_WEBHOOK_URL = import.meta.env.VITE_SCRIPT_WEBHOOK || "";

const SERVICES_LIST = [
  "STEM Education for Schools",
  "Coding Education",
  "AI in Schools",
  "Robotics & Automation",
  "IoT & Embedded Systems",
  "Cybersecurity Bootcamp",
  "Teacher Training",
  "School STEM & Robotics Lab Setup",
];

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

const INITIAL_STATUS_STATE = {
  loading: false,
  success: false,
  error: "",
};

export default function ContactForm() {
  const [formData, setFormData] = useState(INITIAL_FORM_STATE);
  const [status, setStatus] = useState(INITIAL_STATUS_STATE);
  const location = useLocation();
  const isContactPage = location.pathname === "/contact";

  const resetForm = () => {
    setFormData(INITIAL_FORM_STATE);
    setStatus(INITIAL_STATUS_STATE);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (status.error) {
      setStatus((prev) => ({ ...prev, error: "" }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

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

  const inputClasses =
    "w-full px-3.5 py-2.5 rounded-lg bg-white border border-slate-300 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-colors text-sm";

  return (
    <>
      {isContactPage && (
        <SEO
          title="Contact TOMISH | Book a School Demo"
          description="Contact TOMISH about STEM, coding, AI, robotics, teacher training or school lab programs. Request a demo for your school."
          canonicalPath="/contact"
          schema={contactSchema}
        />
      )}

      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-white font-sans text-slate-800"
      >
        <div className="max-w-4xl mx-auto">
          {isContactPage && (
            <Breadcrumbs
              items={[
                { label: "Home", path: "/" },
                { label: "Contact" },
              ]}
              className="mb-6"
            />
          )}

          <div className="text-center mb-10 space-y-2.5">
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">
              School Consultation
            </p>
            {isContactPage ? (
              <h1
                id="contact-heading"
                className="text-3xl sm:text-4xl font-serif font-bold tracking-tight text-navy"
              >
                Book a School Demo
              </h1>
            ) : (
              <h2
                id="contact-heading"
                className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold tracking-tight text-navy"
              >
                Book a School Demo
              </h2>
            )}
            <p className="text-sm sm:text-base text-slate-600 max-w-xl mx-auto leading-relaxed">
              Schedule an on-campus or virtual demonstration tailored to your school&apos;s grade levels and lab goals.
            </p>
          </div>

          <div className="rounded-xl bg-slate-50 p-6 sm:p-10 border border-slate-200 shadow-xs">
            {status.success ? (
              <div className="py-10 text-center space-y-4">
                <div className="w-14 h-14 rounded-xl bg-surface-tint text-primary border border-secondary flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
                </div>
                <h3 className="text-2xl font-bold text-navy font-serif">
                  Demo Request Submitted
                </h3>
                <p className="text-sm text-slate-600 max-w-md mx-auto">
                  Thank you for reaching out. Our academic implementation team at TOMISH will contact you shortly to confirm your slot.
                </p>
                <button
                  type="button"
                  onClick={resetForm}
                  className="mt-2 px-5 py-2.5 rounded-lg bg-primary hover:bg-primary-hover text-white text-sm font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                >
                  Book Another Demo
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                {status.error && (
                  <div
                    role="alert"
                    className="p-3.5 rounded-lg bg-red-50 border border-red-200 text-red-900 flex items-center gap-3 text-sm"
                  >
                    <AlertCircle className="w-5 h-5 shrink-0 text-red-700" aria-hidden="true" />
                    <span>{status.error}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-fullName"
                      className="block text-xs font-semibold text-navy mb-1.5"
                    >
                      Full Name *
                    </label>
                    <input
                      id="contact-fullName"
                      type="text"
                      name="fullName"
                      required
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="Enter full name"
                      className={inputClasses}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-navy mb-1.5"
                    >
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="name@school.com"
                      className={inputClasses}
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-xs font-semibold text-navy mb-1.5"
                  >
                    Phone Number *
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 9876543210"
                    className={inputClasses}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-schoolName"
                      className="block text-xs font-semibold text-navy mb-1.5"
                    >
                      School Name *
                    </label>
                    <input
                      id="contact-schoolName"
                      type="text"
                      name="schoolName"
                      required
                      value={formData.schoolName}
                      onChange={handleChange}
                      placeholder="Enter school or institution name"
                      className={inputClasses}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-city"
                      className="block text-xs font-semibold text-navy mb-1.5"
                    >
                      City *
                    </label>
                    <input
                      id="contact-city"
                      type="text"
                      name="city"
                      required
                      value={formData.city}
                      onChange={handleChange}
                      placeholder="e.g. Lucknow"
                      className={inputClasses}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-schoolAddress"
                      className="block text-xs font-semibold text-navy mb-1.5"
                    >
                      School Address *
                    </label>
                    <input
                      id="contact-schoolAddress"
                      type="text"
                      name="schoolAddress"
                      required
                      value={formData.schoolAddress}
                      onChange={handleChange}
                      placeholder="Campus street address"
                      className={inputClasses}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-selectedService"
                      className="block text-xs font-semibold text-navy mb-1.5"
                    >
                      Program Interest *
                    </label>
                    <div className="relative">
                      <select
                        id="contact-selectedService"
                        name="selectedService"
                        required
                        value={formData.selectedService}
                        onChange={handleChange}
                        className={`${inputClasses} pr-10 appearance-none cursor-pointer`}
                      >
                        <option value="" disabled>
                          Select a program
                        </option>
                        {SERVICES_LIST.map((service) => (
                          <option key={service} value={service}>
                            {service}
                          </option>
                        ))}
                      </select>
                      <ChevronDown
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-navy mb-1.5"
                  >
                    Additional Notes (Optional)
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Share your preferred demo date, grade levels, or infrastructure questions..."
                    className={`${inputClasses} resize-none`}
                  />
                </div>

                <button
                  type="submit"
                  disabled={status.loading}
                  className="w-full py-3 px-6 rounded-lg bg-primary hover:bg-primary-hover text-white font-semibold text-sm sm:text-base transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                >
                  <span>{status.loading ? "Submitting..." : "Book a School Demo"}</span>
                  <Send className="w-4 h-4" aria-hidden="true" />
                </button>
              </form>
            )}
          </div>

          {isContactPage && (
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <a
                href="mailto:info@tomish.in"
                className="rounded-xl bg-slate-50 border border-slate-200 p-4 flex items-start gap-3 hover:border-primary/50 transition-colors"
              >
                <Mail className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-navy">Email</p>
                  <p className="text-xs text-slate-600 break-all mt-0.5">info@tomish.in</p>
                </div>
              </a>

              <a
                href="https://wa.me/9478070741"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl bg-slate-50 border border-slate-200 p-4 flex items-start gap-3 hover:border-primary/50 transition-colors"
              >
                <Phone className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-navy">WhatsApp / Phone</p>
                  <p className="text-xs text-slate-600 mt-0.5">+91 9478070741</p>
                </div>
              </a>

              <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 flex items-start gap-3">
                <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-navy">Location</p>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Lucknow - 226010, Uttar Pradesh, India
                  </p>
                </div>
              </div>

              <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 flex items-start gap-3">
                <Clock className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-navy">Hours</p>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Mon–Sat, 09:00 AM – 05:00 PM IST
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
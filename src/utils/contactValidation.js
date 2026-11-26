/**
 * Sanitizes input string to prevent CSV/Excel Injection and strip script tags.
 */
export const sanitizeInput = (input) => {
  if (typeof input !== "string") return "";

  let sanitized = input.trim();

  if (/^[=+\-@\t\r]/.test(sanitized)) {
    sanitized = `'${sanitized}`;
  }

  sanitized = sanitized.replace(
    /<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
    ""
  );

  return sanitized;
};

/**
 * Validates contact form fields including email format and Indian phone numbers.
 */
export const validateForm = (data) => {
  const {
    fullName = "",
    email = "",
    phone = "",
    schoolName = "",
    city = "",
    schoolAddress = "",
    selectedService = "",
  } = data || {};

  if (!fullName.trim()) return "Full Name is required.";

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email.trim() || !emailRegex.test(email.trim())) {
    return "Please enter a valid email address.";
  }

  const phoneClean = phone.replace(/[\s\-()]/g, "");
  const indianPhoneRegex = /^(?:\+91|0)?[6-9]\d{9}$/;
  if (!phoneClean || !indianPhoneRegex.test(phoneClean)) {
    return "Please enter a valid 10-digit Indian phone number.";
  }

  if (!schoolName.trim()) return "School Name is required.";
  if (!city.trim()) return "City is required.";
  if (!schoolAddress.trim()) return "School Address is required.";
  if (!selectedService.trim()) return "Please select a program for the demo.";

  return null;
};

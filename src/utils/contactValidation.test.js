import test from "node:test";
import assert from "node:assert/strict";
import { sanitizeInput, validateForm } from "./contactValidation.js";

test("sanitizeInput trims whitespace and neutralizes CSV formula injection", () => {
  assert.equal(sanitizeInput("  Jane Doe  "), "Jane Doe");
  assert.equal(sanitizeInput("=SUM(A1:A2)"), "'=SUM(A1:A2)");
  assert.equal(sanitizeInput("+919876543210"), "'+919876543210");
  assert.equal(sanitizeInput("<script>alert(1)</script>Hello"), "Hello");
});

test("validateForm rejects missing required fields", () => {
  const err = validateForm({
    fullName: "",
    email: "admin@school.edu",
    phone: "9876543210",
    schoolName: "Model School",
    city: "Lucknow",
    schoolAddress: "Sector 4",
    selectedService: "Robotics & Automation",
  });
  assert.equal(err, "Full Name is required.");
});

test("validateForm rejects invalid email and phone formats", () => {
  const emailErr = validateForm({
    fullName: "Aarav Verma",
    email: "invalid-email",
    phone: "9876543210",
    schoolName: "Model School",
    city: "Lucknow",
    schoolAddress: "Sector 4",
    selectedService: "Robotics & Automation",
  });
  assert.equal(emailErr, "Please enter a valid email address.");

  const phoneErr = validateForm({
    fullName: "Aarav Verma",
    email: "aarav@school.in",
    phone: "12345",
    schoolName: "Model School",
    city: "Lucknow",
    schoolAddress: "Sector 4",
    selectedService: "Robotics & Automation",
  });
  assert.equal(phoneErr, "Please enter a valid 10-digit Indian phone number.");
});

test("validateForm accepts valid Indian phone formats and complete payload", () => {
  const err = validateForm({
    fullName: "Aarav Verma",
    email: "principal@school.in",
    phone: "+91 98765 43210",
    schoolName: "City Montessori School",
    city: "Lucknow",
    schoolAddress: "Gomti Nagar, Lucknow",
    selectedService: "AI & Machine Learning",
  });
  assert.equal(err, null);
});

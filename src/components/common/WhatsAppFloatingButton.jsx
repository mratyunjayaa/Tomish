import React, { memo } from "react";
import { FaWhatsapp } from "react-icons/fa6";

const WHATSAPP_NUMBER = "9478070741";
const WHATSAPP_MESSAGE = encodeURIComponent(
  "Hello TOMISH! I would like to inquire about your STEM and Robotics programs for our school."
);
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`;

function WhatsAppFloatingButton() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with TOMISH on WhatsApp"
      title="Chat with TOMISH on WhatsApp"
      className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40 inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#16a34a] hover:bg-[#15803d] text-white shadow-lg border border-white/20 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16a34a] focus-visible:ring-offset-2"
    >
      <FaWhatsapp className="w-7 h-7" aria-hidden="true" />
    </a>
  );
}

export default memo(WhatsAppFloatingButton);

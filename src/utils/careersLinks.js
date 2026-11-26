export const CAREERS_EMAIL = "info@tomish.in";
export const CAREERS_WHATSAPP_NUMBER = "9478070741";
export const CAREERS_EMAIL_SUBJECT = "Career Application - TOMISH";
export const CAREERS_EMAIL_BODY =
  "Hello TOMISH Team,\n\nI would like to share my CV for current or future opportunities at TOMISH careers.\n\nPlease find my CV attached before sending.\n\nName:\nCity:\nArea of interest (STEM / Robotics / AI / Automation):\n\nThank you.";
export const CAREERS_WHATSAPP_MESSAGE =
  "Hello TOMISH! I am interested in Careers at TOMISH for current or future opportunities. I will attach and share my CV here in this chat.";

export function buildCareersMailtoUrl() {
  const subject = encodeURIComponent(CAREERS_EMAIL_SUBJECT);
  const body = encodeURIComponent(CAREERS_EMAIL_BODY);
  return `mailto:${CAREERS_EMAIL}?subject=${subject}&body=${body}`;
}

export function buildCareersWhatsAppUrl() {
  const text = encodeURIComponent(CAREERS_WHATSAPP_MESSAGE);
  return `https://wa.me/${CAREERS_WHATSAPP_NUMBER}?text=${text}`;
}

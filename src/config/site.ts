/**
 * Central configuration for LumoraLabs contact details, social links,
 * and integration points. Update these values before deploying to production.
 */
export const siteConfig = {
  name: "LumoraLabs",
  tagline:
    "We build digital experiences and customer acquisition systems that help businesses grow.",
  description:
    "Premium digital agency serving businesses in Nigeria and internationally with website development, redesign, lead generation systems, automation, and digital marketing.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://lumoralabs.example.com",

  // Official brand contact details
  email: "officiallumoralabs@gmail.com",
  social: {
    instagram: {
      handle: "@lumoralabs",
      url: "https://instagram.com/lumoralabs",
      enabled: false,
    },
    facebook: {
      handle: "lumoralabs",
      url: "https://facebook.com/lumoralabs",
      enabled: false,
    },
    tiktok: {
      handle: "@officiallumoralabs",
      url: "https://tiktok.com/@officiallumoralabs",
      enabled: true,
    },
  },

  /**
   * WhatsApp placeholder:
   * Leave empty until the official business WhatsApp number is supplied.
   * When configured, enter digits only with country code (e.g. "2348000000000").
   */
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "",

  /**
   * Optional form backend endpoint (e.g. Formspree, Resend API route, custom webhook).
   * When empty, forms validate all fields and clearly explain that no live email backend
   * is connected yet—never falsely reporting live delivery.
   */
  formEndpoint: process.env.NEXT_PUBLIC_FORM_ENDPOINT || "",
};

/**
 * Helper to build a WhatsApp link when a real number is configured.
 * Returns null if no number is configured yet so UI handles the placeholder honestly.
 */
export function buildWhatsAppUrl(message: string, customNumber?: string): string | null {
  const num = (customNumber ?? siteConfig.whatsappNumber).replace(/\D/g, "");
  if (!num) return null;
  return `https://wa.me/${num}?text=${encodeURIComponent(message)}`;
}

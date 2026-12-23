// Primary public contact for Ghats Arcade. Shown on the contact page, about page, and
// organization JSON-LD. Admin seed credentials live separately in OWNER_* env vars.
const digits = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919901955667";
export const SITE_OWNER = {
  name: "Arun T.",
  email: "mailarunthangavel@gmail.com",
  phoneDisplay: "9901955667",
  phoneTel: "+919901955667",
  whatsappDigits: digits,
} as const;

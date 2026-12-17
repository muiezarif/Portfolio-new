// One place for contact details and links used across the site.
export const SITE = {
  name: "Muiez Arif",
  url: "https://www.muiezarif.com",
  tagline: "I help founders launch booking, marketplace and operations apps (web + mobile) in 6 weeks.",
  email: "muiezarifwork1@gmail.com",
  whatsappNumber: "923376101223",
  whatsappDisplay: "+92 337 6101223",
  // Paste your free Cal.com or Calendly link here, e.g. "https://cal.com/muiezarif/30min".
  // While it's empty, "Book a call" buttons scroll to the contact form instead.
  bookingUrl: "https://cal.com/muiez-arif/30min",
  // Social profiles. Empty ones are hidden.
  linkedin: "https://www.linkedin.com/in/muiez-arif/",
  x: "https://x.com/ArifMuiez",
  github: "https://github.com/muiezarif",
};

export const bookingHref = SITE.bookingUrl || "/#contact";
export const bookingIsExternal = Boolean(SITE.bookingUrl);
export const whatsappHref = `https://wa.me/${SITE.whatsappNumber}`;
export const socialProfiles = [SITE.linkedin, SITE.x, SITE.github].filter(Boolean);

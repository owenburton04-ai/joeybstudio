/**
 * Business details. Contact info is from Joey's public Instagram bio and
 * Linktree; the domain is still an assumption.
 */
export const site = {
  name: "Joey Ballard Films",
  fullName: "Joey Ballard",
  tagline: "Films that feel like the day did.",
  url: "https://joeybstudio.vercel.app",
  instagram: "@joey.ballard40",
  instagramUrl: "https://www.instagram.com/joey.ballard40/",
  tiktok: "@joeyballard40",
  tiktokUrl: "https://linktr.ee/joeyballard40",
  email: "joeyballard40@gmail.com",
  location: "Utah + anywhere worth traveling",
} as const;

export const nav = [
  { label: "Home", href: "/" },
  { label: "Films", href: "/#films" },
  { label: "About", href: "/#about" },
  { label: "Packages", href: "/#packages" },
  { label: "Inquire", href: "/inquire" },
] as const;

/** Places Joey has filmed. Reads as reach without inventing credentials. */
export const filmLocations = [
  "Utah",
  "Lake Tahoe",
  "Zion",
  "Jackson Hole",
  "Sun Valley",
  "Moab",
] as const;

/**
 * Jèrè's public social accounts, shared by the footer, landing page and JSON-LD.
 * The handles differ by platform on purpose: do not "fix" them to match.
 */
export const jereSocialLinks = [
  { id: "tiktok", label: "TikTok", href: "https://www.tiktok.com/@getjere" },
  { id: "instagram", label: "Instagram", href: "https://www.instagram.com/getjere.app/" },
  { id: "facebook", label: "Facebook", href: "https://www.facebook.com/getjere" },
  { id: "youtube", label: "YouTube (Profit Palava)", href: "https://www.youtube.com/@profitpalava" },
] as const;

export type JereSocialLink = (typeof jereSocialLinks)[number];
export type JereSocialId = JereSocialLink["id"];

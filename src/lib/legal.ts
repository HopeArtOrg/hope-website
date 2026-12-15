export const LEGAL_LAST_UPDATED = "2026-12-16";

export const LEGAL_LAST_UPDATED_DISPLAY = {
  vn: "16/12/2026",
  en: "December 16, 2026",
} as const;

export const LEGAL_SITE_URL = "https://hope-art.app";
export const LEGAL_CONTACT_EMAIL = "trananhquan1009@gmail.com";
export const LEGAL_REPO_URL = "https://github.com/HopeArtOrg/hope-re";
export const LEGAL_WEBSITE_REPO_URL = "https://github.com/HopeArtOrg/hope-website";
export const LEGAL_WEBSITE_REPO_LICENSE_URL = `${LEGAL_WEBSITE_REPO_URL}/blob/main/LICENSE`;

export const LEGAL_SLUGS = ["privacy", "terms", "cookie-policy", "refund-policy"] as const;

export const LEGAL_TODOS = [
  {
    id: "business",
    marker:
      "TODO(BUSINESS): Add verified legal business name, registered address, and tax or registration details if required.",
  },
  {
    id: "legal",
    marker:
      "TODO(LEGAL): Confirm governing law, jurisdiction, age threshold, data retention, and any required disclosures for the target jurisdictions.",
  },
  {
    id: "privacy",
    marker:
      "TODO(PRIVACY): Confirm the analytics legal basis, GoatCounter data processing terms, any international transfer safeguards for the target jurisdictions, and verify in the GoatCounter account that individual page-view collection remains disabled.",
  },
  {
    id: "copyright",
    marker:
      "TODO(COPYRIGHT): Verify provenance and licenses for demo samples, author photos, app screenshots, landing SVGs, and public logo and favicon assets.",
  },
] as const;

export type LegalTodo = (typeof LEGAL_TODOS)[number];

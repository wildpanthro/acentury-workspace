// Settings that change per environment are read from environment variables (set them in Vercel).
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://acentury.com";

// Salesforce Web-to-Lead: generate the form in Salesforce Setup to get your org ID.
export const WEB_TO_LEAD_URL =
  process.env.NEXT_PUBLIC_WEB_TO_LEAD_URL ??
  "https://webto.salesforce.com/servlet/servlet.WebToLead?encoding=UTF-8";
export const SALESFORCE_ORG_ID = process.env.NEXT_PUBLIC_SALESFORCE_ORG_ID ?? "";

// Gated assets: the form is embedded from your marketing automation tool once chosen.
export const GATED_FORM_URL = process.env.NEXT_PUBLIC_GATED_FORM_URL ?? "";

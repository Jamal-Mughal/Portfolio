export type TemplateKey = "template-1" | "template-2" | "template-3" | "template-4";

// Abhi ke liye hardcoded — Phase 7 (Admin CMS) mein ye SiteSettings
// database table se aayega, taake admin dashboard se switch ho sake.
export function getActiveTemplate(): TemplateKey {
  return "template-1";
}

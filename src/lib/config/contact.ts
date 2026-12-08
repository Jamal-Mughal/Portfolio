// TODO: Add the real WhatsApp number here (format: country code + number,
// no spaces/symbols, e.g. "923001234567" for a Pakistani number). Leave
// empty until confirmed — never invent a number. When empty, WhatsApp
// buttons are hidden everywhere.
export const WHATSAPP_NUMBER = "923087143648";

// Converts "923001234567" -> "+92 300 1234567" for display.
// Falls back to the raw number if the format looks unexpected.
export function formatWhatsAppDisplay(number: string): string {
  if (!number) return "";
  const match = number.match(/^92(\d{3})(\d{7})$/);
  if (!match) return `+${number}`;
  return `+92 ${match[1]} ${match[2]}`;
}

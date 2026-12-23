/**
 * Single source of truth for contact details.
 * Update the phone number here only — the WhatsApp sticky button,
 * contact-section WhatsApp/call buttons all read from this file.
 * NOTE: verify this is the studio's real number before launch.
 */
export const CONTACT_PHONE_INTL = "919820000000"

export const CONTACT_SECTION_HREF = "#contact"

export const CONTACT_TEL_HREF = `tel:+${CONTACT_PHONE_INTL}`

export const DEFAULT_WHATSAPP_MESSAGE =
  "Hi Jaideep, I would like to inquire about wedding photography availability."

export function whatsappUrl(message: string = DEFAULT_WHATSAPP_MESSAGE): string {
  return `https://wa.me/${CONTACT_PHONE_INTL}?text=${encodeURIComponent(message)}`
}

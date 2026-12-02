/**
 * Pop-ups opened by URL hash, so any link can open them: <a href="#partner-with-us">.
 */
export const DIALOG_HASH = {
  /** Trigger: the "Partner With Us" button in the desktop nav bar (hidden for now). */
  partnerWithUs: 'partner-with-us',
  /** Bharati chat. Triggers: the hero carousel "Explore Bharati" buttons and the floating launcher. */
  chat: 'chat-with-bharati',
} as const;

/**
 * The Partner With Us inquiry form is not connected to a backend yet, so its "Send Inquiry"
 * button is disabled. Set to `true` once the form posts to a real service
 * (TODO(api) in PartnerForm / PartnerWithUs).
 */
export const PARTNER_SUBMIT_ENABLED = false;

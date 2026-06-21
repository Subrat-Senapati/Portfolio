/** @typedef {'name' | 'email' | 'subject' | 'message'} ContactField */

/** @typedef {{ name: string, email: string, subject: string, message: string }} ContactFormData */

/** @typedef {Partial<Record<ContactField, string>>} ContactFormErrors */

/** @typedef {{ from_name: string, from_email: string, subject: string, message: string, sent_at: string }} EmailTemplateParams */

export {};

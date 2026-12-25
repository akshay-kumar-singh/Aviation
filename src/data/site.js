// Contact details used across the site. Leave a value empty and its button stays hidden.
export const SITE = {
  name: 'Vayusetu Aviation',
  email: 'vayusetuaviation.air@gmail.com',
  phone: '', // e.g. '+91 98765 43210'
  whatsapp: '', // digits only, with country code, e.g. '919876543210'
}

export const telLink = `tel:${SITE.phone.replace(/[^\d+]/g, '')}`

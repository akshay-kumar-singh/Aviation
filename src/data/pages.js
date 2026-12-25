import { SERVICES } from './services.js'

export const PAGES = ['/', ...SERVICES.map((service) => `/services/${service.slug}`), '/enquire']

export function pageMeta(pathname) {
  const path = pathname.replace(/\/$/, '') || '/'
  const service = SERVICES.find((item) => path === `/services/${item.slug}`)

  if (path === '/') {
    return {
      title: 'Vayusetu Aviation: private jet and helicopter charter in India',
      description: 'Premium private jet and helicopter charter across India, with luxury travel, event and VIP flights arranged around you.',
    }
  }
  if (service) return { title: `${service.name} | Vayusetu Aviation`, description: `${service.short} ${service.lede}` }
  if (path === '/enquire') {
    return {
      title: 'Request a charter | Vayusetu Aviation',
      description: 'Tell us your route, date and number of passengers, and we will come back with aircraft options and a price.',
    }
  }
  return { title: 'Page not found | Vayusetu Aviation', description: 'This page does not exist.' }
}

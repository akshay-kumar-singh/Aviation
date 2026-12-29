import { LANGS, TEXT, localePath, splitLang } from '../i18n/index.js'
import { SLUGS, findService } from './services.js'

const PATHS = ['/', ...SLUGS.map((slug) => `/services/${slug}`), '/enquire']

export const PAGES = LANGS.flatMap((lang) => PATHS.map((path) => localePath(path, lang)))
export const NOT_FOUND = LANGS.map((lang) => localePath('/404', lang))

export function pageMeta(pathname) {
  const { lang, path } = splitLang(pathname)
  const { meta, brand, htmlLang } = TEXT[lang]
  const service = findService(path.replace(/^\/services\//, ''), lang)
  // The same page in each language, for search engines
  const versions = LANGS.map((code) => ({ lang: code, path: localePath(path, code) }))
  const page = { htmlLang, brand, versions }

  if (path === '/') return { ...page, ...meta.home }
  if (service && path.startsWith('/services/')) return { ...page, title: `${service.name} | ${brand}`, description: `${service.short} ${service.lede}` }
  const { title, description } = path === '/enquire' ? meta.enquire : meta.notFound
  return { ...page, title: `${title} | ${brand}`, description }
}

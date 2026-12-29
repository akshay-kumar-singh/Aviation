import { useLocation } from 'react-router'
import { en } from './en.js'
import { hi } from './hi.js'

// English pages live at the plain address and are the default. Hindi pages sit under /hi.
export const LANGS = ['en', 'hi']
export const TEXT = { en, hi }

export function splitLang(pathname) {
  const hindi = /^\/hi(?=\/|$)/.test(pathname)
  const path = (hindi ? pathname.slice(3) : pathname).replace(/\/$/, '') || '/'
  return { lang: hindi ? 'hi' : 'en', path }
}

// '/enquire' becomes '/hi/enquire', and '/#route' becomes '/hi#route'
export const localePath = (to, lang) => (lang === 'en' ? to : `/${lang}${to.replace(/^\/(?=[?#]|$)/, '')}`)

export function useLang() {
  const { lang, path } = splitLang(useLocation().pathname)
  return { lang, path, t: TEXT[lang], link: (to) => localePath(to, lang) }
}

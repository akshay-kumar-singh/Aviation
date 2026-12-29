import { useEffect, useRef } from 'react'
import { Outlet, ScrollRestoration, useLocation } from 'react-router'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Service from './pages/Service.jsx'
import Enquire from './pages/Enquire.jsx'
import NotFound from './pages/NotFound.jsx'
import { pageMeta } from './data/pages.js'
import { useLang } from './i18n/index.js'

import '@fontsource/marcellus/latin-400.css'
import '@fontsource/hind/latin-400.css'
import '@fontsource/hind/latin-500.css'
import '@fontsource/hind/latin-600.css'
import '@fontsource-variable/playfair-display/wght-italic.css'
import './styles/hindi.css'
import './styles/base.css'
import './styles/layout.css'
import './styles/window.css'
import './styles/home.css'
import './styles/route.css'
import './styles/service.css'
import './styles/enquire.css'
import './styles/city.css'

function Layout() {
  const { pathname } = useLocation()
  const { path, t } = useLang()
  const shown = useRef(path)

  // Changing the language keeps the visitor where they are. On moving to another page, update the title and start keyboard and screen reader users at its top.
  useEffect(() => {
    document.title = pageMeta(pathname).title
    document.documentElement.lang = t.htmlLang
    if (shown.current !== path) document.getElementById('main').focus({ preventScroll: true })
    shown.current = path
  }, [pathname, path, t])

  return (
    <>
      <a className="skip-link" href="#main">{t.skip}</a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
      <ScrollRestoration />
    </>
  )
}

export const routes = [
  {
    // One route for both languages, so switching keeps the page and its form in place.
    path: '/hi?',
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'services/:slug', element: <Service /> },
      { path: 'enquire', element: <Enquire /> },
      { path: '*', element: <NotFound /> },
    ],
  },
]

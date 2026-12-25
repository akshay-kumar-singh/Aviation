import { useEffect, useRef } from 'react'
import { Outlet, ScrollRestoration, useLocation } from 'react-router'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Service from './pages/Service.jsx'
import Enquire from './pages/Enquire.jsx'
import NotFound from './pages/NotFound.jsx'
import { pageMeta } from './data/pages.js'

import '@fontsource/marcellus/latin-400.css'
import '@fontsource/hind/latin-400.css'
import '@fontsource/hind/latin-500.css'
import '@fontsource/hind/latin-600.css'
import '@fontsource-variable/playfair-display/wght-italic.css'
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
  const shown = useRef(pathname)

  // On moving to another page, update the title and start keyboard and screen reader users at its top.
  useEffect(() => {
    document.title = pageMeta(pathname).title
    if (shown.current !== pathname) document.getElementById('main').focus({ preventScroll: true })
    shown.current = pathname
  }, [pathname])

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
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
    element: <Layout />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/services/:slug', element: <Service /> },
      { path: '/enquire', element: <Enquire /> },
      { path: '*', element: <NotFound /> },
    ],
  },
]

import { Link } from 'react-router'
import { getServices } from '../data/services.js'
import { SITE, telLink } from '../data/site.js'
import { useLang } from '../i18n/index.js'
import { imageUrl } from './Picture.jsx'

export default function Footer() {
  const { lang, t, link } = useLang()
  return (
    <footer className="footer">
      <div className="wrap footer__grid">
        <div className="footer__brand">
          <img src={imageUrl('logo-full.webp')} alt={t.brand} width="827" height="560" loading="lazy" />
          <p className="voice">{t.footer.voice}</p>
        </div>
        <nav aria-label={t.footer.services}>
          <h2>{t.footer.services}</h2>
          <ul>
            {getServices(lang).map((service) => (
              <li key={service.slug}><Link to={link(`/services/${service.slug}`)}>{service.name}</Link></li>
            ))}
          </ul>
        </nav>
        <div>
          <h2>{t.footer.contact}</h2>
          <ul>
            <li><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
            {SITE.phone && <li><a href={telLink}>{SITE.phone}</a></li>}
            {SITE.whatsapp && <li><a href={`https://wa.me/${SITE.whatsapp}`}>WhatsApp</a></li>}
            <li><Link to={link('/enquire')}>{t.footer.request}</Link></li>
          </ul>
        </div>
      </div>
      <div className="wrap footer__base">
        <p>© {t.brand}</p>
        <p>{t.footer.base}</p>
      </div>
    </footer>
  )
}

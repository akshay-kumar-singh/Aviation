import { Link } from 'react-router'
import { SERVICES } from '../data/services.js'
import { SITE, telLink } from '../data/site.js'
import { imageUrl } from './Picture.jsx'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__grid">
        <div className="footer__brand">
          <img src={imageUrl('logo-full.webp')} alt="Vayusetu Aviation" width="827" height="560" loading="lazy" />
          <p className="voice">Your journey. Our connection.</p>
        </div>
        <nav aria-label="Services">
          <h2>Services</h2>
          <ul>
            {SERVICES.map((service) => (
              <li key={service.slug}><Link to={`/services/${service.slug}`}>{service.name}</Link></li>
            ))}
          </ul>
        </nav>
        <div>
          <h2>Contact</h2>
          <ul>
            <li><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
            {SITE.phone && <li><a href={telLink}>{SITE.phone}</a></li>}
            {SITE.whatsapp && <li><a href={`https://wa.me/${SITE.whatsapp}`}>WhatsApp</a></li>}
            <li><Link to="/enquire">Request a charter</Link></li>
          </ul>
        </div>
      </div>
      <div className="wrap footer__base">
        <p>© Vayusetu Aviation</p>
        <p>Your trusted aviation partner across India</p>
      </div>
    </footer>
  )
}

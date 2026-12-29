import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import { SITE, telLink } from '../data/site.js'
import { useLang } from '../i18n/index.js'
import Picture from './Picture.jsx'

export default function Closing() {
  const { t, link } = useLang()
  return (
    <section className="closing">
      <div className="closing__scene">
        <Picture name="skyline" widths={[1200, 2036]} ratio={2036 / 1352} sizes="(min-width: 900px) 1100px, 150vw" alt="" loading="lazy" />
      </div>
      <div className="wrap closing__copy">
        <h2 className="voice">{t.closing.title}</h2>
        <p className="lede">{t.closing.lede}</p>
        <div className="actions">
          <Link to={link('/enquire')} className="btn btn--gold">{t.nav.touchToday} <ArrowRight aria-hidden="true" /></Link>
          {SITE.phone && <a className="text-link" href={telLink}>{SITE.phone}</a>}
          <a className="text-link" href={`mailto:${SITE.email}`}>{SITE.email}</a>
        </div>
      </div>
    </section>
  )
}

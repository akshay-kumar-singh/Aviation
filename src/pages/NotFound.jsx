import { Link } from 'react-router'
import { useLang } from '../i18n/index.js'

export default function NotFound() {
  const { t, link } = useLang()
  return (
    <section className="not-found">
      <div className="wrap">
        <h1>{t.notFound.title}</h1>
        <p className="lede">{t.notFound.lede}</p>
        <div className="actions">
          <Link to={link('/')} className="btn btn--gold">{t.notFound.home}</Link>
          <Link to={link('/enquire')} className="btn btn--line">{t.nav.touch}</Link>
        </div>
      </div>
    </section>
  )
}

import { Link } from 'react-router'

export default function NotFound() {
  return (
    <section className="not-found">
      <div className="wrap">
        <h1>We can’t find that page</h1>
        <p className="lede">The address may have changed. Start again from the home page, or tell us what you were looking for.</p>
        <div className="actions">
          <Link to="/" className="btn btn--gold">Go to the home page</Link>
          <Link to="/enquire" className="btn btn--line">Get in touch</Link>
        </div>
      </div>
    </section>
  )
}

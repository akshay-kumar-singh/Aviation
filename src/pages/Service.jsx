import { Link, useParams } from 'react-router'
import { ArrowRight } from 'lucide-react'
import CabinWindow from '../components/CabinWindow.jsx'
import Closing from '../components/Closing.jsx'
import { SERVICES, findService } from '../data/services.js'
import NotFound from './NotFound.jsx'

function Table({ title, columns, rows, note }) {
  return (
    <section className="service__table" aria-labelledby="table-title">
      <h2 id="table-title">{title}</h2>
      <table>
        <thead>
          <tr>{columns.map((column, i) => (column ? <th key={column} scope="col">{column}</th> : <td key={i} />))}</tr>
        </thead>
        <tbody>
          {rows.map(([head, ...cells]) => (
            <tr key={head}>
              <th scope="row">{head}</th>
              {cells.map((cell, i) => <td key={cell} data-label={columns[i + 1]}>{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="service__note">{note}</p>
    </section>
  )
}

export default function Service() {
  const service = findService(useParams().slug)
  if (!service) return <NotFound />

  return (
    <>
      <section className="service-hero">
        <div className="wrap service-hero__grid">
          <div>
            <h1>{service.name}</h1>
            <p className="lede">{service.lede}</p>
            <div className="actions">
              <Link to={`/enquire?service=${service.slug}`} className="btn btn--gold">Request a quote <ArrowRight aria-hidden="true" /></Link>
              <Link to="/#route" className="btn btn--line">Estimate a route</Link>
            </div>
          </div>
          <CabinWindow service={service} sizes="(min-width: 760px) 400px, 62vw" eager key={service.slug} />
        </div>
      </section>

      <div className="service-body">
        <div className="wrap service-body__grid">
          <section aria-labelledby="points-title">
            <h2 id="points-title">{service.points.title}</h2>
            <ul className="service__points">
              {service.points.items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </section>
          <section aria-labelledby="notes-title">
            <h2 id="notes-title">{service.notes.title}</h2>
            <dl className="service__notes">
              {service.notes.items.map(([term, text]) => (
                <div key={term}>
                  <dt>{term}</dt>
                  <dd>{text}</dd>
                </div>
              ))}
            </dl>
          </section>
          {service.table && <Table {...service.table} />}
        </div>

        <nav className="wrap service-more" aria-label="Other services">
          <h2>Our other services</h2>
          <ul>
            {SERVICES.filter((item) => item !== service).map((item) => (
              <li key={item.slug}>
                <Link to={`/services/${item.slug}`} className="service-link service-link--small" viewTransition>
                  <CabinWindow service={item} sizes="110px" />
                  <span className="service-link__text">
                    <strong>{item.name}</strong>
                    <span>{item.short}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <Closing />
    </>
  )
}

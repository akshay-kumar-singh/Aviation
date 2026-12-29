import { Link, useLocation } from 'react-router'
import { localePath, useLang } from '../i18n/index.js'

const OPTIONS = [
  ['en', 'EN', 'English'],
  ['hi', 'हिं', 'हिंदी'],
]

// Opens the same page in the other language, keeping the scroll position and anything typed in the form.
export default function LangSwitch() {
  const { search } = useLocation()
  const { lang, path, t } = useLang()
  return (
    <div className="lang" role="group" aria-label={t.chooseLanguage}>
      {OPTIONS.map(([code, short, name]) => (
        <Link
          key={code}
          to={localePath(path, code) + search}
          lang={code}
          hrefLang={code}
          title={name}
          aria-current={lang === code ? 'true' : undefined}
          replace
          preventScrollReset
        >
          {short}
        </Link>
      ))}
    </div>
  )
}

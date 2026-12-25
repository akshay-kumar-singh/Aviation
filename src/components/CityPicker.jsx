import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import { CITIES } from '../data/airfields.js'

const LIST_HEIGHT = 304
const GAP = 16
const useBrowserLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect

// Cities whose name starts with the text come first, then those with a later word that does.
function search(text) {
  const query = text.trim().toLowerCase()
  if (!query) return CITIES
  const starts = CITIES.filter((city) => city.name.toLowerCase().startsWith(query))
  const others = CITIES.filter(
    (city) => !starts.includes(city) && (city.code.toLowerCase() === query || city.name.toLowerCase().split(/[\s(]+/).some((word) => word.startsWith(query))),
  )
  return [...starts, ...others]
}

// A text box with a list of cities. With `anyPlace`, the visitor can also keep a place that isn't on the list.
export default function CityPicker({ value, onChange, anyPlace = false, ...inputProps }) {
  const listId = useId()
  const input = useRef(null)
  const list = useRef(null)
  const [open, setOpen] = useState(false)
  const [typed, setTyped] = useState(null)
  const [active, setActive] = useState(-1)
  const [room, setRoom] = useState({ above: false, height: LIST_HEIGHT })

  const matches = search(typed ?? '')
  const showList = open && (matches.length > 0 || !anyPlace)

  const show = () => {
    if (open) return
    setTyped(null)
    setActive(CITIES.findIndex((city) => city.name === value))
    setOpen(true)
  }

  const close = () => {
    setOpen(false)
    setTyped(null)
  }

  const choose = (city) => {
    onChange(city.name, city)
    close()
  }

  // Open towards the side with more room, and never past the edge of the screen or the phone keyboard.
  useBrowserLayoutEffect(() => {
    if (!showList) return
    const measure = () => {
      const box = input.current.getBoundingClientRect()
      const view = window.visualViewport
      const top = view?.offsetTop ?? 0
      const header = document.querySelector('.header__bar')?.offsetHeight ?? 0
      const below = top + (view?.height ?? window.innerHeight) - box.bottom - GAP
      const over = box.top - top - header - GAP * 2
      const above = below < 200 && over > below
      setRoom({ above, height: Math.max(120, Math.min(LIST_HEIGHT, above ? over : below)) })
    }
    measure()
    window.visualViewport?.addEventListener('resize', measure)
    return () => window.visualViewport?.removeEventListener('resize', measure)
  }, [showList])

  useBrowserLayoutEffect(() => {
    const option = showList && list.current?.children[active]
    if (!option) return
    const box = list.current
    if (option.offsetTop < box.scrollTop) box.scrollTop = option.offsetTop - 8
    else if (option.offsetTop + option.offsetHeight > box.scrollTop + box.clientHeight) box.scrollTop = option.offsetTop + option.offsetHeight - box.clientHeight + 8
  }, [showList, active, room])

  const onType = (event) => {
    const text = event.target.value
    setTyped(text)
    setActive(anyPlace || !text.trim() ? -1 : 0)
    setOpen(true)
    if (anyPlace) onChange(text)
  }

  const onKeyDown = (event) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      if (!open) return show()
      if (!matches.length) return
      const step = event.key === 'ArrowDown' ? 1 : -1
      setActive((current) => (current < 0 ? (step > 0 ? 0 : matches.length - 1) : (current + step + matches.length) % matches.length))
    } else if (event.key === 'Enter' && showList) {
      if (matches[active]) {
        event.preventDefault()
        choose(matches[active])
      } else close()
    } else if (event.key === 'Escape' && open) {
      event.stopPropagation()
      close()
    }
  }

  return (
    <div className="city">
      <input
        {...inputProps}
        ref={input}
        type="text"
        role="combobox"
        aria-autocomplete="list"
        aria-expanded={showList}
        aria-controls={showList && matches.length ? listId : undefined}
        aria-activedescendant={showList && matches[active] ? `${listId}-${matches[active].code}` : undefined}
        autoComplete="off"
        spellCheck="false"
        value={anyPlace ? value : (typed ?? value)}
        onChange={onType}
        onClick={() => {
          show()
          if (!anyPlace && !open) input.current.select()
        }}
        onKeyDown={onKeyDown}
        onBlur={close}
      />
      {showList && (
        // Keeps the text box focused while the list is clicked or scrolled.
        <div className="city__panel" data-above={room.above} onMouseDown={(event) => event.preventDefault()}>
          {matches.length ? (
            <ul ref={list} id={listId} role="listbox" aria-label="Cities" style={{ maxHeight: room.height }}>
              {matches.map((city, index) => (
                <li
                  key={city.code}
                  id={`${listId}-${city.code}`}
                  role="option"
                  aria-selected={city.name === value}
                  data-active={index === active}
                  onMouseMove={() => index !== active && setActive(index)}
                  onClick={() => choose(city)}
                >
                  <span>{city.name}</span>
                  <small aria-hidden="true">{city.code}</small>
                </li>
              ))}
            </ul>
          ) : (
            <p role="status">No match. Try a bigger city nearby.</p>
          )}
        </div>
      )}
    </div>
  )
}

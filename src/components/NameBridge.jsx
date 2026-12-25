import { SETU, VAYU } from '../data/shapes.js'

// The brand name in Devanagari. Hindi letters hang from a line along the top; here that line runs on
// between the two words and becomes the deck of a bridge.
const SETU_X = 2560
const START = 1474
const END = SETU_X - 28
const DECK_Y = -620
const RISE = 380
const SPAN = END - START

export default function NameBridge() {
  const mid = (START + END) / 2
  const cables = Array.from({ length: 9 }, (_, i) => (i + 1) / 10)
  return (
    <svg className="name-bridge" viewBox="-30 -1040 3872 1330" aria-hidden="true">
      <path className="name-bridge__word" d={VAYU} />
      <path className="name-bridge__word" d={SETU} transform={`translate(${SETU_X})`} />
      <g className="name-bridge__span">
        <rect x={START - 26} y={DECK_Y} width={SPAN + 40} height="26" />
        {cables.map((t) => (
          <rect key={t} x={START + SPAN * t - 5} y={DECK_Y - 4 * t * (1 - t) * RISE} width="10" height={4 * t * (1 - t) * RISE} opacity="0.65" />
        ))}
        <path d={`M${START - 20} ${DECK_Y + 13}Q${mid} ${DECK_Y - RISE * 2 - 44} ${END + 10} ${DECK_Y + 13}Q${mid} ${DECK_Y - RISE * 2 + 44} ${START - 20} ${DECK_Y + 13}Z`} />
      </g>
    </svg>
  )
}

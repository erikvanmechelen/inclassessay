import type { MapStopId } from '../types'

const STOPS: Record<MapStopId, { x: number; y: number; label: string }> = {
  forum: { x: 168, y: 248, label: 'WEEKLY FORUM' },
  observatory: { x: 318, y: 92, label: 'OBSERVATORY' },
  laureates: { x: 455, y: 128, label: 'HALL OF LAUREATES' },
  tinker: { x: 430, y: 268, label: 'TINKER REPAIR SHOP' },
}

export function WorldMapChart({
  active,
  onSelect,
}: {
  active: MapStopId
  onSelect: (stop: MapStopId) => void
}) {
  const airship = STOPS[active]

  return (
    <div className="map-frame">
      <svg viewBox="0 0 640 360" role="img" aria-label="Tartarian airship world map">
        <rect x="8" y="8" width="624" height="344" rx="18" fill="#d7be86" stroke="#6b4a2b" strokeDasharray="6 6" />
        <text x="320" y="42" textAnchor="middle" fill="#5c4636" fontSize="13" letterSpacing="2">
          CHARTED WATERS OF THE WEEKLY PRACTICE
        </text>
        <path
          d="M92 168 C110 92, 210 78, 268 118 C318 70, 430 78, 492 128 C548 168, 530 250, 470 286 C400 328, 250 322, 176 286 C108 254, 70 214, 92 168 Z"
          fill="#e7d3a0"
          stroke="#6b4a2b"
          strokeWidth="3"
        />
        <ellipse cx="250" cy="168" rx="42" ry="22" fill="#d2b57a" opacity="0.85" />
        <ellipse cx="360" cy="150" rx="50" ry="26" fill="#d2b57a" opacity="0.85" />
        <ellipse cx="330" cy="230" rx="46" ry="24" fill="#d2b57a" opacity="0.85" />
        <g transform="translate(548 58)">
          <circle r="22" fill="#f7f0dc" stroke="#6b4a2b" />
          <path d="M0 -16 L4 0 L0 16 L-4 0 Z" fill="#7a2e2a" />
          <path d="M-16 0 L0 -4 L16 0 L0 4 Z" fill="#3d2b1f" />
          <text y="-28" textAnchor="middle" fontSize="11" fill="#5c4636">
            N
          </text>
        </g>
        {(Object.keys(STOPS) as MapStopId[]).map((id) => {
          const stop = STOPS[id]
          return (
            <g key={id} onClick={() => onSelect(id)} style={{ cursor: 'pointer' }}>
              <circle cx={stop.x} cy={stop.y} r="11" fill="#7a2e2a" />
              <text x={stop.x} y={stop.y + 26} textAnchor="middle" fontSize="15" fill="#3d2b1f">
                {stop.label}
              </text>
            </g>
          )
        })}
        <g transform={`translate(${airship.x - 78} ${airship.y + 28})`} style={{ transition: 'transform 700ms ease' }}>
          <ellipse cx="28" cy="10" rx="26" ry="10" fill="#f4ead0" stroke="#6b4a2b" />
          <rect x="22" y="18" width="12" height="8" fill="#7a2e2a" />
        </g>
      </svg>
    </div>
  )
}

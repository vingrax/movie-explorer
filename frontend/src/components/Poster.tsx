// Poster image with a graceful generated fallback. The seed data ships without
// poster URLs, so we render an attractive gradient + title placeholder instead
// of broken images; if a poster_url is present and loads, that is shown.

import { useState } from 'react'
import { hueFromString } from '../lib/color'

interface PosterProps {
  title: string
  url: string | null
  className?: string
}

export function Poster({ title, url, className = '' }: PosterProps) {
  const [failed, setFailed] = useState(false)
  const hue = hueFromString(title)

  if (url && !failed) {
    return (
      <img
        src={url}
        alt={`${title} poster`}
        loading="lazy"
        onError={() => setFailed(true)}
        className={`object-cover ${className}`}
      />
    )
  }

  return (
    <div
      className={`flex items-center justify-center p-4 text-center ${className}`}
      style={{
        background: `linear-gradient(135deg, hsl(${hue} 45% 28%), hsl(${(hue + 40) % 360} 55% 14%))`,
      }}
      role="img"
      aria-label={`${title} poster`}
    >
      <span className="text-balance text-lg font-semibold text-white/90 drop-shadow">
        {title}
      </span>
    </div>
  )
}

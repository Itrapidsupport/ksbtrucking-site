import IMAGES from '../data/images.json'

type Meta = { ws: number[]; w: number; h: number; pos?: string }
const M = IMAGES as Record<string, Meta>
const BASE = import.meta.env.BASE_URL

export function srcset(slot: string, fmt: 'avif' | 'webp' | 'jpg') {
  const m = M[slot]
  return m.ws.map((w) => `${BASE}img/${slot}-${w}.${fmt} ${w}w`).join(', ')
}

export function Img({
  slot,
  alt = '',
  sizes = '100vw',
  priority = false,
  className = '',
  imgClass = '',
}: {
  slot: string
  alt?: string
  sizes?: string
  priority?: boolean
  className?: string
  imgClass?: string
}) {
  const m = M[slot]
  if (!m) return null
  const fallback = `${BASE}img/${slot}-${m.ws.includes(1920) ? 1920 : m.ws[m.ws.length - 1]}.jpg`
  return (
    <picture className={className}>
      <source type="image/avif" srcSet={srcset(slot, 'avif')} sizes={sizes} />
      <source type="image/webp" srcSet={srcset(slot, 'webp')} sizes={sizes} />
      <img
        src={fallback}
        alt={alt}
        width={m.w}
        height={m.h}
        sizes={sizes}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        {...(priority ? { fetchPriority: 'high' as const } : {})}
        className={imgClass}
        style={m.pos ? { objectPosition: m.pos } : undefined}
      />
    </picture>
  )
}

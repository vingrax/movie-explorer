import { hueFromString, initials } from '../lib/color'

/** Circular gradient avatar with the person's initials (no photos in seed data). */
export function PersonAvatar({ name, size = 48 }: { name: string; size?: number }) {
  const hue = hueFromString(name)
  return (
    <div
      className="grid shrink-0 place-items-center rounded-full font-semibold text-white"
      style={{
        width: size,
        height: size,
        fontSize: size * 0.36,
        background: `linear-gradient(135deg, hsl(${hue} 50% 35%), hsl(${(hue + 50) % 360} 55% 22%))`,
      }}
      aria-hidden="true"
    >
      {initials(name)}
    </div>
  )
}

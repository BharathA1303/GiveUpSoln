import type { SimpleIcon } from 'simple-icons'

type Props = {
  /** A simple-icons icon, or omit and pass `text` for marks we draw as type (e.g. "aws"). */
  icon?: SimpleIcon
  text?: string
  color?: string
  size?: 'sm' | 'md'
  tone?: 'dark' | 'light'
}

/** Small glass tile holding a tech logo. */
export function TechLogo({ icon, text, color, size = 'md', tone = 'dark' }: Props) {
  const box = size === 'md' ? 'size-9 rounded-[10px]' : 'size-7 rounded-lg'
  const glyph = size === 'md' ? 'size-[18px]' : 'size-[14px]'
  const surface =
    tone === 'dark'
      ? 'border-white/15 bg-[rgb(20_6_52/0.45)] shadow-[inset_0_1px_0_rgb(255_255_255/0.15)]'
      : 'border-black/8 bg-white/55 shadow-[inset_0_1px_0_rgb(255_255_255/0.7)]'
  const label = icon?.title ?? text ?? ''

  return (
    <span title={label} className={`grid shrink-0 place-items-center border ${box} ${surface}`}>
      {icon ? (
        <svg viewBox="0 0 24 24" className={glyph} fill={color ?? 'currentColor'} role="img" aria-label={label}>
          <path d={icon.path} />
        </svg>
      ) : (
        <span
          className={`font-bold tracking-tight ${size === 'md' ? 'text-[11px]' : 'text-[9px]'}`}
          style={{ color: color ?? 'currentColor' }}
          aria-label={label}
        >
          {text}
        </span>
      )}
    </span>
  )
}

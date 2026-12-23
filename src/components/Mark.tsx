/**
 * The real GiveUp "GU + arrow" logo, cut out with a transparent background.
 * mark-light: silver → teal (for dark surfaces) · mark-dark: navy → teal (for light surfaces).
 * tone="auto" follows the floating nav's theme (html[data-nav]).
 */
export function Mark({ className = '', tone = 'auto' }: { className?: string; tone?: 'auto' | 'light' | 'dark' }) {
  const img = (src: string, cls: string) => (
    <img src={src} alt="" width={93} height={80} decoding="async" className={`block h-full w-auto ${cls}`} draggable={false} />
  )
  return (
    <span aria-hidden="true" className={`relative inline-flex shrink-0 items-center ${className}`}>
      {tone !== 'dark' && img('/brand/mark-light.png', tone === 'auto' ? 'mk-light' : '')}
      {tone !== 'light' && img('/brand/mark-dark.png', tone === 'auto' ? 'mk-dark' : '')}
    </span>
  )
}

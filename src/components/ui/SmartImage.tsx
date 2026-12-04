import { getServiceImage, type ServiceLogo } from '@/lib/images'
import { accentStyles } from '@/lib/accent'
import { cn } from '@/lib/cn'
import type { Accent, IconName } from '@/data/types'
import { Icon } from './Icon'

interface Props {
  slug: string
  /** item id; omit for the service hero image */
  name?: string
  alt: string
  accent: Accent
  icon: IconName
  width: number
  height: number
  className?: string
  priority?: boolean
  /** where the placeholder icon sits - use 'top' when text is overlaid on the lower part */
  iconAlign?: 'center' | 'top'
  /** CSS object-position for real photos (keeps faces in frame when the box crops the image) */
  focus?: string
  /** An app logo to show on the branded tile instead of the icon (see getServiceLogo). A real photo still wins. */
  logo?: ServiceLogo
  /** rendered width of the logo, for srcSet selection - the default suits the small card tiles */
  logoSizes?: string
}

/**
 * Renders the real photo when one exists in the image manifest, otherwise a clean branded
 * tile (see IMAGE_TODO.md): the app logo when `logo` is given, else the service icon.
 * Width/height are always set so there is no layout shift.
 */
export function SmartImage({ slug, name, alt, accent, icon, width, height, className, priority, iconAlign = 'center', focus, logo, logoSizes = '220px' }: Props) {
  const src = getServiceImage(slug, name)
  const style = { aspectRatio: `${width} / ${height}` }

  if (src) {
    return (
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        style={focus ? { ...style, objectPosition: focus } : style}
        className={cn('h-full w-full object-cover', className)}
      />
    )
  }

  if (logo) {
    // The logo files are flattened onto white, so `mix-blend-multiply` over the tinted tile makes the
    // white disappear and leaves the mark sitting on the soft accent colour (no white box around it).
    return (
      <div
        style={style}
        className={cn(
          'relative isolate flex h-full w-full justify-center overflow-hidden',
          accentStyles[accent].soft,
          iconAlign === 'top' ? 'items-start pt-[5%]' : 'items-center',
          className,
        )}
      >
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(255,255,255,0.7),transparent_60%)]" />
        <img
          src={logo.src}
          srcSet={logo.srcSet}
          sizes={logoSizes}
          // a decorative clone (alt="") stays decorative
          alt={alt === '' ? '' : logo.alt}
          width={480}
          height={416}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          className={cn('relative w-auto mix-blend-multiply', iconAlign === 'top' ? 'h-[38%]' : 'h-[94%]')}
        />
      </div>
    )
  }

  return (
    <div
      role="img"
      aria-label={alt}
      style={style}
      className={cn('relative h-full w-full overflow-hidden', accentStyles[accent].gradient, className)}
    >
      {/* soft depth: concentric rings + highlight */}
      <div className="absolute -right-1/4 -top-1/3 h-[120%] w-[120%] rounded-full border border-white/15" />
      <div className="absolute -right-1/6 -top-1/6 h-[80%] w-[80%] rounded-full border border-white/20" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(255,255,255,0.35),transparent_55%)]" />
      <div className={cn('absolute inset-0 flex justify-center', iconAlign === 'top' ? 'items-start pt-[13%]' : 'items-center')}>
        <Icon name={icon} size={64} strokeWidth={1.25} className={cn(
            'h-1/3 w-1/3 text-white/90 drop-shadow-lg',
            iconAlign === 'top' ? 'max-h-14 max-w-14 md:max-h-24 md:max-w-24' : 'max-h-24 max-w-24',
          )}
        />
      </div>
    </div>
  )
}

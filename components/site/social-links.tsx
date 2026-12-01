import { SOCIAL, type SocialLink } from '@/lib/site-data'
import { cn } from '@/lib/utils'

/* lucide-react has no brand icons, so the marks are drawn inline. */

export function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true" focusable="false">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  )
}

export function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true" focusable="false">
      <path d="M24 12.07C24 5.41 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.04V9.41c0-3.02 1.8-4.7 4.54-4.7 1.31 0 2.68.24 2.68.24v2.97h-1.5c-1.5 0-1.96.93-1.96 1.89v2.26h3.33l-.53 3.5h-2.8V24C19.62 23.1 24 18.1 24 12.07Z" />
    </svg>
  )
}

export const SOCIAL_ICONS: Record<SocialLink['network'], typeof LinkedInIcon> = {
  linkedin: LinkedInIcon,
  facebook: FacebookIcon,
}

/**
 * Row of round social-profile buttons.
 * `tone="dark"` is for navy backgrounds, `tone="light"` for white or muted ones.
 */
export function SocialLinks({
  tone = 'dark',
  size = 'md',
  className,
}: {
  tone?: 'dark' | 'light'
  size?: 'sm' | 'md'
  className?: string
}) {
  return (
    <ul className={cn('flex items-center gap-2', className)}>
      {SOCIAL.map((s) => {
        const Icon = SOCIAL_ICONS[s.network]
        return (
          <li key={s.network}>
            <a
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Al-Noor Arabia on ${s.label} (opens in a new tab)`}
              title={s.label}
              className={cn(
                'inline-flex items-center justify-center rounded-full transition-colors',
                size === 'sm' ? 'size-7' : 'size-10',
                tone === 'dark'
                  ? 'bg-primary-foreground/10 text-primary-foreground hover:bg-brand-green hover:text-navy-deep'
                  : 'bg-primary text-primary-foreground hover:bg-brand-green-strong',
              )}
            >
              <Icon className={size === 'sm' ? 'size-3.5' : 'size-[18px]'} />
            </a>
          </li>
        )
      })}
    </ul>
  )
}

import { SITE } from '@/lib/site-data'

/** Lightweight SEO helpers that are safe to import from client components. */

export function absoluteUrl(path = '/') {
  return path === '/' ? SITE.url : `${SITE.url}${path}`
}

export function breadcrumbStructuredData(items: { label: string; href?: string }[], currentPath?: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((b, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: b.label,
      ...(b.href ? { item: absoluteUrl(b.href) } : currentPath ? { item: absoluteUrl(currentPath) } : {}),
    })),
  }
}

/** Serialises JSON-LD safely for an inline <script> tag. */
export function jsonLd(data: unknown) {
  return { __html: JSON.stringify(data).replace(/</g, '\\u003c') }
}

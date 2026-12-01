import { ChevronDown } from 'lucide-react'
import { SectionHeading } from '@/components/site/section-heading'
import { Reveal } from '@/components/site/reveal'
import { FAQS } from '@/lib/faq'
import { jsonLd } from '@/lib/seo-utils'

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map((f) => ({
    '@type': 'Question',
    name: f.question,
    acceptedAnswer: { '@type': 'Answer', text: f.answer },
  })),
}

export function Faq() {
  return (
    <section aria-labelledby="faq-title" className="bg-muted">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(structuredData)} />
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
        <SectionHeading
          id="faq-title"
          eyebrow="FAQ"
          title="Frequently Asked Questions"
          text="Quick answers about our consulting services, ISO certification support and how to work with us."
        />
        <Reveal className="flex flex-col gap-3">
          {FAQS.map((f) => (
            <details key={f.question} className="group rounded-xl border bg-card open:shadow-lg open:shadow-navy/5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-bold [&::-webkit-details-marker]:hidden">
                <h3 className="text-base md:text-lg">{f.question}</h3>
                <ChevronDown
                  className="size-5 shrink-0 text-brand-green-strong transition-transform group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <p className="px-5 pb-5 leading-relaxed text-muted-foreground">{f.answer}</p>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  )
}

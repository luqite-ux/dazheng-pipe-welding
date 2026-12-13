import type { CSSProperties } from 'react'

export function SectionHeading({
  eyebrow,
  title,
  description,
  as: Tag = 'h2',
  titleStyle,
  bodyStyle,
}: {
  eyebrow: string
  title: string
  description?: string
  as?: 'h1' | 'h2'
  titleStyle?: CSSProperties
  bodyStyle?: CSSProperties
}) {
  return (
    <div className="max-w-3xl">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">{eyebrow}</p>
      <Tag style={titleStyle} className="hq-typography mt-3 text-3xl font-semibold leading-tight text-primary text-balance md:text-4xl">
        {title}
      </Tag>
      {description && (
        <p style={bodyStyle} className="hq-typography mt-4 text-base leading-relaxed text-muted-foreground text-pretty">
          {description}
        </p>
      )}
    </div>
  )
}

export function PageHero({
  eyebrow,
  title,
  description,
  titleStyle,
  bodyStyle,
}: {
  eyebrow: string
  title: string
  description?: string
  titleStyle?: CSSProperties
  bodyStyle?: CSSProperties
}) {
  return (
    <section className="border-b border-border bg-background">
      <div className="mx-auto max-w-7xl px-4 py-14 md:py-20 lg:px-8">
        <SectionHeading as="h1" eyebrow={eyebrow} title={title} description={description} titleStyle={titleStyle} bodyStyle={bodyStyle} />
      </div>
    </section>
  )
}

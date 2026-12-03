interface SectionHeadingProps {
  eyebrow?: string
  title: string
  align?: 'left' | 'center'
  description?: string
}

export default function SectionHeading({ eyebrow, title, align = 'left', description }: SectionHeadingProps) {
  return (
    <div className={align === 'center' ? 'text-center' : 'text-left'}>
      {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
      <h2 className="font-display text-4xl leading-[1.1] text-bone md:text-5xl">{title}</h2>
      {description && (
        <p className={`mt-5 max-w-2xl text-[15px] leading-relaxed text-muted ${align === 'center' ? 'mx-auto' : ''}`}>
          {description}
        </p>
      )}
    </div>
  )
}

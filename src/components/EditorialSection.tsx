interface EditorialItem {
  number: string
  title: string
  body?: string
}

interface EditorialSectionProps {
  items: EditorialItem[]
}

export default function EditorialSection({ items }: EditorialSectionProps) {
  return (
    <ul className="divide-y divide-line border-t border-b border-line">
      {items.map((item) => (
        <li key={item.number} className="grid grid-cols-[56px_1fr] gap-6 py-7 md:grid-cols-[80px_220px_1fr] md:gap-10 md:py-9">
          <span className="font-mono text-sm text-muted">{item.number}</span>
          <h3 className="font-display text-2xl text-bone md:text-[26px]">{item.title}</h3>
          {item.body && <p className="col-span-2 mt-2 text-sm leading-relaxed text-muted md:col-span-1 md:mt-0">{item.body}</p>}
        </li>
      ))}
    </ul>
  )
}

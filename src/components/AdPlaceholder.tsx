interface AdPlaceholderProps {
  slot?: string
}

/**
 * Reserved slot for a future Google AdSense unit.
 * Intentionally plain and clearly labeled so it can never be mistaken
 * for navigation or a download/CTA button. Swap the contents of this
 * component for the AdSense <ins> tag once the site is approved —
 * do not place a real ad unit anywhere else in the codebase.
 */
export default function AdPlaceholder({ slot = 'default' }: AdPlaceholderProps) {
  return (
    <div
      data-ad-slot={slot}
      className="container-content my-4 flex h-[120px] items-center justify-center border border-dashed border-line text-xs uppercase tracking-widest2 text-muted/50"
    >
      Ad space (reserved)
    </div>
  )
}

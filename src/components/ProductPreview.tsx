import Button from './Button'

export default function ProductPreview() {
  return (
    <section className="border-b border-line">
      <div className="container-content grid items-center gap-14 py-24 md:grid-cols-2 md:py-32">
        <div className="order-2 md:order-1">
          <p className="eyebrow mb-5">The Guide</p>
          <h2 className="font-display text-4xl leading-[1.1] text-bone md:text-5xl">
            The Height &amp; Physique Guide
          </h2>
          <p className="mt-6 max-w-md text-[15px] leading-relaxed text-muted">
            A written guide covering genetics, nutrition, sleep, bone remodeling, posture and habit-building —
            for anyone who wants to understand their development instead of guessing at it.
          </p>
          <div className="mt-9">
            <Button to="/product">View The Guide</Button>
          </div>
        </div>

        <div className="order-1 flex justify-center md:order-2">
          {/* Replace with the real ebook cover image, e.g. /ebook-cover.jpg */}
          <div className="flex aspect-[3/4] w-full max-w-[280px] items-center justify-center border border-line bg-panel">
          <img src = "/product.png" />
          
          </div>
        </div>
      </div>
    </section>
  )
}

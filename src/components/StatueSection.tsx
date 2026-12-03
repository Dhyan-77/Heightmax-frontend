import Button from './Button'

const labels = ['Body', 'Movement', 'Posture', 'Habits']

export default function StatueSection() {
  return (
    <section className="relative min-h-screen overflow-hidden border-b border-line bg-black">

      {/* HERO IMAGE BACKGROUND */}
      <div className="absolute inset-0 z-0">
        <img
          src="/hero.png"
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover object-center"
          loading="eager"
        />

        {/* Subtle dark overlay */}
        <div className="absolute inset-0 bg-black/20" />

        {/* Soft glow */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.05)_0%,transparent_55%)]" />
      </div>


      {/* CONTENT */}
      <div className="container-content relative z-10 flex min-h-screen flex-col items-center pt-16 pb-12 md:pt-20 md:pb-16">


        {/* STATUE / LABEL AREA */}
        <div className="relative flex w-full flex-1 items-center justify-center">

          {/* DESKTOP LABELS */}
          <div className="hidden w-full max-w-6xl items-center justify-between md:flex">

            {/* LEFT LABELS */}
            <div className="relative z-20 flex flex-col gap-6">
              <StatueLabel text={labels[0]} />
              <StatueLabel text={labels[1]} />
            </div>


            {/* RIGHT LABELS */}
            <div className="relative z-20 flex flex-col gap-6">
              <StatueLabel text={labels[2]} />
              <StatueLabel text={labels[3]} />
            </div>

          </div>


          {/* MOBILE LABELS */}
          <div className="absolute bottom-4 left-0 right-0 grid grid-cols-2 gap-3 px-4 md:hidden">
            {labels.map((label) => (
              <StatueLabel key={label} text={label} />
            ))}
          </div>

        </div>


        {/* TITLE + DESCRIPTION + CTA */}
        <div className="relative bottom-3 z-20 flex flex-col items-center text-center">

          <h1 className="reveal max-w-3xl font-display text-[12vw] leading-[0.98] text-bone drop-shadow-lg sm:text-6xl md:text-7xl">
            Build the best
            <br />
            version of yourself.
          </h1>


          <p className="reveal mt-4 max-w-md text-sm leading-relaxed text-muted drop-shadow-md [animation-delay:120ms]">
            A practical approach to physical development, movement,
            posture, fitness and better habits.
          </p>


          <div className="m-4">
            <Button to="/product">
              Start Here
            </Button>
          </div>

        </div>

      </div>
    </section>
  )
}


function StatueLabel({ text }: { text: string }) {
  return (
    <div
      className="
        border border-white/20
        bg-black/20
        px-6 py-4
        text-center
        backdrop-blur-sm
        transition-all
        duration-300
        hover:border-white/40
        hover:bg-white/5
      "
    >
      <span className="eyebrow text-bone/80">
        {text}
      </span>
    </div>
  )
}
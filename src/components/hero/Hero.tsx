import { Pill } from '@phosphor-icons/react'
import Logo from '../logo/Logo'

function Hero() {
  return (
    <section className="relative isolate min-h-[calc(100vh-88px)] border-b border-cream/10">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_70%_20%,rgba(229,57,53,0.34),transparent_34%),radial-gradient(circle_at_20%_80%,rgba(82,255,224,0.12),transparent_26%)]" />
      <div className="absolute left-0 top-20 -z-10 h-72 w-72 rounded-full bg-capsule/20 blur-3xl" />
      <div className="absolute bottom-0 right-0 -z-10 h-96 w-96 rounded-full bg-cream/10 blur-3xl" />

      <div className="mx-auto grid min-h-[calc(100vh-88px)] max-w-7xl items-center gap-12 px-6 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:py-24">
        <div>
          <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-capsule/35 bg-capsule/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.22em] text-capsule">
            <Pill size={18} weight="fill" />
            Farmácia digital
          </div>

          <h1 className="max-w-3xl text-5xl font-black uppercase leading-[0.95] tracking-[-0.05em] text-cream md:text-7xl">
            Mais tecnologia. Mais praticidade. Mais cuidado.
          </h1>
        </div>

        <div className="relative mx-auto flex w-full max-w-[520px] justify-center">
          <div className="absolute inset-8 rounded-full bg-capsule/25 blur-3xl" />

          <div className="relative w-full rounded-[2rem] border border-cream/15 bg-cream p-6 text-ink shadow-soft">
            <div className="mb-6 flex items-center justify-between">
              <Logo compact />
              <span className="rounded-full bg-ink px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-cream">
                MVP 01
              </span>
            </div>

            <div className="relative overflow-hidden rounded-[1.5rem] bg-ink p-8 text-cream">
              <div className="absolute -right-16 -top-16 h-44 w-44 rounded-full bg-capsule blur-2xl" />

              <div className="relative mx-auto flex h-72 w-44 rotate-[-18deg] items-center justify-center rounded-full bg-cream p-4 shadow-glow">
                <div className="h-full w-full overflow-hidden rounded-full border-[10px] border-ink bg-ink">
                  <div className="h-1/2 bg-capsule" />
                  <div className="h-1/2 bg-cream" />
                  <div className="absolute left-1/2 top-4 h-[calc(100%-2rem)] w-2 -translate-x-1/2 rounded-full bg-ink" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
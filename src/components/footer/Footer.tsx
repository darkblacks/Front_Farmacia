import { EnvelopeSimple, InstagramLogo, MapPin, Phone } from '@phosphor-icons/react'
import Logo from '../logo/Logo'

function Footer() {
  return (
    <footer id="contato" className="border-t border-cream/10 bg-graphite">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-10 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-5 max-w-md text-sm leading-7 text-cream/65">
            Uma farmácia digital com visual moderno, comunicação direta e foco em uma experiência de compra simples, segura e eficiente.
          </p>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-bold uppercase tracking-[0.22em] text-capsule">Navegação</h3>
          <ul className="space-y-3 text-sm text-cream/70">
            <li><a className="hover:text-cream" href="#home">Home</a></li>
            <li><a className="hover:text-cream" href="#categorias">Categorias</a></li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-bold uppercase tracking-[0.22em] text-capsule">Contato</h3>
          <ul className="space-y-3 text-sm text-cream/70">
            <li className="flex items-center gap-2"><Phone size={18} /> (11) 7070-70</li>
            <li className="flex items-center gap-2"><EnvelopeSimple size={18} /> fakefarmacia@neocaps.com</li>
            <li className="flex items-center gap-2"><MapPin size={18} /> São Paulo, SP</li>
            <li className="flex items-center gap-2"><InstagramLogo size={18} /> @neocaps.pharma</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-cream/10 px-6 py-5 text-center text-xs uppercase tracking-[0.2em] text-cream/45">
        © 2026 NeoCaps Pharma — Projeto React Generation Brasil
      </div>
    </footer>
  )
}

export default Footer

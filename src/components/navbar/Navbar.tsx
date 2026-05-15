import { ShoppingCart, List, MagnifyingGlass } from '@phosphor-icons/react'
import Logo from '../logo/Logo'

function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-cream/10 bg-ink/90 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="#home" aria-label="Ir para a página inicial">
          <Logo />
        </a>

        <div className="hidden items-center gap-8 text-sm font-medium uppercase tracking-[0.18em] text-cream/75 md:flex">
          <a className="transition hover:text-capsule" href="#home">Home</a>
          <a className="transition hover:text-capsule" href="#categorias">Categorias</a>
          <a className="transition hover:text-capsule" href="#contato">Contato</a>
        </div>

        <div className="flex items-center gap-3">
          <button className="hidden rounded-full border border-cream/15 p-3 text-cream transition hover:border-capsule hover:text-capsule sm:block" aria-label="Pesquisar produto">
            <MagnifyingGlass size={20} weight="bold" />
          </button>
          <button className="rounded-full bg-capsule p-3 text-cream shadow-glow transition hover:scale-105" aria-label="Abrir carrinho">
            <ShoppingCart size={20} weight="bold" />
          </button>
          <button className="rounded-full border border-cream/15 p-3 text-cream md:hidden" aria-label="Abrir menu">
            <List size={20} weight="bold" />
          </button>
        </div>
      </nav>
    </header>
  )
}

export default Navbar

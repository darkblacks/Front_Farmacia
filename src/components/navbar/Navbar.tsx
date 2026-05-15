import { Link } from 'react-router-dom'
import { ShoppingCart } from '@phosphor-icons/react'
import Logo from '../logo/Logo'
import StoreComingSoon from './StoreComingSoon'
import NavTooltip from './NavTooltip'

function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-cream/10 bg-ink/85 backdrop-blur-xl">
      <nav className="mx-auto flex h-[88px] max-w-7xl items-center justify-between px-6">
        <Link to="/" aria-label="Ir para a página inicial">
          <Logo />
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          <NavTooltip
            title="Página inicial"
            description="Volte para a apresentação principal da farmácia digital."
          >
            <Link
              to="/"
              className="text-sm font-bold uppercase tracking-[0.18em] text-cream/70 transition hover:text-capsule"
            >
              Home
            </Link>
          </NavTooltip>

          <NavTooltip
            title="Categorias"
            description="Edite as categorias dos produtos."
          >
            <Link
              to="/categorias"
              className="text-sm font-bold uppercase tracking-[0.18em] text-cream/70 transition hover:text-capsule"
            >
              Categorias
            </Link>
          </NavTooltip>

          <NavTooltip
            title="Produtos"
            description="Gerencie os produtos da farmácia futuramente."
          >
            <span className="cursor-not-allowed text-sm font-bold uppercase tracking-[0.18em] text-cream/35 transition hover:text-capsule">
              Produtos
            </span>
          </NavTooltip>
        </div>

        <div className="relative">
          <StoreComingSoon>
            <button
              type="button"
              aria-label="Abrir loja"
              className="group flex h-12 w-12 items-center justify-center rounded-full border border-capsule/40 bg-capsule/10 text-capsule transition hover:scale-110 hover:bg-capsule hover:text-cream hover:shadow-glow"
            >
              <ShoppingCart
                size={25}
                weight="bold"
                className="transition group-hover:rotate-[-6deg]"
              />
            </button>
          </StoreComingSoon>
        </div>
      </nav>
    </header>
  )
}

export default Navbar
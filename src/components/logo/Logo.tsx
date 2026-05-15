type LogoProps = {
  compact?: boolean
}

function Logo({ compact = false }: LogoProps) {
  return (
    <div className="flex items-center gap-3">
      <div className="relative flex h-12 w-12 items-center justify-center rounded-full border border-capsule/50 bg-cream shadow-glow">
        <svg
          viewBox="0 0 100 100"
          role="img"
          aria-label="Logo NeoCaps Pharma"
          className="h-10 w-10"
        >
          <circle cx="50" cy="50" r="44" fill="#F7F0DF" />
          <path
            d="M25 50C25 37.85 34.85 28 47 28H53C65.15 28 75 37.85 75 50C75 62.15 65.15 72 53 72H47C34.85 72 25 62.15 25 50Z"
            fill="#111014"
          />
          <path
            d="M50 28H53C65.15 28 75 37.85 75 50C75 62.15 65.15 72 53 72H50V28Z"
            fill="#E53935"
          />
          <path d="M50 31V69" stroke="#F7F0DF" strokeWidth="5" strokeLinecap="round" />
          <path d="M34 43H45" stroke="#F7F0DF" strokeWidth="4" strokeLinecap="round" />
          <path d="M34 57H45" stroke="#F7F0DF" strokeWidth="4" strokeLinecap="round" />
        </svg>
      </div>

      {!compact && (
        <div className="leading-none">
          <strong className="block text-lg tracking-[0.22em] text-cream">NEOCAPS</strong>
          <span className="text-xs uppercase tracking-[0.34em] text-capsule">Pharma</span>
        </div>
      )}
    </div>
  )
}

export default Logo

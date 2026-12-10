type Props = {
  theme: 'dark' | 'light'
  onToggleTheme: () => void
}

const LINKS = [
  { href: '#agenda', label: 'Agenda' },
  { href: '#entregas', label: 'Entregas' },
  { href: '#riesgo', label: 'Riesgo' },
  { href: '#aporte', label: 'Aporte' },
]

export default function Header({ theme, onToggleTheme }: Props) {
  return (
    <header className="sticky top-0 z-10 border-b border-[#ffffff22] bg-brand-navy text-[#ffffff] shadow-lg">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-8">
        <a href="#top" className="flex items-center gap-3">
          <img
            src="/logo.png"
            alt="Logo de SyncStudy"
            className="h-12 w-12 rounded-lg object-contain"
          />
          <span className="text-xl font-bold">SyncStudy</span>
        </a>

        <nav className="hidden gap-6 text-sm sm:flex">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="text-[#cbd5e1] hover:text-[#4ade80]">
              {l.label}
            </a>
          ))}
        </nav>

        <button
          onClick={onToggleTheme}
          className="rounded bg-[#ffffff1a] px-3 py-1.5 text-sm hover:bg-[#ffffff33]"
        >
          {theme === 'dark' ? 'Modo claro' : 'Modo oscuro'}
        </button>
      </div>
      
      <nav className="flex gap-5 overflow-x-auto px-4 pb-3 text-sm sm:hidden">
        {LINKS.map((l) => (
          <a key={l.href} href={l.href} className="whitespace-nowrap text-[#cbd5e1] hover:text-[#4ade80]">
            {l.label}
          </a>
        ))}
      </nav>
    </header>
  )
}

import { useState, useEffect } from "react"

interface FooterSectionProps {
  onNavigate: (href: string, tabName: string) => void
}

export function FooterSection({ onNavigate }: FooterSectionProps) {
  const [timeString, setTimeString] = useState<string>("")

  useEffect(() => {
    const updateTime = () => {
      const now = new Date()
      const formatted = now.toLocaleTimeString("es-PE", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
        timeZone: "America/Lima",
      })
      setTimeString(`${formatted} PET`)
    }

    updateTime()
    const timer = setInterval(updateTime, 1000)
    return () => clearInterval(timer)
  }, [])

  return (
    <footer data-theme="dark" className="bg-[#0D0D0E] text-white/70 px-6 sm:px-12 md:px-16 pt-20 pb-12 border-t border-white/10 relative z-10">
      <div className="max-w-6xl mx-auto space-y-16">

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-xs font-mono">
          <div>
            <p className="uppercase text-white/40 mb-3">Contacto</p>
            <div className="flex flex-col items-start gap-1 text-white/80">
              <a href="mailto:contactorogeris@gmail.com" className="link-underline inline-block hover:text-white transition-colors truncate">
                contactorogeris@gmail.com
              </a>
              <a href="https://linkedin.com/in/roger-infa-sanchez" target="_blank" rel="noreferrer" className="link-underline inline-block hover:text-white transition-colors">
                LinkedIn /roger-infa-sanchez ↗
              </a>
              <a href="https://github.com/rogerinfas" target="_blank" rel="noreferrer" className="link-underline inline-block hover:text-white transition-colors">
                GitHub @rogerinfas ↗
              </a>
            </div>
          </div>

          <div>
            <p className="uppercase text-white/40 mb-3">Navegación</p>
            <div className="flex flex-col items-start gap-1 text-white/80">
              <button onClick={() => onNavigate("#home", "Inicio")} className="link-underline inline-block hover:text-white cursor-pointer">INICIO</button>
              <button onClick={() => onNavigate("#work", "Proyectos")} className="link-underline inline-block hover:text-white cursor-pointer">PROYECTOS</button>
              <button onClick={() => onNavigate("#studio", "Sobre mí")} className="link-underline inline-block hover:text-white cursor-pointer">SOBRE MÍ</button>
              <button onClick={() => onNavigate("#valor", "Valor")} className="link-underline inline-block hover:text-white cursor-pointer">VALOR</button>
              <button onClick={() => onNavigate("#contact", "Contacto")} className="link-underline inline-block hover:text-white cursor-pointer">CONTACTO</button>
            </div>
          </div>

          <div>
            <p className="uppercase text-white/40 mb-3">Ubicación y Hora</p>
            <div className="space-y-1 text-white/80">
              <p>Software Engineer · Backend &amp; Full-Stack</p>
              <p className="text-white font-semibold">{timeString || "--:--:-- PET"}</p>
              <p className="text-white/50">Arequipa, Perú · Remoto / Híbrido / Presencial</p>
            </div>
          </div>

          <div>
            <p className="uppercase text-white/40 mb-3">Derechos</p>
            <div className="space-y-1 text-white/80">
              <p>© {new Date().getFullYear()} Roger Infa Sánchez</p>
              <p>Desarrollado con Astro y Tailwind</p>
            </div>
          </div>
        </div>

      </div>
    </footer>
  )
}

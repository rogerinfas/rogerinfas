import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Copy, KeyRound, Maximize2, X } from "lucide-react"
import { toast } from "sonner"
import { projects, projectCategories, type Project, type ProjectCategory } from "@/lib/data"
import { Reveal } from "@/components/Reveal"

interface FeaturedProjectsSectionProps {
  selectedProjectId?: string | null
}

type Filter = "all" | ProjectCategory

const EASE = "cubic-bezier(0.16,1,0.3,1)"
const pad = (n: number) => String(n).padStart(2, "0")

function frameLabel(p: Project) {
  if (p.liveUrl) return new URL(p.liveUrl).host
  if (p.githubUrl) return p.githubUrl.replace("https://", "")
  return `${p.id} · repositorio privado`
}

function GithubIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={`fill-current ${className}`} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  )
}

function CopyField({ label, value }: { label: string; value: string }) {
  const [copied, setCopied] = useState(false)

  const copy = async (e: React.MouseEvent) => {
    e.stopPropagation()
    try {
      await navigator.clipboard.writeText(value)
      setCopied(true)
      toast.success(`${label} copiado`)
      window.setTimeout(() => setCopied(false), 1600)
    } catch {
      toast.error("No se pudo copiar")
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="flex min-w-0 items-center justify-between gap-2 rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-left font-mono transition-colors duration-200 hover:border-white/25 hover:bg-white/[0.08] cursor-pointer"
      aria-label={`Copiar ${label.toLowerCase()}`}
    >
      <span className="min-w-0">
        <span className="block text-[9px] uppercase tracking-wider text-white/40">{label}</span>
        <span className="block truncate text-[11px] text-white/90">{value}</span>
      </span>
      {copied ? (
        <Check className="size-3 shrink-0 text-[#E54838]" aria-hidden="true" />
      ) : (
        <Copy className="size-3 shrink-0 text-white/40" aria-hidden="true" />
      )}
    </button>
  )
}

function StatusChip({ project }: { project: Project }) {
  const live = Boolean(project.liveUrl)
  const label = live ? "Demo en vivo" : project.githubUrl ? "Código abierto" : "Repositorio privado"
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-white/70">
      <span
        aria-hidden="true"
        className={`size-1.5 rounded-full ${live ? "bg-[#E54838]" : "bg-white/40"}`}
        style={live ? { animation: "servicesDot 1.15s ease-in-out infinite" } : undefined}
      />
      {label}
    </span>
  )
}

export function FeaturedProjectsSection({ selectedProjectId }: FeaturedProjectsSectionProps) {
  const [filter, setFilter] = useState<Filter>("all")
  const [activeId, setActiveId] = useState<string>(projects[0].id)
  const [shotIndex, setShotIndex] = useState(0)
  const [lightbox, setLightbox] = useState<Project | null>(null)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const [reducedMotion, setReducedMotion] = useState(false)
  const stripRef = useRef<HTMLDivElement | null>(null)
  const touchX = useRef<number | null>(null)

  const list = useMemo(
    () => (filter === "all" ? projects : projects.filter((p) => p.category === filter)),
    [filter]
  )
  const index = Math.max(0, list.findIndex((p) => p.id === activeId))
  const active = list[index] ?? list[0]
  const shots = useMemo(
    () => (active.gallery?.length ? active.gallery : [{ src: active.posterImage, caption: "Vista principal" }]),
    [active]
  )
  const currentShot = shots[shotIndex] ?? shots[0]

  useEffect(() => {
    setShotIndex(0)
  }, [active.id])

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    setReducedMotion(mq.matches)
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches)
    mq.addEventListener("change", onChange)
    return () => mq.removeEventListener("change", onChange)
  }, [])

  // Si el usuario llegó desde "VER PROYECTO" en el Hero, abrir ese proyecto
  useEffect(() => {
    if (!selectedProjectId) return
    setFilter("all")
    setActiveId(selectedProjectId)
  }, [selectedProjectId])

  // Si el filtro deja fuera al proyecto activo, saltar al primero de la lista
  useEffect(() => {
    if (!list.some((p) => p.id === activeId)) setActiveId(list[0].id)
  }, [list, activeId])

  const go = useCallback(
    (dir: 1 | -1) => {
      const next = list[(index + dir + list.length) % list.length]
      setActiveId(next.id)
    },
    [list, index]
  )

  // Mantener visible la miniatura activa en el filmstrip (móvil)
  useEffect(() => {
    const strip = stripRef.current
    if (!strip) return
    const el = strip.querySelector<HTMLElement>(`[data-id="${active.id}"]`)
    if (!el) return
    const left = el.offsetLeft - strip.clientWidth / 2 + el.clientWidth / 2
    strip.scrollTo({ left, behavior: reducedMotion ? "auto" : "smooth" })
  }, [active.id, reducedMotion])

  // Lightbox: Escape cierra, flechas navegan, bloquea scroll del fondo
  useEffect(() => {
    if (!lightbox) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null)
    }
    document.body.style.overflow = "hidden"
    window.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = ""
      window.removeEventListener("keydown", onKey)
    }
  }, [lightbox])

  const onStageMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion) return
    const r = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width - 0.5
    const py = (e.clientY - r.top) / r.height - 0.5
    setTilt({ x: -py * 5, y: px * 7 })
  }

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (lightbox) return
    if (e.key === "ArrowRight") {
      e.preventDefault()
      go(1)
    } else if (e.key === "ArrowLeft") {
      e.preventDefault()
      go(-1)
    }
  }

  const filters: { id: Filter; label: string }[] = [{ id: "all", label: "Todos" }, ...projectCategories]

  return (
    <section
      id="work"
      data-theme="dark"
      aria-labelledby="work-title"
      onKeyDown={onKeyDown}
      className="relative overflow-hidden bg-[#0D0D0E] px-6 py-20 text-white sm:px-12 md:px-16 md:py-24"
    >
      {/* Glow ambiental muy sutil detrás del escenario */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-10%] top-1/3 size-[620px] rounded-full bg-[#E54838]/[0.07] blur-[140px]"
      />

      <div className="relative mx-auto max-w-6xl">
        {/* Cabecera: título a la izquierda, filtros + navegación a la derecha */}
        <div className="mb-10 flex flex-col gap-6 border-b border-white/10 pb-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal variant="left">
            <p className="mb-2 flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-white/50">
              <span className="inline-block size-1.5 rounded-full bg-[#E54838]" aria-hidden="true" />
              Proyectos seleccionados
            </p>
            <h3 id="work-title" className="text-3xl font-heading font-semibold tracking-tight sm:text-4xl lg:text-5xl">
              Arquitectura empresarial y código real
            </h3>
          </Reveal>

          <Reveal delay={100} variant="right" className="flex flex-wrap items-center gap-3">
            <div role="tablist" aria-label="Filtrar proyectos" className="inline-flex rounded-full border border-white/10 bg-white/[0.03] p-1">
              {filters.map((f) => (
                <button
                  key={f.id}
                  role="tab"
                  aria-selected={filter === f.id}
                  onClick={() => setFilter(f.id)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium tracking-tight transition-all duration-300 cursor-pointer ${
                    filter === f.id ? "bg-white text-black" : "text-white/55 hover:text-white"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <span className="font-mono text-xs tabular-nums text-white/45" aria-live="polite">
                <span className="text-white">{pad(index + 1)}</span> / {pad(list.length)}
              </span>
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Proyecto anterior"
                className="flex size-9 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-white hover:bg-white hover:text-black cursor-pointer"
              >
                <ArrowLeft className="size-4" />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Proyecto siguiente"
                className="flex size-9 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-white hover:bg-white hover:text-black cursor-pointer"
              >
                <ArrowRight className="size-4" />
              </button>
            </div>
          </Reveal>
        </div>

        {/* Escenario principal */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Info del proyecto */}
          <div className="relative lg:col-span-5 lg:min-h-[450px]">
            <div
              key={active.id}
              className="flex h-full flex-col justify-between"
              style={{ animation: reducedMotion ? undefined : `stageText 600ms ${EASE}` }}
            >
              <div>
                <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-white/45">
                  <span>{active.year}</span>
                  <span aria-hidden="true" className="h-px w-6 bg-white/20" />
                  <span>{active.context}</span>
                </div>

                <div className="relative mt-6">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -left-1 -top-12 select-none font-heading text-[128px] font-semibold leading-none text-transparent"
                    style={{ WebkitTextStroke: "1px rgba(255,255,255,0.12)" }}
                  >
                    {pad(index + 1)}
                  </span>
                  <h4 className="relative font-heading text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
                    {active.title}
                  </h4>
                </div>

                <p className="mt-3 text-base font-light text-white/75 sm:text-lg">{active.subtitle}</p>

                <p className="mt-3.5 line-clamp-3 text-sm font-light leading-relaxed text-white/60">
                  {active.description}
                </p>

                {active.tags && (
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {active.tags.slice(0, 7).map((tag) => (
                      <span
                        key={tag}
                        className="rounded border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[11px] text-white/65"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="mt-6 space-y-3">
                {active.demoCredentials && (
                  <div className="space-y-1.5">
                    <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[#FF6B5B]">
                      <KeyRound className="size-3" aria-hidden="true" />
                      Acceso de prueba
                    </p>
                    <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-[1.55fr_1fr]">
                      <CopyField
                        label={active.demoCredentials.username ? "Usuario" : "Correo"}
                        value={active.demoCredentials.username ?? active.demoCredentials.email ?? ""}
                      />
                      <CopyField label="Clave" value={active.demoCredentials.password} />
                    </div>
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-2.5">
                  {active.liveUrl && (
                    <a
                      href={active.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex min-h-[42px] items-center gap-2 rounded-full bg-white px-5 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-black transition-colors hover:bg-[#E54838] hover:text-white"
                    >
                      Abrir demo
                      <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                    </a>
                  )}
                  {active.githubUrl && (
                    <a
                      href={active.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-white/20 px-5 py-2 font-mono text-xs font-medium uppercase tracking-wider text-white transition-colors hover:border-white hover:bg-white/10"
                    >
                      <GithubIcon className="size-3.5" />
                      Código
                    </a>
                  )}
                  {!active.liveUrl && !active.githubUrl && (
                    <a
                      href={`mailto:contactorogeris@gmail.com?subject=Consulta%20sobre%20${encodeURIComponent(active.title)}`}
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-white/20 px-5 py-2 font-mono text-xs font-medium uppercase tracking-wider text-white transition-colors hover:border-white hover:bg-white/10"
                    >
                      Solicitar demo guiada
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </a>
                  )}
                  <StatusChip project={active} />
                </div>
              </div>
            </div>
          </div>

          {/* Captura con marco de navegador + tilt 3D */}
          <div className="order-first lg:order-none lg:col-span-7">
            <div
              onMouseMove={onStageMove}
              onMouseLeave={() => setTilt({ x: 0, y: 0 })}
              onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
              onTouchEnd={(e) => {
                if (touchX.current === null) return
                const dx = e.changedTouches[0].clientX - touchX.current
                if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1)
                touchX.current = null
              }}
              style={{ perspective: "1400px" }}
            >
              <div
                className="group/stage overflow-hidden rounded-2xl border border-white/15 bg-[#141415] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)]"
                style={{
                  transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
                  transition: `transform 500ms ${EASE}`,
                  transformStyle: "preserve-3d",
                }}
              >
                <div className="flex items-center gap-3 border-b border-white/10 bg-white/[0.03] px-4 py-2.5">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="size-2.5 rounded-full bg-white/20" />
                    <span className="size-2.5 rounded-full bg-white/20" />
                    <span className="size-2.5 rounded-full bg-white/20" />
                  </div>
                  <span className="mx-auto max-w-[70%] truncate rounded-md bg-white/[0.05] px-3 py-0.5 font-mono text-[10px] text-white/45">
                    {frameLabel(active)}
                  </span>
                  <button
                    type="button"
                    onClick={() => setLightbox(active)}
                    aria-label={`Ampliar captura de ${active.title}`}
                    className="flex items-center gap-1 font-mono text-[10px] text-white/40 transition-colors hover:text-white cursor-pointer"
                  >
                    <Maximize2 className="size-3" />
                    <span className="hidden sm:inline">Ampliar</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setLightbox(active)}
                  className="relative block aspect-[16/10] w-full cursor-zoom-in overflow-hidden bg-black"
                  aria-label={`Ver ${active.title} (${currentShot.caption}) en pantalla completa`}
                >
                  <img
                    key={`${active.id}-${currentShot.src}`}
                    src={currentShot.src}
                    alt={`Captura real de ${active.title} — ${currentShot.caption}`}
                    className="h-full w-full object-cover object-top transition-transform duration-700 group-hover/stage:scale-[1.02]"
                    style={{ animation: reducedMotion ? undefined : `stageReveal 700ms ${EASE}` }}
                  />
                  <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover/stage:opacity-100" />
                </button>

                {shots.length > 1 && (
                  <div className="flex items-center justify-between gap-2 border-t border-white/10 bg-[#111112] px-3 py-2">
                    <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto" role="tablist" aria-label={`Vistas de ${active.title}`}>
                      {shots.map((shot, sIdx) => {
                        const isCurrent = sIdx === shotIndex
                        return (
                          <button
                            key={shot.src}
                            type="button"
                            role="tab"
                            aria-selected={isCurrent}
                            onClick={() => setShotIndex(sIdx)}
                            className={`shrink-0 rounded-full px-2.5 py-1 font-mono text-[10px] tracking-wide transition-all cursor-pointer ${
                              isCurrent
                                ? "bg-white text-black font-semibold"
                                : "border border-white/10 bg-white/[0.03] text-white/60 hover:border-white/25 hover:text-white"
                            }`}
                          >
                            {shot.caption}
                          </button>
                        )
                      })}
                    </div>
                    <span className="shrink-0 font-mono text-[10px] tabular-nums text-white/40">
                      {shotIndex + 1}/{shots.length}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Filmstrip / índice de proyectos */}
        <div
          ref={stripRef}
          role="tablist"
          aria-label="Elegir proyecto"
          className={`no-scrollbar relative mt-12 flex snap-x gap-3 overflow-x-auto pt-3 lg:grid lg:overflow-visible ${
            list.length > 6 ? "lg:grid-cols-9" : list.length > 3 ? "lg:grid-cols-6" : "lg:grid-cols-3 lg:max-w-xl"
          }`}
        >
          {list.map((p, i) => {
            const isActive = p.id === active.id
            return (
              <button
                key={p.id}
                data-id={p.id}
                role="tab"
                aria-selected={isActive}
                aria-label={`${p.title}: ${p.subtitle}`}
                onClick={() => setActiveId(p.id)}
                className="group relative w-[148px] shrink-0 snap-start text-left cursor-pointer lg:w-auto"
              >
                <span
                  aria-hidden="true"
                  className={`absolute -top-3 left-0 h-[2px] bg-[#E54838] transition-all duration-500 ${isActive ? "w-full" : "w-0"}`}
                />
                <div
                  className={`relative aspect-[16/10] overflow-hidden rounded-lg border transition-colors duration-300 ${
                    isActive ? "border-white/60" : "border-white/10 group-hover:border-white/30"
                  }`}
                >
                  <img
                    src={p.posterImage}
                    alt=""
                    loading="lazy"
                    className={`h-full w-full object-cover object-top transition-all duration-500 ${
                      isActive ? "opacity-100" : "opacity-35 grayscale group-hover:opacity-80 group-hover:grayscale-0"
                    }`}
                  />
                </div>
                <div className="mt-2 flex items-baseline gap-1.5">
                  <span className="font-mono text-[10px] text-white/35">{pad(i + 1)}</span>
                  <span
                    className={`truncate text-xs font-medium transition-colors ${
                      isActive ? "text-white" : "text-white/45 group-hover:text-white/80"
                    }`}
                  >
                    {p.title}
                  </span>
                </div>
              </button>
            )
          })}
        </div>

        <p className="mt-6 hidden font-mono text-[11px] text-white/30 lg:block">
          Usa ← → para navegar · clic en la captura para verla completa
        </p>
      </div>

      {/* Lightbox / vista de caso */}
      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Captura en tamaño completo de ${lightbox.title}`}
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md sm:p-8"
          style={{ animation: "fadeIn 200ms ease-out" }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-white/20 bg-[#121214] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-5 py-3">
              <div className="flex min-w-0 items-center gap-3">
                <span className="font-heading text-base font-semibold text-white">{lightbox.title}</span>
                <span className="hidden truncate font-mono text-xs text-white/40 sm:inline">· {lightbox.subtitle}</span>
              </div>
              <div className="flex items-center gap-3">
                {lightbox.liveUrl && (
                  <a
                    href={lightbox.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded bg-white/10 px-3 py-1 font-mono text-xs text-white transition-colors hover:bg-white/20"
                  >
                    Abrir demo <ArrowUpRight className="size-3" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setLightbox(null)}
                  className="flex size-8 items-center justify-center rounded-full bg-white/10 text-white/70 transition-colors hover:bg-white/20 hover:text-white cursor-pointer"
                  aria-label="Cerrar vista grande"
                >
                  <X className="size-4" />
                </button>
              </div>
            </div>

            <div className="flex flex-col items-center justify-center gap-3 overflow-auto bg-black/50 p-2 sm:p-4">
              <img
                src={(lightbox.gallery?.[shotIndex] ?? { src: lightbox.posterImage }).src}
                alt={`Captura completa de ${lightbox.title}`}
                className="max-h-[60vh] w-auto rounded-lg object-contain shadow-xl"
              />
              {lightbox.gallery && lightbox.gallery.length > 1 && (
                <div className="flex flex-wrap items-center justify-center gap-2">
                  {lightbox.gallery.map((shot, sIdx) => (
                    <button
                      key={shot.src}
                      type="button"
                      onClick={() => setShotIndex(sIdx)}
                      className={`rounded-full px-3 py-1 font-mono text-[11px] transition-all cursor-pointer ${
                        sIdx === shotIndex
                          ? "bg-white text-black font-semibold"
                          : "border border-white/15 bg-white/[0.04] text-white/65 hover:border-white/35 hover:text-white"
                      }`}
                    >
                      {shot.caption}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="grid gap-4 border-t border-white/10 bg-white/[0.02] px-5 py-4 md:grid-cols-12">
              <p className="text-sm font-light leading-relaxed text-white/70 md:col-span-8">{lightbox.description}</p>
              <div className="flex flex-wrap content-start gap-1.5 md:col-span-4 md:justify-end">
                {lightbox.tags?.map((tag) => (
                  <span key={tag} className="rounded border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[11px] text-white/65">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

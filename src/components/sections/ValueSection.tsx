import { useState } from "react"
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react"
import { Reveal } from "@/components/Reveal"

interface ProcessStep {
  number: string
  phase: string
  title: string
  summary: string
  deliverables: string[]
  outcome: string
}

interface SkillCard {
  number: string
  title: string
  summary: string
  tags: string[]
  featured?: boolean
}

const steps: ProcessStep[] = [
  {
    number: "01",
    phase: "Descubrimiento",
    title: "Entiendo el problema real",
    summary:
      "Antes de escribir código, mapeo el flujo operativo actual, cuellos de botella, reglas fiscales o de negocio y prioridades técnicas para no construir sobre supuestos.",
    deliverables: [
      "Alcance y prioridades por impacto",
      "Mapa de procesos y reglas de dominio",
      "Criterios medibles de éxito",
    ],
    outcome: "Claridad técnica y de negocio desde el día uno.",
  },
  {
    number: "02",
    phase: "Arquitectura",
    title: "Diseño una base preparada para crecer",
    summary:
      "Modelo la base de datos relacional, los límites entre módulos y los contratos de API pensando en mantenibilidad, trazabilidad y rendimiento real en producción.",
    deliverables: [
      "Modelado PostgreSQL (esquemas, índices y migraciones)",
      "Clean Architecture, DDD / CQRS y control RBAC",
      "Contratos OpenAPI y plan de integraciones",
    ],
    outcome: "Menos deuda técnica y módulos fáciles de extender.",
  },
  {
    number: "03",
    phase: "Construcción",
    title: "Construyo, integro y valido por etapas",
    summary:
      "Desarrollo entregas incrementales de punta a punta —backend, frontend e integraciones críticas— validando cada flujo clave con pruebas automatizadas.",
    deliverables: [
      "APIs en .NET, NestJS, Spring Boot o FastAPI",
      "Interfaces operativas en Angular, React o Next.js",
      "Pruebas (Jest / PyTest) e integraciones SUNAT / webhooks",
    ],
    outcome: "Avances visibles y verificables cada semana.",
  },
  {
    number: "04",
    phase: "Operación",
    title: "Despliego, documento y acompaño",
    summary:
      "Entrego el sistema contenerizado, con pipelines reproducibles y documentación clara para que el equipo pueda operarlo, escalarlo y mantenerlo sin fricción.",
    deliverables: [
      "Docker, CI/CD (GitHub Actions) y entornos reproducibles",
      "Documentación técnica y guías de operación",
      "Ajuste fino de consultas y métricas reales",
    ],
    outcome: "Software listo para producción, sin dependencias ocultas.",
  },
]

const skillCards: SkillCard[] = [
  {
    number: "01",
    title: "Arquitectura Backend Empresarial",
    summary:
      "Diseño e implementación de APIs modulares, ERPs y servicios de alta confiabilidad bajo Clean Architecture, DDD, CQRS y patrón Outbox.",
    tags: [".NET / C#", "Entity Framework", "Node.js", "NestJS", "Java 21", "Spring Boot", "FastAPI"],
    featured: true,
  },
  {
    number: "02",
    title: "Frontend Full-Stack & PWA",
    summary:
      "Aplicaciones web responsivas, paneles operativos complejos y PWAs con soporte offline enfocadas en velocidad de uso diario.",
    tags: ["Angular 19", "React", "Next.js", "Vue.js", "TypeScript", "Tailwind CSS"],
  },
  {
    number: "03",
    title: "ERPs, Odoo & Facturación SUNAT",
    summary:
      "Módulos a medida en Odoo, automatización CLI vía XML-RPC, emisión fiscal XML/CDR SUNAT y sincronización con e-commerce.",
    tags: ["Odoo ERP", "Python", "XML-RPC", "SUNAT XML/CDR", "Shopify API", "Webhooks"],
  },
  {
    number: "04",
    title: "Datos, Cloud & Edge DevOps",
    summary:
      "Esquemas PostgreSQL multiesquema, migraciones versionadas, contenedores y despliegues automatizados en la nube y el Edge.",
    tags: ["PostgreSQL", "Prisma", "Flyway", "Docker", "Cloudflare Workers", "GitHub Actions", "Linux"],
  },
  {
    number: "05",
    title: "IA Aplicada, Visión & Tiempo Real",
    summary:
      "Asistentes conversacionales con LLMs, detección en vivo con visión artificial y telemetría bidireccional de baja latencia.",
    tags: ["Google Gemini AI", "Ultralytics YOLO", "OpenCV", "WebSockets", "SignalR", "ESP32"],
  },
]

const outcomes = [
  {
    before: "Excel, WhatsApp y procesos manuales.",
    after: "ERPs, reservas y facturación SUNAT centralizados.",
  },
  {
    before: "Datos duplicados y consultas lentas.",
    after: "APIs modulares y PostgreSQL listos para escalar.",
  },
  {
    before: "Pantallas internas que el equipo evita.",
    after: "Interfaces PWA rápidas que el equipo sí usa.",
  },
]

type Tab = "steps" | "skills"
const EASE = "cubic-bezier(0.16,1,0.3,1)"

interface ValueSectionProps {
  onContactClick?: () => void
}

export function ValueSection({ onContactClick }: ValueSectionProps) {
  const [tab, setTab] = useState<Tab>("steps")
  const [activeStepIdx, setActiveStepIdx] = useState(0)

  const activeStep = steps[activeStepIdx] ?? steps[0]

  const goStep = (dir: 1 | -1) => {
    setActiveStepIdx((prev) => (prev + dir + steps.length) % steps.length)
  }

  return (
    <section id="valor" className="relative bg-[#F4F4F0] px-6 py-20 text-black sm:px-12 md:px-16 md:py-24">
      <div className="relative mx-auto max-w-6xl space-y-10">
        {/* Cabecera editorial + selector de pestaña */}
        <div className="flex flex-col gap-6 border-b border-black/15 pb-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal className="max-w-2xl" variant="left">
            <p className="mb-3 flex items-center gap-2 text-xs font-mono uppercase tracking-[0.25em] text-black/60">
              <span
                className="inline-block size-1.5 rounded-full bg-[#C23A2A]"
                style={{ animation: "servicesDot 1.15s ease-in-out infinite" }}
              />
              Valor · Metodología &amp; Stack
            </p>
            <h2 className="text-4xl font-heading font-semibold leading-[1.06] tracking-tight sm:text-5xl lg:text-6xl text-balance">
              Cómo trabajo y dónde{" "}
              <span className="font-serif font-light italic text-black/55">aporto valor.</span>
            </h2>
          </Reveal>

          <Reveal delay={100} variant="right" className="flex flex-col items-start gap-4 lg:items-end">
            <p className="max-w-sm text-sm font-light leading-relaxed text-black/65 lg:text-right sm:text-base">
              Del problema operativo al sistema en producción, sin humo ni sobreingeniería.
            </p>
            <div
              role="tablist"
              aria-label="Valor"
              className="inline-flex rounded-full border border-black/15 bg-[#EAE8E1] p-1"
            >
              {(
                [
                  { id: "steps", label: "Cómo trabajo" },
                  { id: "skills", label: "Habilidades & Stack" },
                ] as { id: Tab; label: string }[]
              ).map((t) => (
                <button
                  key={t.id}
                  role="tab"
                  aria-selected={tab === t.id}
                  aria-controls={`valor-panel-${t.id}`}
                  id={`valor-tab-${t.id}`}
                  onClick={() => setTab(t.id)}
                  className={`whitespace-nowrap rounded-full px-5 py-2 text-xs font-mono uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                    tab === t.id
                      ? "bg-[#141414] text-white font-semibold shadow-sm"
                      : "text-black/60 hover:text-black"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Contenido dinámico por pestaña */}
        {tab === "steps" ? (
          <div
            key="steps"
            role="tabpanel"
            id="valor-panel-steps"
            aria-labelledby="valor-tab-steps"
            className="grid gap-6 lg:grid-cols-12 lg:items-stretch"
            style={{ animation: `fadeIn 450ms ${EASE}` }}
          >
            {/* Índice interactivo de 4 fases */}
            <div className="divide-y divide-black/12 border-y border-black/12 lg:col-span-5 flex flex-col justify-between">
              {steps.map((step, idx) => {
                const isActive = idx === activeStepIdx
                return (
                  <button
                    key={step.number}
                    type="button"
                    onClick={() => setActiveStepIdx(idx)}
                    aria-current={isActive ? "step" : undefined}
                    className={`group relative flex w-full flex-1 items-center justify-between gap-4 px-4 py-5 text-left transition-all duration-300 cursor-pointer ${
                      isActive ? "bg-[#EAE8E1]/90" : "hover:bg-black/[0.03]"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute inset-y-0 left-0 w-[3px] transition-all duration-300 ${
                        isActive ? "bg-[#C23A2A]" : "bg-transparent group-hover:bg-black/20"
                      }`}
                    />
                    <div className="flex items-baseline gap-4 min-w-0">
                      <span
                        className={`font-mono text-xs tabular-nums transition-colors ${
                          isActive ? "font-bold text-[#C23A2A]" : "text-black/40 group-hover:text-black/70"
                        }`}
                      >
                        {step.number}
                      </span>
                      <div className="min-w-0">
                        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-black/45">
                          {step.phase}
                        </p>
                        <h3
                          className={`mt-0.5 text-lg font-heading tracking-tight transition-colors ${
                            isActive ? "font-semibold text-black" : "font-medium text-black/70 group-hover:text-black"
                          }`}
                        >
                          {step.title}
                        </h3>
                      </div>
                    </div>
                    <ArrowRight
                      aria-hidden="true"
                      className={`size-4 shrink-0 transition-all duration-300 ${
                        isActive
                          ? "translate-x-0 text-[#C23A2A] opacity-100"
                          : "-translate-x-1 text-black/30 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                      }`}
                    />
                  </button>
                )
              })}
            </div>

            {/* Tarjeta oscura de especificación de la fase activa */}
            <div className="relative overflow-hidden rounded-[20px] bg-[#141414] p-7 text-white shadow-xl sm:p-10 lg:col-span-7 flex flex-col justify-between">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-6 -top-10 select-none font-heading text-[180px] font-semibold leading-none text-transparent"
                style={{ WebkitTextStroke: "1px rgba(255,255,255,0.08)" }}
              >
                {activeStep.number}
              </div>

              <div key={activeStep.number} style={{ animation: `stageText 450ms ${EASE}` }} className="relative space-y-6">
                <div className="flex items-center justify-between gap-4">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[#FF6B5B]">
                    Fase {activeStep.number} · {activeStep.phase}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => goStep(-1)}
                      aria-label="Fase anterior"
                      className="flex size-8 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-white hover:bg-white hover:text-black cursor-pointer"
                    >
                      <ArrowLeft className="size-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => goStep(1)}
                      aria-label="Siguiente fase"
                      className="flex size-8 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-white hover:bg-white hover:text-black cursor-pointer"
                    >
                      <ArrowRight className="size-3.5" />
                    </button>
                  </div>
                </div>

                <div>
                  <h3 className="font-heading text-2xl font-semibold tracking-tight sm:text-3xl">
                    {activeStep.title}
                  </h3>
                  <p className="mt-3 max-w-xl text-sm font-light leading-relaxed text-white/70 sm:text-base">
                    {activeStep.summary}
                  </p>
                </div>

                <div className="space-y-2.5 border-t border-white/10 pt-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
                    Entregables clave
                  </p>
                  <ul className="space-y-2">
                    {activeStep.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm font-light text-white/85">
                        <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-[#E54838]/20 text-[#FF6B5B]">
                          <Check className="size-2.5 stroke-[2.5]" aria-hidden="true" />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="relative mt-8 flex flex-col gap-3 border-t border-white/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
                <p className="font-mono text-xs text-white/60">
                  <span className="text-[#FF6B5B]">→</span> {activeStep.outcome}
                </p>
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  {steps.map((s, i) => (
                    <span
                      key={s.number}
                      className={`h-1 rounded-full transition-all duration-300 ${
                        i === activeStepIdx ? "w-7 bg-[#E54838]" : "w-2 bg-white/20"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div
            key="skills"
            role="tabpanel"
            id="valor-panel-skills"
            aria-labelledby="valor-tab-skills"
            className="grid gap-4 md:grid-cols-6"
            style={{ animation: `fadeIn 450ms ${EASE}` }}
          >
            {skillCards.map((card, idx) => {
              const spanClass =
                idx === 0
                  ? "md:col-span-4 bg-[#141414] text-white border-transparent shadow-lg"
                  : idx === 1
                    ? "md:col-span-2 bg-[#EAE8E1] text-black border-black/10"
                    : "md:col-span-2 bg-white/75 text-black border-black/10"

              const isDark = Boolean(card.featured)

              return (
                <div
                  key={card.number}
                  className={`flex flex-col justify-between rounded-[20px] border p-6 transition-transform duration-300 hover:-translate-y-0.5 ${spanClass}`}
                >
                  <div>
                    <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em]">
                      <span className={isDark ? "text-[#FF6B5B]" : "text-[#C23A2A]"}>({card.number})</span>
                      {isDark && (
                        <span className="rounded-full border border-white/15 bg-white/[0.05] px-2.5 py-0.5 text-[10px] text-white/70">
                          Core Stack
                        </span>
                      )}
                    </div>
                    <h3 className="mt-3 font-heading text-xl font-semibold tracking-tight">
                      {card.title}
                    </h3>
                    <p
                      className={`mt-2 text-sm font-light leading-relaxed ${
                        isDark ? "text-white/70" : "text-black/65"
                      }`}
                    >
                      {card.summary}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-1.5 pt-4 border-t border-current/10">
                    {card.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`rounded px-2 py-0.5 font-mono text-[11px] ${
                          isDark
                            ? "border border-white/12 bg-white/[0.06] text-white/80"
                            : "border border-black/10 bg-black/[0.04] text-black/75"
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        )}

        {/* Matriz Antes → Después */}
        <div className="overflow-hidden rounded-[20px] border border-black/12 bg-[#EAE8E1]/75">
          <div className="grid divide-y divide-black/10 md:grid-cols-3 md:divide-x md:divide-y-0">
            {outcomes.map((o, index) => (
              <Reveal key={o.after} delay={index * 80} variant="up" className="p-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-black/40">
                  Antes
                </p>
                <p className="mt-1 text-sm font-light leading-relaxed text-black/50 line-through decoration-black/25">
                  {o.before}
                </p>
                <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[#C23A2A]">
                  Después
                </p>
                <p className="mt-1 text-sm font-medium leading-relaxed text-black sm:text-[15px]">
                  → {o.after}
                </p>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Barra de disponibilidad */}
        <Reveal
          className="flex flex-col gap-3 border-t border-black/12 pt-6 font-mono text-xs text-black/65 sm:flex-row sm:items-center sm:justify-between"
          delay={100}
        >
          <span className="flex items-center gap-2.5">
            <span
              className="inline-block size-2 rounded-full bg-[#C23A2A]"
              style={{ animation: "servicesDot 1.15s ease-in-out infinite" }}
            />
            Disponibilidad inmediata · Remoto / Híbrido / Presencial
          </span>
          <div className="flex flex-wrap items-center gap-4 text-black/55">
            <span>Arequipa, Perú · UTC-5 · Inglés B2</span>
            <button
              type="button"
              onClick={onContactClick}
              className="inline-flex items-center gap-1 font-semibold text-black hover:text-[#C23A2A] transition-colors cursor-pointer"
            >
              Conversemos <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

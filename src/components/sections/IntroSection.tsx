import { useReveal } from "@/hooks/use-reveal"
import { useParallax } from "@/hooks/use-parallax"
import { Reveal } from "@/components/Reveal"
import { MagneticText } from "@/components/MagneticText"

export function IntroSection() {
  const { ref: headlineRef, isVisible: headlineVisible } = useReveal<HTMLHeadingElement>(0.4)
  const parallaxRef = useParallax<HTMLDivElement>((y) => (y - 500) * 0.12)

  return (
    <section id="studio" className="relative bg-[#F4F4F0] text-black px-6 sm:px-12 md:px-16 py-20 md:py-24 overflow-hidden">

      {/* Subtle Parallax Global Background Layer */}
      <div
        ref={parallaxRef}
        className="absolute inset-0 opacity-[0.06] pointer-events-none will-change-transform scale-110"
      >
        <img
          src="/images/bg_global.webp"
          alt=""
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Cabecera editorial a ancho completo — misma estructura que Valor y Proyectos */}
        <div className="flex flex-col gap-6 border-b border-black/15 pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-3">
            <Reveal className="flex items-center gap-2 text-xs font-mono text-black/60 uppercase tracking-[0.25em]">
              <span aria-hidden="true" className="inline-block size-1.5 rounded-full bg-[#C23A2A]" />
              <span>Introducción</span>
            </Reveal>

            <h2
              ref={headlineRef}
              className="text-3xl sm:text-5xl lg:text-[54px] font-heading font-semibold tracking-tight leading-[1.08] text-balance"
            >
              <span
                className="inline-block transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                style={{
                  transitionDelay: "0ms",
                  opacity: headlineVisible ? 1 : 0,
                  transform: headlineVisible ? "translateY(0)" : "translateY(20px)",
                  filter: headlineVisible ? "blur(0px)" : "blur(6px)",
                }}
              >
                <MagneticText as="span" radius={85} strength={0.4}>
                  Tú{" "}
                  <span
                    className="italic font-serif font-light bg-[linear-gradient(currentColor,currentColor)] bg-no-repeat bg-left-bottom text-black/45 transition-[background-size] duration-[900ms] ease-out"
                    style={{
                      backgroundSize: headlineVisible ? "100% 1px" : "0% 1px",
                      transitionDelay: "400ms",
                    }}
                  >
                    imaginas
                  </span>{" "}
                  el producto.
                </MagneticText>
              </span>
              <br />
              <span
                className="inline-block transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                style={{
                  transitionDelay: "140ms",
                  opacity: headlineVisible ? 1 : 0,
                  transform: headlineVisible ? "translateY(0)" : "translateY(20px)",
                  filter: headlineVisible ? "blur(0px)" : "blur(6px)",
                }}
              >
                <MagneticText as="span" radius={85} strength={0.4}>
                  Yo{" "}
                  <span
                    className="font-serif italic font-light bg-[linear-gradient(currentColor,currentColor)] bg-no-repeat bg-left-bottom transition-[background-size] duration-[900ms] ease-out"
                    style={{
                      backgroundSize: headlineVisible ? "100% 1px" : "0% 1px",
                      transitionDelay: "550ms",
                    }}
                  >
                    construyo
                  </span>{" "}
                  la base.
                </MagneticText>
              </span>
            </h2>
          </div>

          <Reveal delay={100} variant="right" className="flex flex-col items-start gap-2 lg:items-end lg:text-right">
            <p className="max-w-xs text-sm font-light leading-relaxed text-black/65 sm:text-base">
              Ingeniería de software con foco en arquitectura backend y producto real.
            </p>
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-black/45">
              Arequipa, Perú · UTC-5
            </span>
          </Reveal>
        </div>

        {/* Cuerpo a ancho completo: retrato compacto (3 cols) + bio y datos (9 cols) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 pt-8 items-stretch">
          <Reveal delay={80} variant="up" className="md:col-span-3 max-w-[200px] md:max-w-none">
            <figure className="group h-full flex flex-col justify-between rounded-2xl border border-black/12 bg-[#EAE8E1]/75 p-1.5 shadow-sm">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[12px] bg-[#D8D6CE]">
                <img
                  src="/images/roger-profile.webp"
                  alt="Retrato de Roger Infa Sánchez, Software Engineer"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-top saturate-[0.96] contrast-[1.03] sepia-[0.06] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                />
              </div>
              <figcaption className="flex items-center justify-between px-1.5 pt-2 pb-0.5 font-mono text-[9px] uppercase tracking-[0.16em] text-black/60">
                <span className="flex items-center gap-1 text-black/80 font-medium">
                  <span aria-hidden="true" className="inline-block size-1.5 rounded-full bg-[#C23A2A]" />
                  Roger Infa
                </span>
                <span>PE</span>
              </figcaption>
            </figure>
          </Reveal>

          <div className="md:col-span-9 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <Reveal delay={120}>
                <p className="text-lg sm:text-2xl font-normal leading-snug tracking-tight text-black/90">
                  Soy Roger Infa Sánchez, Software Engineer enfocado en arquitectura backend y sistemas empresariales (ERP/SaaS) que ordenan operaciones reales.
                </p>
              </Reveal>
              <Reveal delay={180}>
                <p className="text-base sm:text-lg font-light leading-relaxed text-black/70">
                  Construyo plataformas de extremo a extremo —desde el modelo de datos, APIs e integraciones SUNAT hasta interfaces rápidas en producción— priorizando claridad técnica, mantenibilidad y escala.
                </p>
              </Reveal>
            </div>

            <Reveal delay={240}>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-black/12 pt-5 font-mono text-xs">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-black/45">Rol</p>
                  <p className="mt-1 font-medium text-black/85">Backend &amp; Full-Stack</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-black/45">Foco</p>
                  <p className="mt-1 font-medium text-black/85">ERP · SaaS · SUNAT</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-black/45">Modalidad</p>
                  <p className="mt-1 font-medium text-black/85">Remoto · Híbrido</p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}

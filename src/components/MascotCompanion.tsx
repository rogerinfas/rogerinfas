import { useEffect, useRef, useState } from "react"
import { X } from "lucide-react"

interface MascotCompanionProps {
  hidden?: boolean
  onContactClick?: () => void
}

type SectionId = "home" | "studio" | "work" | "valor" | "contact"

interface Dialogue {
  text: string
  cta?: string
}

const SECTION_DIALOGUES: Record<SectionId, Dialogue> = {
  home: { text: "Hola." },
  studio: { text: "Backend & Full-Stack." },
  work: { text: "Usa ← → o haz clic." },
  valor: { text: "Mira el stack." },
  contact: { text: "¿Hablamos?", cta: "Escribir →" },
}

const CLICK_LINES: Dialogue[] = [
  { text: "¿Un proyecto?", cta: "Contacto →" },
  { text: "Disponible · UTC-5" },
  { text: "Hola :)" },
]

export function MascotCompanion({ hidden = false, onContactClick }: MascotCompanionProps) {
  const mountRef = useRef<HTMLDivElement | null>(null)
  const triggerHopRef = useRef<(() => void) | null>(null)
  const triggerHoverRef = useRef<((hovered: boolean) => void) | null>(null)
  const triggerCelebrateRef = useRef<(() => void) | null>(null)

  const [minimized, setMinimized] = useState(false)
  const [ready, setReady] = useState(false)
  const [isDarkBg, setIsDarkBg] = useState(true)
  const [dialogue, setDialogue] = useState<Dialogue | null>(null)
  const [clickCount, setClickCount] = useState(0)

  const hiddenRef = useRef(hidden)
  hiddenRef.current = hidden

  const dialogueTimerRef = useRef<number | null>(null)
  const lastSectionRef = useRef<SectionId | null>(null)
  const showDialogueRef = useRef<(d: Dialogue, duration?: number) => void>(() => {})

  const showDialogue = (d: Dialogue, duration = 3000) => {
    setDialogue(d)
    if (dialogueTimerRef.current) window.clearTimeout(dialogueTimerRef.current)
    dialogueTimerRef.current = window.setTimeout(() => {
      setDialogue(null)
    }, duration)
  }
  showDialogueRef.current = showDialogue

  // Detectar sección actual y tema (oscuro/claro) en la esquina inferior derecha
  useEffect(() => {
    const sectionIds: SectionId[] = ["home", "studio", "work", "valor", "contact"]
    let stopTimer: number | null = null

    const detectContext = (announce: boolean) => {
      const probeY = window.innerHeight - 90
      const darkSections = document.querySelectorAll('[data-theme="dark"]')
      let dark = false
      darkSections.forEach((sec) => {
        const rect = sec.getBoundingClientRect()
        if (rect.top <= probeY && rect.bottom >= probeY) {
          dark = true
        }
      })
      setIsDarkBg(dark)

      const midY = window.innerHeight * 0.45
      let current: SectionId = "home"
      for (const id of sectionIds) {
        const el = document.getElementById(id)
        if (!el) continue
        const rect = el.getBoundingClientRect()
        if (rect.top <= midY && rect.bottom >= midY) {
          current = id
          break
        }
      }

      if (announce && current !== lastSectionRef.current) {
        lastSectionRef.current = current
        showDialogueRef.current(SECTION_DIALOGUES[current], current === "contact" ? 4200 : 3000)
      }
    }

    const onScroll = () => {
      detectContext(false)
      if (stopTimer) window.clearTimeout(stopTimer)
      stopTimer = window.setTimeout(() => detectContext(true), 280)
    }

    detectContext(false)
    const initialTimer = window.setTimeout(() => {
      if (!lastSectionRef.current) {
        lastSectionRef.current = "home"
        showDialogueRef.current(SECTION_DIALOGUES.home, 3000)
      }
    }, 1800)

    const onCelebrateEvent = () => {
      triggerCelebrateRef.current?.()
      showDialogueRef.current({ text: "¡Enviado!" }, 3200)
    }

    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    window.addEventListener("mascot:celebrate", onCelebrateEvent)
    return () => {
      window.clearTimeout(initialTimer)
      if (stopTimer) window.clearTimeout(stopTimer)
      if (dialogueTimerRef.current) window.clearTimeout(dialogueTimerRef.current)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
      window.removeEventListener("mascot:celebrate", onCelebrateEvent)
    }
  }, [])

  // Escena Three.js cargada de forma diferida (cero impacto en LCP)
  useEffect(() => {
    if (minimized) return
    const container = mountRef.current
    if (!container) return

    let disposed = false
    let rafId = 0
    let cleanupListeners: (() => void) | null = null

    const init = async () => {
      const [THREE, { GLTFLoader }, { RoomEnvironment }] = await Promise.all([
        import("three"),
        import("three/examples/jsm/loaders/GLTFLoader.js"),
        import("three/examples/jsm/environments/RoomEnvironment.js"),
      ])

      if (disposed || !mountRef.current) return

      const width = container.clientWidth || 136
      const height = container.clientHeight || 152

      const scene = new THREE.Scene()
      const camera = new THREE.PerspectiveCamera(32, width / height, 0.1, 20)
      camera.position.set(0, 0.56, 2.35)
      camera.lookAt(0, 0.48, 0)

      const renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "low-power",
      })
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
      renderer.setSize(width, height)
      renderer.toneMapping = THREE.ACESFilmicToneMapping
      renderer.toneMappingExposure = 1.05
      renderer.outputColorSpace = THREE.SRGBColorSpace
      renderer.domElement.style.display = "block"
      renderer.domElement.style.width = "100%"
      renderer.domElement.style.height = "100%"

      container.innerHTML = ""
      container.appendChild(renderer.domElement)

      // Iluminación de estudio suave + reflejos sutiles en el visor
      const pmrem = new THREE.PMREMGenerator(renderer)
      const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
      scene.environment = envTex
      scene.environmentIntensity = 0.65

      const keyLight = new THREE.DirectionalLight(0xfffaf2, 1.45)
      keyLight.position.set(2.2, 3.2, 2.8)
      scene.add(keyLight)

      const rimLight = new THREE.DirectionalLight(0xffffff, 0.9)
      rimLight.position.set(-2.5, 2.0, -1.8)
      scene.add(rimLight)

      const fillLight = new THREE.AmbientLight(0xffffff, 0.35)
      scene.add(fillLight)

      // Sombra de contacto suave bajo los pies
      const shadowCanvas = document.createElement("canvas")
      shadowCanvas.width = 128
      shadowCanvas.height = 128
      const sCtx = shadowCanvas.getContext("2d")
      if (sCtx) {
        const grad = sCtx.createRadialGradient(64, 64, 8, 64, 64, 60)
        grad.addColorStop(0, "rgba(0, 0, 0, 0.34)")
        grad.addColorStop(0.55, "rgba(0, 0, 0, 0.14)")
        grad.addColorStop(1, "rgba(0, 0, 0, 0)")
        sCtx.fillStyle = grad
        sCtx.fillRect(0, 0, 128, 128)
      }
      const shadowTex = new THREE.CanvasTexture(shadowCanvas)
      const shadowPlane = new THREE.Mesh(
        new THREE.PlaneGeometry(0.95, 0.72),
        new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false })
      )
      shadowPlane.rotation.x = -Math.PI / 2
      shadowPlane.position.y = 0.005
      scene.add(shadowPlane)

      // Cargar modelo GLB
      const loader = new GLTFLoader()
      let root: import("three").Object3D | null = null
      let headGroup: import("three").Object3D | null = null
      let legLeft: import("three").Object3D | null = null
      let legRight: import("three").Object3D | null = null
      let eyeLeft: import("three").Mesh | null = null
      let eyeRight: import("three").Mesh | null = null
      let eyeMaterial: import("three").MeshStandardMaterial | null = null
      let baseEmissive = 3.5

      const recenterMeshOrigin = (mesh: import("three").Mesh) => {
        mesh.geometry.computeBoundingBox()
        const box = mesh.geometry.boundingBox
        if (!box) return
        const center = new THREE.Vector3()
        box.getCenter(center)
        mesh.geometry.translate(-center.x, -center.y, -center.z)
        mesh.position.add(center)
      }

      loader.load(
        "/models/emo-mascot.glb",
        (gltf) => {
          if (disposed) return
          const model = gltf.scene
          model.rotation.y = -0.22
          scene.add(model)

          root = model.getObjectByName("Robot_Root") ?? model
          headGroup = model.getObjectByName("Head_Group") ?? null
          legLeft = model.getObjectByName("Leg_Left_Group") ?? null
          legRight = model.getObjectByName("Leg_Right_Group") ?? null

          const eL = model.getObjectByName("Eye_Left")
          const eR = model.getObjectByName("Eye_Right")
          if (eL && (eL as import("three").Mesh).isMesh) {
            eyeLeft = eL as import("three").Mesh
            recenterMeshOrigin(eyeLeft)
            const mat = eyeLeft.material as import("three").MeshStandardMaterial
            if (mat && typeof mat.emissiveIntensity === "number") {
              eyeMaterial = mat
              baseEmissive = mat.emissiveIntensity || 3.5
            }
          }
          if (eR && (eR as import("three").Mesh).isMesh) {
            eyeRight = eR as import("three").Mesh
            recenterMeshOrigin(eyeRight)
          }

          setReady(true)
          renderer.render(scene, camera)
        },
        undefined,
        (err) => {
          console.error("No se pudo cargar emo-mascot.glb:", err)
        }
      )

      // Estado de animaciones procedurales
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      const SLEEP_AFTER_MS = 16000
      const LOOK_AROUND_AFTER_MS = 4200
      const CELEBRATE_DURATION = 1.45

      let pointerX = -0.25
      let pointerY = 0
      let lastActivityAt = performance.now()
      let isSleeping = false
      let isHovered = false

      // Look-around en reposo
      let lookTargetYaw = 0
      let lookTargetPitch = 0
      let nextLookAt = performance.now() + 5000

      // Scroll + sorpresa por inercia
      let lastScrollY = window.scrollY
      let scrollVelocity = 0
      let walkPhase = 0
      let surpriseTimer = 0

      // Saltos, guiños, parpadeos y celebración 360°
      let jumpY = 0
      let jumpVel = 0
      let spinBoost = 0
      let celebrateTime = 0
      let winkProgress = 0
      let nextBlinkAt = performance.now() + 2600
      let blinkProgress = 0
      let blinkRemaining = 0

      const wakeUp = (now: number) => {
        lastActivityAt = now
        if (isSleeping) {
          isSleeping = false
          jumpVel = 1.65
          surpriseTimer = 0.38
        }
      }

      triggerHopRef.current = () => {
        wakeUp(performance.now())
        jumpVel = 2.1
        spinBoost = 0.32
        blinkRemaining = 2
        blinkProgress = 0.001
      }

      triggerHoverRef.current = (hovered: boolean) => {
        isHovered = hovered
        if (hovered) {
          wakeUp(performance.now())
          if (winkProgress === 0 && celebrateTime <= 0) {
            winkProgress = 0.001
          }
        }
      }

      triggerCelebrateRef.current = () => {
        wakeUp(performance.now())
        celebrateTime = CELEBRATE_DURATION
        jumpVel = 2.45
      }

      const onPointerMove = (e: PointerEvent) => {
        const now = performance.now()
        wakeUp(now)
        lookTargetYaw = 0
        lookTargetPitch = 0

        const rect = renderer.domElement.getBoundingClientRect()
        const cx = rect.left + rect.width / 2
        const cy = rect.top + rect.height / 2
        const nx = (e.clientX - cx) / Math.max(window.innerWidth * 0.55, 320)
        const ny = (e.clientY - cy) / Math.max(window.innerHeight * 0.55, 320)
        pointerX = Math.max(-1, Math.min(1, nx))
        pointerY = Math.max(-1, Math.min(1, ny))
      }

      const onScroll = () => {
        const now = performance.now()
        wakeUp(now)
        const y = window.scrollY
        const delta = y - lastScrollY
        lastScrollY = y
        scrollVelocity = Math.max(-48, Math.min(48, scrollVelocity + delta * 0.34))
        if (Math.abs(delta) > 65 || Math.abs(scrollVelocity) > 24) {
          surpriseTimer = Math.max(surpriseTimer, 0.36)
        }
      }

      const onResize = () => {
        if (!mountRef.current) return
        const w = mountRef.current.clientWidth || 136
        const h = mountRef.current.clientHeight || 152
        camera.aspect = w / h
        camera.updateProjectionMatrix()
        renderer.setSize(w, h)
      }

      window.addEventListener("pointermove", onPointerMove, { passive: true })
      window.addEventListener("scroll", onScroll, { passive: true })
      window.addEventListener("resize", onResize)

      let lastTime = performance.now()

      const tick = (now: number) => {
        if (disposed) return
        rafId = window.requestAnimationFrame(tick)

        if (document.hidden || hiddenRef.current) {
          lastTime = now
          return
        }

        const dt = Math.min((now - lastTime) / 1000, 0.05)
        lastTime = now
        const t = now * 0.001

        if (root && !reducedMotion) {
          const idleMs = now - lastActivityAt
          const isCelebrating = celebrateTime > 0

          // 1. Modo dormido por inactividad
          if (!isSleeping && !isHovered && !isCelebrating && idleMs > SLEEP_AFTER_MS) {
            isSleeping = true
            showDialogueRef.current({ text: "zZz" }, 2400)
          }

          // 2. Curiosear la página (look around) cuando el cursor está quieto antes de dormirse
          if (!isSleeping && !isHovered && !isCelebrating && idleMs > LOOK_AROUND_AFTER_MS) {
            if (now >= nextLookAt) {
              lookTargetYaw = (Math.random() - 0.65) * 0.65
              lookTargetPitch = (Math.random() - 0.5) * 0.22
              nextLookAt = now + 2600 + Math.random() * 2400
            }
          }

          // 3. Física de salto
          if (jumpY > 0 || jumpVel !== 0) {
            jumpY += jumpVel * dt
            jumpVel -= 9.8 * dt
            if (jumpY <= 0) {
              jumpY = 0
              jumpVel = 0
            }
          }

          // 4. Celebración: giro 360° suave + tippy-taps con los pies
          let celebrateSpin = 0
          let celebrateBob = 0
          let celebrateLegL = 0
          let celebrateLegR = 0
          if (isCelebrating) {
            celebrateTime = Math.max(0, celebrateTime - dt)
            const p = 1 - celebrateTime / CELEBRATE_DURATION
            // Ease-in-out cubic para un giro 360° limpio
            const eased = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2
            celebrateSpin = eased * Math.PI * 2
            const tap = Math.sin(p * Math.PI * 10)
            celebrateBob = Math.abs(tap) * 0.055
            celebrateLegL = tap * 0.48
            celebrateLegR = -tap * 0.48
          }

          // 5. Caminata reactiva al scroll
          const absVel = Math.abs(scrollVelocity)
          if (absVel > 0.25) {
            walkPhase += Math.min(absVel, 28) * dt * 0.55
          }
          scrollVelocity *= Math.pow(0.04, dt)
          const walkAmp = Math.min(absVel / 18, 1) * 0.42
          const stepBob = Math.abs(Math.sin(walkPhase)) * walkAmp * 0.07
          const idleBob = isSleeping
            ? Math.sin(t * 1.15) * 0.015
            : Math.sin(t * 2.2) * 0.012

          root.position.y = jumpY + celebrateBob + stepBob + idleBob
          spinBoost *= Math.pow(0.05, dt)
          root.rotation.y =
            (isSleeping ? 0 : Math.sin(t * 1.1) * 0.04) + spinBoost + celebrateSpin

          // Sombra reactiva al salto
          const lift = jumpY + celebrateBob
          const shadowScale = Math.max(0.62, 1 - lift * 1.1)
          shadowPlane.scale.set(shadowScale, shadowScale, 1)

          // 6. Piernas (celebración tippy-taps o caminata por scroll)
          if (legLeft && legRight) {
            const targetL = isCelebrating ? celebrateLegL : Math.sin(walkPhase) * walkAmp
            const targetR = isCelebrating ? celebrateLegR : -Math.sin(walkPhase) * walkAmp
            legLeft.rotation.x += (targetL - legLeft.rotation.x) * Math.min(1, dt * 14)
            legRight.rotation.x += (targetR - legRight.rotation.x) * Math.min(1, dt * 14)
          }

          // 7. Cabeza: dormido / celebración / hover head-tilt / look-around / seguimiento cursor + inercia scroll
          if (surpriseTimer > 0) surpriseTimer = Math.max(0, surpriseTimer - dt)

          if (headGroup) {
            let targetYaw = 0
            let targetPitch = 0
            let targetRoll = 0

            if (isSleeping) {
              targetYaw = 0.04
              targetPitch = 0.34 + Math.sin(t * 1.15) * 0.03
              targetRoll = 0.09
            } else if (isCelebrating) {
              targetYaw = 0
              targetPitch = -0.1
              targetRoll = Math.sin(t * 14) * 0.16
            } else {
              const scrollInertiaPitch = Math.max(-0.18, Math.min(0.18, scrollVelocity * 0.006))
              const surpriseBack = surpriseTimer > 0 ? -0.12 * (surpriseTimer / 0.38) : 0
              targetYaw =
                idleMs > LOOK_AROUND_AFTER_MS && !isHovered
                  ? lookTargetYaw
                  : pointerX * 0.52
              targetPitch =
                (idleMs > LOOK_AROUND_AFTER_MS && !isHovered ? lookTargetPitch : pointerY * 0.28) +
                scrollInertiaPitch +
                surpriseBack
              // Head tilt curioso al hacer hover
              targetRoll = isHovered
                ? 0.24
                : -pointerX * 0.08 + Math.sin(t * 1.6) * 0.02
            }

            const speed = isSleeping ? 3.2 : 7.5
            headGroup.rotation.y += (targetYaw - headGroup.rotation.y) * Math.min(1, dt * speed)
            headGroup.rotation.x += (targetPitch - headGroup.rotation.x) * Math.min(1, dt * speed)
            headGroup.rotation.z += (targetRoll - headGroup.rotation.z) * Math.min(1, dt * speed)
          }

          // 8. Ojos: dormido, celebración feliz, sorpresa, guiño en hover, parpadeo natural
          if (eyeLeft && eyeRight) {
            let targetScaleXL = 1
            let targetScaleYL = 1
            let targetScaleXR = 1
            let targetScaleYR = 1

            if (isSleeping) {
              targetScaleYL = 0.12
              targetScaleYR = 0.12
            } else if (isCelebrating) {
              // Ojos felices
              targetScaleXL = 1.2
              targetScaleXR = 1.2
              targetScaleYL = 0.58
              targetScaleYR = 0.58
            } else {
              // Sorpresa por scroll rápido o despertar
              if (surpriseTimer > 0) {
                const s = surpriseTimer / 0.38
                targetScaleXL = 1 + 0.12 * s
                targetScaleXR = 1 + 0.12 * s
                targetScaleYL = 1 + 0.2 * s
                targetScaleYR = 1 + 0.2 * s
              }

              // Guiño de un ojo al hacer hover
              if (winkProgress > 0) {
                winkProgress += dt * 4.5
                if (winkProgress >= 1) {
                  winkProgress = 0
                } else {
                  const closed = Math.sin(winkProgress * Math.PI)
                  targetScaleYR *= 1 - closed * 0.9
                }
              } else {
                // Parpadeo natural de ambos ojos
                if (blinkProgress === 0 && now >= nextBlinkAt) {
                  blinkProgress = 0.001
                  blinkRemaining = Math.random() < 0.22 ? 2 : 1
                }
                if (blinkProgress > 0) {
                  blinkProgress += dt * 7.5
                  if (blinkProgress >= 1) {
                    blinkRemaining -= 1
                    if (blinkRemaining > 0) {
                      blinkProgress = 0.001
                    } else {
                      blinkProgress = 0
                      nextBlinkAt = now + 2800 + Math.random() * 3400
                    }
                  } else {
                    const closed = Math.sin(blinkProgress * Math.PI)
                    const factor = 1 - closed * 0.9
                    targetScaleYL *= factor
                    targetScaleYR *= factor
                  }
                }
              }
            }

            const eyeLerp = Math.min(1, dt * 18)
            eyeLeft.scale.x += (targetScaleXL - eyeLeft.scale.x) * eyeLerp
            eyeLeft.scale.y += (targetScaleYL - eyeLeft.scale.y) * eyeLerp
            eyeRight.scale.x += (targetScaleXR - eyeRight.scale.x) * eyeLerp
            eyeRight.scale.y += (targetScaleYR - eyeRight.scale.y) * eyeLerp

            if (eyeMaterial) {
              const targetEmissive = isSleeping ? baseEmissive * 0.28 : isCelebrating ? baseEmissive * 1.25 : baseEmissive
              eyeMaterial.emissiveIntensity +=
                (targetEmissive - eyeMaterial.emissiveIntensity) * Math.min(1, dt * 6)
            }
          }
        }

        renderer.render(scene, camera)
      }

      rafId = window.requestAnimationFrame(tick)

      cleanupListeners = () => {
        window.removeEventListener("pointermove", onPointerMove)
        window.removeEventListener("scroll", onScroll)
        window.removeEventListener("resize", onResize)
        envTex.dispose()
        pmrem.dispose()
        shadowTex.dispose()
        renderer.dispose()
      }
    }

    const startTimer = window.setTimeout(init, 400)

    return () => {
      disposed = true
      window.clearTimeout(startTimer)
      if (rafId) window.cancelAnimationFrame(rafId)
      cleanupListeners?.()
      triggerHopRef.current = null
      triggerHoverRef.current = null
      triggerCelebrateRef.current = null
    }
  }, [minimized])

  const handleMascotClick = () => {
    triggerHopRef.current?.()
    if (lastSectionRef.current === "contact") {
      onContactClick?.()
      return
    }
    const line = CLICK_LINES[clickCount % CLICK_LINES.length]
    setClickCount((c) => c + 1)
    showDialogue(line, 3200)
  }

  const handleMascotDoubleClick = () => {
    triggerCelebrateRef.current?.()
    showDialogue({ text: "¡Wuju!" }, 2200)
  }

  if (minimized) {
    return (
      <div
        aria-hidden={hidden}
        className={`fixed bottom-5 right-5 z-30 transition-opacity duration-200 ${
          hidden ? "opacity-0 pointer-events-none invisible" : "opacity-100"
        }`}
      >
        <button
          type="button"
          onClick={() => setMinimized(false)}
          tabIndex={hidden ? -1 : 0}
          aria-label="Mostrar compañero 3D"
          className={`flex items-center gap-2 rounded-full border px-3 py-2 font-mono text-[11px] shadow-lg backdrop-blur-md transition-all hover:scale-105 cursor-pointer ${
            isDarkBg
              ? "border-white/15 bg-[#141414]/90 text-white/85 hover:border-white/30"
              : "border-black/15 bg-[#F4F4F0]/90 text-black/85 hover:border-black/30"
          }`}
        >
          <span
            aria-hidden="true"
            className="size-2 rounded-full bg-[#E54838]"
            style={{ animation: "servicesDot 1.15s ease-in-out infinite" }}
          />
          <span>BOT</span>
        </button>
      </div>
    )
  }

  return (
    <div
      aria-hidden={hidden}
      className={`fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-30 flex flex-col items-end pointer-events-none transition-opacity duration-300 ${
        ready && !hidden ? "opacity-100" : "opacity-0 invisible"
      }`}
    >
      {/* Globo de diálogo contextual */}
      {dialogue && (
        <div
          role="status"
          aria-live="polite"
          style={{ animation: "fadeIn 220ms cubic-bezier(0.16,1,0.3,1)" }}
          className={`pointer-events-auto mb-1.5 whitespace-nowrap rounded-full border px-3 py-1.5 font-mono text-[11px] leading-none shadow-lg backdrop-blur-md transition-colors duration-300 ${
            isDarkBg
              ? "border-white/15 bg-[#141414]/92 text-white/90"
              : "border-black/15 bg-[#F4F4F0]/95 text-black/90"
          }`}
        >
          <div className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className="size-1.5 shrink-0 rounded-full bg-[#E54838]"
            />
            <span>{dialogue.text}</span>
            {dialogue.cta && (
              <button
                type="button"
                onClick={() => onContactClick?.()}
                className="font-semibold text-[#E54838] underline-offset-2 hover:underline cursor-pointer"
              >
                {dialogue.cta}
              </button>
            )}
          </div>
        </div>
      )}

      {/* Contenedor del robot 3D */}
      <div className={`group relative ${hidden ? "pointer-events-none" : "pointer-events-auto"}`}>
        <button
          type="button"
          onClick={() => setMinimized(true)}
          tabIndex={hidden ? -1 : 0}
          aria-label="Minimizar compañero 3D"
          className={`absolute -top-1 right-0 z-10 flex size-6 items-center justify-center rounded-full border opacity-0 transition-opacity duration-200 group-hover:opacity-100 focus-visible:opacity-100 cursor-pointer ${
            isDarkBg
              ? "border-white/15 bg-[#141414]/90 text-white/70 hover:text-white"
              : "border-black/15 bg-[#F4F4F0]/90 text-black/70 hover:text-black"
          }`}
        >
          <X className="size-3" aria-hidden="true" />
        </button>

        <div
          role="button"
          tabIndex={hidden ? -1 : 0}
          onClick={handleMascotClick}
          onDoubleClick={handleMascotDoubleClick}
          onPointerEnter={() => triggerHoverRef.current?.(true)}
          onPointerLeave={() => triggerHoverRef.current?.(false)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault()
              handleMascotClick()
            }
          }}
          aria-label="Interactuar con el robot compañero de Roger"
          className="h-[124px] w-[112px] sm:h-[148px] sm:w-[134px] cursor-pointer select-none rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          <div ref={mountRef} className="h-full w-full" />
        </div>
      </div>
    </div>
  )
}

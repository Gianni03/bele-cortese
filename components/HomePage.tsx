"use client";

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type FocusEvent } from "react";
import { pages } from "@/content/pages";
import SiteNav from "@/components/SiteNav";
import SocialLinks from "@/components/SocialLinks";

const homeImageStyles = `
  .hero-art::before { display: none; }
  .hero { padding-bottom: clamp(6rem, 8vw, 7rem); }
  .hero-ring {
    position: absolute;
    display: block;
    z-index: 0;
    pointer-events: none;
    border: 2px solid currentColor;
    border-radius: 43% 57% 52% 48% / 47% 42% 58% 53%;
    transform-origin: 50% 50%;
  }
  .hero-ring--coral {
    top: 0;
    left: 0;
    width: 100%;
    aspect-ratio: 1;
    border-radius: 44% 56% 58% 42% / 41% 36% 64% 59%;
    color: var(--coral);
  }
  .hero-ring--cream {
    top: 4%;
    left: 4%;
    width: 92%;
    aspect-ratio: 1;
    border-radius: 58% 42% 39% 61% / 55% 62% 38% 45%;
    color: var(--cream);
    opacity: .85;
  }
  .hero-ring--neon {
    top: -8%;
    left: -8%;
    width: 116%;
    aspect-ratio: 1;
    border-radius: 39% 61% 64% 36% / 62% 43% 57% 38%;
    color: var(--neon);
    opacity: .7;
  }
  .hero-ring--fuchsia {
    top: -3%;
    left: -3%;
    width: 106%;
    aspect-ratio: 1;
    border-radius: 61% 39% 47% 53% / 37% 59% 41% 63%;
    color: var(--fuchsia);
    opacity: .9;
  }
  @keyframes hero-ring-spin {
    to { rotate: 360deg; }
  }
  @keyframes hero-ring-sway {
    0%, 100% { translate: 0 0; }
    50% { translate: 0 -7px; }
  }
  @keyframes hero-ring-breathe {
    0%, 100% { scale: .98; }
    50% { scale: 1.03; }
  }
  @keyframes hero-ring-width {
    0%, 100% { border-width: 2px; }
    50% { border-width: 10px; }
  }
  @keyframes hero-line-sway {
    0%, 100% { translate: 0 0; }
    50% { translate: 0 -6px; }
  }
  .hero-wave {
    display: none;
    position: absolute;
    z-index: 0;
    top: 0;
    left: 50%;
    width: 100vw;
    height: 100%;
    margin-left: -50vw;
    overflow: visible;
    pointer-events: none;
  }
  .hero-wave path {
    fill: none;
    stroke-width: 2;
    stroke-linecap: round;
    vector-effect: non-scaling-stroke;
  }
  body.motion-enabled .hero-ring--coral {
    animation: hero-ring-spin 34s linear infinite, hero-ring-sway 9s ease-in-out infinite, hero-ring-width 6s ease-in-out infinite;
  }
  body.motion-enabled .hero-ring--cream {
    animation: hero-ring-spin 28s linear infinite reverse, hero-ring-breathe 7s ease-in-out infinite, hero-ring-width 7s ease-in-out -1s infinite;
  }
  body.motion-enabled .hero-ring--neon {
    animation: hero-ring-spin 22s linear infinite, hero-ring-sway 11s ease-in-out -3s infinite, hero-ring-width 5s ease-in-out -2s infinite;
  }
  body.motion-enabled .hero-ring--fuchsia {
    animation: hero-ring-spin 38s linear infinite reverse, hero-ring-breathe 8s ease-in-out -2s infinite, hero-ring-width 8s ease-in-out -3s infinite;
  }
  .hero-portrait-frame {
    width: min(96%, 460px);
    box-shadow: 0 26px 70px #00000055;
  }
  .orbit-card { padding: 2rem 2.25rem; }
  .orbit-stage[data-open] .sphere:not([aria-expanded="true"]) {
    opacity: .45;
  }
  .hero-portrait { object-position: center 18%; }
  @media (max-width: 760px) {
    .hero { padding-bottom: 7.5rem; }
    .hero-art { margin-top: 2rem; }
    .hero-ring { display: none; }
    .hero-wave { display: block; }
    .orbit-card {
      grid-template-columns: minmax(0, 1fr);
      grid-template-areas: "guard" "title" "description" "list" "label" "cta";
      gap: .55rem;
      padding: 1.5rem;
    }
    .hero-portrait-frame { width: min(78%, 268px); translate: 0 2px; }
  }
  @media (prefers-reduced-motion: reduce) {
    .hero-ring { animation: none !important; border-width: 2px !important; }
  }
`;

const waveA = (y: number) =>
  `M0,${y} C14,${y - 8} 26,${y + 8} 40,${y} S66,${y - 8} 80,${y} S94,${y + 8} 100,${y}`;
const waveB = (y: number) =>
  `M0,${y} C14,${y + 8} 26,${y - 8} 40,${y} S66,${y + 8} 80,${y} S94,${y - 8} 100,${y}`;

type Area = {
  name: string;
  label: string;
  sphereClass: string;
  cardClass: string;
  side: "left" | "right";
  eyebrow: string;
  title: string;
  description: string;
  items: string[];
  href: string;
  guard?: boolean;
};

const areas: Area[] = [
  {
    name: "clinic",
    label: "Clínica",
    sphereClass: "sphere-clinic",
    cardClass: "expanded-clinic",
    side: "left",
    eyebrow: "Clínica · familias",
    title: "Acompañamiento en Terapia Ocupacional",
    description: "Para niñas, niños y adolescentes. Con objetivos claros y participación en los entornos cotidianos.",
    items: ["Evaluación", "Tratamiento", "Tratamiento intensivo", "Alimentación", "Perfil sensorial en adultos"],
    href: "/clinica",
  },
  {
    name: "access",
    label: "Accesibilidad e inclusión",
    sphereClass: "sphere-access",
    cardClass: "expanded-access",
    side: "right",
    eyebrow: "Organizaciones",
    title: "Accesibilidad e inclusión",
    description: "Para organizaciones deportivas, culturales y organismos públicos.",
    items: ["Diagnóstico y criterios", "Acompañamiento en producción", "Inclusión laboral"],
    href: "/accesibilidad-inclusion",
  },
  {
    name: "training",
    label: "Formación y experiencias",
    sphereClass: "sphere-training",
    cardClass: "expanded-training",
    side: "left",
    eyebrow: "Instituciones, equipos y familias",
    title: "Formación y experiencias",
    description: "Propuestas para escuelas, equipos, instituciones y familias.",
    items: ["Conferencias", "Talleres y jornadas", "Programas", "Encuentros"],
    href: "/formacion",
  },
  {
    name: "welove",
    label: "We Love TO",
    sphereClass: "sphere-welove",
    cardClass: "expanded-welove",
    side: "right",
    eyebrow: "Comunidad profesional",
    title: "We Love TO",
    description: "Supervisión y comunidad para terapeutas ocupacionales y estudiantes de Latinoamérica.",
    items: ["Supervisiones", "Materiales", "Encuentros en vivo", "Foro"],
    href: "/we-love-to",
    guard: true,
  },
];

type CloseOptions = { returnFocus?: boolean };

const WAVE_LINES = 7;
const WAVE_WAVES = 7;
const WAVE_SEGMENTS = 120;
const TAGLINE_FIT = { lines: 1, minRem: 0.667, maxRem: 2.6 } as const;

function measureTextRange(element: HTMLElement) {
  const range = document.createRange();
  range.selectNodeContents(element);
  const rects = [...range.getClientRects()].filter((rect) => rect.width > 0 || rect.height > 0);

  if (rects.length === 0) return { width: 0, left: 0, right: 0, lines: 0 };

  const lineHeight = Number.parseFloat(getComputedStyle(element).lineHeight);
  const tolerance = Number.isFinite(lineHeight) && lineHeight > 0 ? lineHeight / 2 : 8;
  const tops = rects.map((rect) => rect.top).sort((a, b) => a - b);
  let lines = 0;
  let lineAnchor = Number.NEGATIVE_INFINITY;

  for (const top of tops) {
    if (lines === 0 || top - lineAnchor > tolerance) {
      lines += 1;
      lineAnchor = top;
    }
  }

  const left = Math.min(...rects.map((rect) => rect.left));
  const right = Math.max(...rects.map((rect) => rect.right));
  return { width: right - left, left, right, lines };
}

function wavePath(radius: number, phase: number, amplitude: number) {
  const points: string[] = [];

  for (let step = 0; step <= WAVE_SEGMENTS; step += 1) {
    const angle = (step / WAVE_SEGMENTS) * Math.PI * 2;
    const wobble = Math.sin(angle * WAVE_WAVES + phase) * amplitude;
    const currentRadius = radius + wobble;
    const x = 50 + Math.cos(angle) * currentRadius;
    const y = 50 + Math.sin(angle) * currentRadius;
    points.push(`${step === 0 ? "M" : "L"}${x.toFixed(2)},${y.toFixed(2)}`);
  }

  return `${points.join(" ")} Z`;
}

function SonarRing({ active }: { active: boolean }) {
  const pathRefs = useRef<Array<SVGPathElement | null>>([]);

  useEffect(() => {
    let frame = 0;

    const draw = (time: number) => {
      const phase = time * 0.00055;

      pathRefs.current.forEach((path, index) => {
        if (!path) return;
        path.setAttribute(
          "d",
          wavePath(33 + index * 1.05, phase + index * 0.38, 0.8 + index * 0.07),
        );
      });

      if (active) frame = window.requestAnimationFrame(draw);
    };

    draw(0);
    if (active) frame = window.requestAnimationFrame(draw);

    return () => window.cancelAnimationFrame(frame);
  }, [active]);

  return (
    <g className="sound-wave">
      <defs>
        <linearGradient id="sound-wave-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E8F000" />
          <stop offset="50%" stopColor="#F4C430" />
          <stop offset="100%" stopColor="#EDE4D1" />
        </linearGradient>
      </defs>
      {Array.from({ length: WAVE_LINES }, (_, index) => (
        <path
          key={index}
          ref={(node) => { pathRefs.current[index] = node; }}
          fill="none"
          stroke="url(#sound-wave-gradient)"
          strokeWidth={0.38 + index * 0.025}
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
          opacity={0.3 + index * 0.07}
          d={wavePath(33 + index * 1.05, index * 0.38, 0.8 + index * 0.07)}
        />
      ))}
    </g>
  );
}

const cardFinalBackground: Record<string, string> = {
  clinic: "#0B3A42",
  access: "var(--cream)",
  training: "var(--neon)",
  welove: "var(--black)",
};

function getCardStyles(trigger: HTMLButtonElement, name: string) {
  const rect = trigger.getBoundingClientRect();
  const computed = getComputedStyle(trigger);
  const stage = trigger.closest<HTMLElement>(".orbit-stage");
  const stageRect = stage?.getBoundingClientRect();
  const width = Math.min(560, window.innerWidth - 32);
  const height = Math.min(400, window.innerHeight - 140);
  const targetCenterX = stageRect ? stageRect.left + stageRect.width / 2 : window.innerWidth / 2;
  const targetCenterY = stageRect ? stageRect.top + stageRect.height / 2 : window.innerHeight / 2;
  const left = Math.max(16, Math.min(targetCenterX - width / 2, window.innerWidth - width - 16));
  const top = Math.max(88, Math.min(targetCenterY - height / 2, window.innerHeight - height - 16));

  const start: CSSProperties = {
    top: rect.top,
    left: rect.left,
    width: rect.width,
    height: rect.height,
    borderRadius: computed.borderRadius,
    backgroundColor: computed.backgroundColor,
  };

  const end: CSSProperties = {
    top,
    left,
    width,
    height,
    borderRadius: "3rem 6rem 4rem 7rem / 5rem 3.5rem 7rem 4rem",
    backgroundColor: cardFinalBackground[name],
  };

  return { start, end };
}

export default function HomePage() {
  const [openSphere, setOpenSphere] = useState<string | null>(null);
  const [pinned, setPinned] = useState(false);
  const [cardStyle, setCardStyle] = useState<CSSProperties | null>(null);
  const [isClosing, setIsClosing] = useState(false);
  const [cardSettled, setCardSettled] = useState(false);
  const [motionEnabled, setMotionEnabled] = useState(true);
  const [contactArea, setContactArea] = useState("");

  const sphereRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const cardRefs = useRef<Record<string, HTMLElement | null>>({});
  const wordmarkRef = useRef<HTMLSpanElement | null>(null);
  const taglineRef = useRef<HTMLSpanElement | null>(null);
  const cardCloseTimer = useRef<number | null>(null);
  const cardSettleTimer = useRef<number | null>(null);
  const hoverCloseTimer = useRef<number | null>(null);
  const suppressFocusOpen = useRef(false);
  const motionChoiceMade = useRef(false);

  useLayoutEffect(() => {
    const wordmark = wordmarkRef.current;
    const tagline = taglineRef.current;
    if (!wordmark || !tagline) return;

    let active = true;
    let frameId: number | null = null;
    let orientationTimer: number | null = null;

    const fitTagline = () => {
      if (!active) return;

      const wordmarkText = measureTextRange(wordmark);
      const slashRect = wordmark.querySelector<HTMLElement>(".brand-slash")?.getBoundingClientRect();
      const targetLeft = Math.min(wordmarkText.left, slashRect?.left ?? wordmarkText.left);
      const targetRight = Math.max(wordmarkText.right, slashRect?.right ?? wordmarkText.right);
      const parentWidth = tagline.parentElement?.clientWidth ?? targetRight - targetLeft;
      const targetWidth = Math.min(targetRight - targetLeft, parentWidth);
      if (targetWidth <= 0) return;

      const previousTransform = tagline.style.transform;
      tagline.style.transform = "none";
      tagline.style.width = `${targetWidth}px`;

      const style = getComputedStyle(tagline);
      const horizontalPadding =
        (Number.parseFloat(style.paddingLeft) || 0) + (Number.parseFloat(style.paddingRight) || 0);
      const availableWidth = Math.max(0, targetWidth - horizontalPadding);
      const fits = (sizeRem: number) => {
        tagline.style.fontSize = `${sizeRem}rem`;
        const measure = measureTextRange(tagline);
        return measure.lines <= TAGLINE_FIT.lines && measure.width <= availableWidth + 0.5;
      };

      let bestSize: number = TAGLINE_FIT.minRem;
      if (fits(TAGLINE_FIT.maxRem)) {
        bestSize = TAGLINE_FIT.maxRem;
      } else if (fits(TAGLINE_FIT.minRem)) {
        let low: number = TAGLINE_FIT.minRem;
        let high: number = TAGLINE_FIT.maxRem;
        for (let step = 0; step < 14; step += 1) {
          const candidate = (low + high) / 2;
          if (fits(candidate)) {
            bestSize = candidate;
            low = candidate;
          } else {
            high = candidate;
          }
        }
      }

      tagline.style.fontSize = `${bestSize}rem`;
      tagline.style.transform = previousTransform;
    };

    const requestFit = () => {
      if (!active || frameId !== null) return;
      if (document.hidden) {
        fitTagline();
        return;
      }
      frameId = window.requestAnimationFrame(() => {
        frameId = null;
        fitTagline();
      });
    };

    const handleOrientationChange = () => {
      requestFit();
      if (orientationTimer !== null) window.clearTimeout(orientationTimer);
      orientationTimer = window.setTimeout(requestFit, 300);
    };

    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(requestFit);
    observer?.observe(wordmark);
    window.addEventListener("resize", requestFit);
    window.addEventListener("orientationchange", handleOrientationChange);
    screen.orientation?.addEventListener("change", handleOrientationChange);
    document.fonts?.addEventListener("loadingdone", requestFit);
    document.addEventListener("visibilitychange", requestFit);

    fitTagline();
    void document.fonts?.ready.then(requestFit);

    return () => {
      active = false;
      observer?.disconnect();
      if (frameId !== null) window.cancelAnimationFrame(frameId);
      if (orientationTimer !== null) window.clearTimeout(orientationTimer);
      window.removeEventListener("resize", requestFit);
      window.removeEventListener("orientationchange", handleOrientationChange);
      screen.orientation?.removeEventListener("change", handleOrientationChange);
      document.fonts?.removeEventListener("loadingdone", requestFit);
      document.removeEventListener("visibilitychange", requestFit);
    };
  }, []);

  const clearHoverClose = () => {
    if (hoverCloseTimer.current !== null) window.clearTimeout(hoverCloseTimer.current);
    hoverCloseTimer.current = null;
  };

  const scheduleClose = () => {
    if (pinned) return;
    clearHoverClose();
    hoverCloseTimer.current = window.setTimeout(() => {
      if (!openSphere || pinned) return;
      const trigger = sphereRefs.current[openSphere];
      const card = document.getElementById(`orbit-card-${openSphere}`);
      const pointerOnActiveRegion = trigger?.matches(":hover") || card?.matches(":hover");
      const focusInActiveRegion = trigger?.matches(":focus") || card?.contains(document.activeElement);
      if (!pointerOnActiveRegion && !focusInActiveRegion) closeCard();
    }, 260);
  };

  const closeCard = (options: CloseOptions = {}) => {
    if (!openSphere) return;
    clearHoverClose();
    const active = openSphere;
    const trigger = sphereRefs.current[active];
    const hadFocus = cardRefs.current[active]?.contains(document.activeElement) ?? false;
    const shouldReturnFocus = options.returnFocus ?? hadFocus;

    if (cardSettleTimer.current !== null) {
      window.clearTimeout(cardSettleTimer.current);
      cardSettleTimer.current = null;
    }
    setCardSettled(false);

    if (!trigger) {
      setOpenSphere(null);
      setCardStyle(null);
      setIsClosing(false);
      return;
    }

    setPinned(false);
    setIsClosing(true);

    if (cardCloseTimer.current !== null) window.clearTimeout(cardCloseTimer.current);
    cardCloseTimer.current = window.setTimeout(() => {
      setOpenSphere(null);
      setCardStyle(null);
      setIsClosing(false);

      if (shouldReturnFocus) {
        suppressFocusOpen.current = true;
        sphereRefs.current[active]?.focus();
        window.setTimeout(() => {
          suppressFocusOpen.current = false;
        }, 0);
      }
    }, 300);
  };

  const openCard = (name: string, pin = false, focusCard = false) => {
    const trigger = sphereRefs.current[name];
    if (!trigger) return;

    clearHoverClose();
    if (cardCloseTimer.current !== null) window.clearTimeout(cardCloseTimer.current);
    if (cardSettleTimer.current !== null) window.clearTimeout(cardSettleTimer.current);

    const { start, end } = getCardStyles(trigger, name);
    setIsClosing(false);
    setCardSettled(false);
    setPinned(pin);
    setCardStyle(start);
    setOpenSphere(name);

    if (focusCard) {
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          cardRefs.current[name]?.focus({ preventScroll: true });
        });
      });
    }

    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        setCardStyle(end);
      });
    });

    cardSettleTimer.current = window.setTimeout(() => {
      setCardSettled(true);
      cardSettleTimer.current = null;
    }, 470);
  };

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleChange = (event: MediaQueryListEvent) => {
      if (!motionChoiceMade.current) setMotionEnabled(!event.matches);
    };

    setMotionEnabled(!reducedMotion.matches);
    reducedMotion.addEventListener("change", handleChange);
    return () => reducedMotion.removeEventListener("change", handleChange);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("motion-enabled", motionEnabled);
    return () => document.body.classList.remove("motion-enabled");
  }, [motionEnabled]);

  useEffect(() => {
    let viewportWidth = window.innerWidth;

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target instanceof Element ? event.target : null;
      if (openSphere && !target?.closest("[data-sphere], [data-orbit-card]")) {
        closeCard({ returnFocus: false });
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && openSphere) closeCard({ returnFocus: true });
      if (["PageDown", "PageUp"].includes(event.key) && openSphere) closeCard();
    };
    const handleWheel = (event: WheelEvent) => {
      if (!openSphere) return;
      const target = event.target instanceof Element ? event.target : null;
      const card = target?.closest<HTMLElement>("[data-orbit-card]");
      if (!card || card.scrollHeight <= card.clientHeight) closeCard();
    };
    const handleTouchMove = (event: TouchEvent) => {
      if (!openSphere) return;
      const target = event.target instanceof Element ? event.target : null;
      const card = target?.closest<HTMLElement>("[data-orbit-card]");
      if (!card || card.scrollHeight <= card.clientHeight) closeCard();
    };
    const handleResize = () => {
      if (openSphere && window.innerWidth !== viewportWidth) closeCard();
      viewportWidth = window.innerWidth;
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    window.addEventListener("wheel", handleWheel, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: true });
    window.addEventListener("resize", handleResize);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("resize", handleResize);
    };
  }, [openSphere]);

  const handleStageFocus = (event: FocusEvent<HTMLElement>) => {
    if (suppressFocusOpen.current) return;
    const target = event.target instanceof Element ? event.target.closest("[data-sphere]") : null;
    if (target?.matches(":focus-visible")) {
      openCard(target.getAttribute("data-sphere") || "", false, true);
    }
  };

  const contactHref = contactArea ? `/contacto?area=${contactArea}` : "/contacto";

  const motionToggle = (
    <>
      <span className="motion-label">Movimiento</span>
      <button
        className="motion-switch"
        type="button"
        role="switch"
        aria-checked={motionEnabled}
        aria-label="Movimiento"
        onClick={() => {
          motionChoiceMade.current = true;
          setMotionEnabled((enabled) => !enabled);
        }}
      >
        <span className="motion-switch-knob" aria-hidden="true" />
      </button>
    </>
  );

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: pages.home.style }} />
      <style dangerouslySetInnerHTML={{ __html: homeImageStyles }} />

      <a className="skip-link" href="#contenido">Saltar al contenido</a>

      <header className="topbar">
        <div className="topbar-inner">
          <a className="brand" href="#inicio">
            <img src="/Diseños/logosolo.png" alt="" width="194" height="200" />
            <span>
              <span className="brand-name">
                <span className="brand-name-line">BELE</span>
                <span className="brand-name-line">CORTESE<span className="brand-slash" aria-hidden="true" /></span>
              </span>
              <span className="brand-role">Neurodiversidad · Inclusión · Accesibilidad</span>
            </span>
          </a>
          <SiteNav
            active="inicio"
            motion={
              <span className="motion-control motion-control--mobile">
                {motionToggle}
              </span>
            }
          />
          <div className="motion-control motion-control--desktop">
            {motionToggle}
          </div>
        </div>
      </header>

      <main className="page" id="contenido">
        <section className="hero" id="inicio" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow hero-eyebrow">Terapia Ocupacional · Neurodiversidad · Inclusión · Accesibilidad</p>
            <h1 id="hero-title" aria-label="Bele Cortese">
              <span className="wordmark-line">BELE</span>{" "}
              <span className="wordmark-line" ref={wordmarkRef}>CORTESE<span className="brand-slash" aria-hidden="true" /></span>
            </h1>
            <span className="tagline" ref={taglineRef}>Otra manera de mirar.</span>
          </div>
          <div className="hero-art">
            <span className="hero-ring hero-ring--neon" aria-hidden="true" />
            <span className="hero-ring hero-ring--fuchsia" aria-hidden="true" />
            <span className="hero-ring hero-ring--coral" aria-hidden="true" />
            <span className="hero-ring hero-ring--cream" aria-hidden="true" />
            <svg className="hero-wave" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
              <path d={waveA(19)} stroke="var(--coral)">
                {motionEnabled ? (
                  <>
                    <animate
                      attributeName="d"
                      dur="8s"
                      repeatCount="indefinite"
                      calcMode="spline"
                      keyTimes="0;0.5;1"
                      keySplines="0.45 0 0.55 1;0.45 0 0.55 1"
                      values={`${waveA(19)};${waveB(19)};${waveA(19)}`}
                    />
                    <animate attributeName="stroke-width" dur="6s" repeatCount="indefinite" values="2;10;2" />
                  </>
                ) : null}
              </path>
              <path d={waveA(39)} stroke="var(--cream)">
                {motionEnabled ? (
                  <>
                    <animate
                      attributeName="d"
                      dur="10s"
                      begin="-1s"
                      repeatCount="indefinite"
                      calcMode="spline"
                      keyTimes="0;0.5;1"
                      keySplines="0.45 0 0.55 1;0.45 0 0.55 1"
                      values={`${waveA(39)};${waveB(39)};${waveA(39)}`}
                    />
                    <animate attributeName="stroke-width" dur="7s" begin="-1s" repeatCount="indefinite" values="2;10;2" />
                  </>
                ) : null}
              </path>
              <path d={waveA(59)} stroke="var(--neon)">
                {motionEnabled ? (
                  <>
                    <animate
                      attributeName="d"
                      dur="9s"
                      begin="-2s"
                      repeatCount="indefinite"
                      calcMode="spline"
                      keyTimes="0;0.5;1"
                      keySplines="0.45 0 0.55 1;0.45 0 0.55 1"
                      values={`${waveA(59)};${waveB(59)};${waveA(59)}`}
                    />
                    <animate attributeName="stroke-width" dur="5s" begin="-2s" repeatCount="indefinite" values="2;10;2" />
                  </>
                ) : null}
              </path>
              <path d={waveA(79)} stroke="var(--fuchsia)">
                {motionEnabled ? (
                  <>
                    <animate
                      attributeName="d"
                      dur="11s"
                      begin="-3s"
                      repeatCount="indefinite"
                      calcMode="spline"
                      keyTimes="0;0.5;1"
                      keySplines="0.45 0 0.55 1;0.45 0 0.55 1"
                      values={`${waveA(79)};${waveB(79)};${waveA(79)}`}
                    />
                    <animate attributeName="stroke-width" dur="8s" begin="-3s" repeatCount="indefinite" values="2;10;2" />
                  </>
                ) : null}
              </path>
            </svg>
            <div className="hero-portrait-frame">
              <img
                className="hero-portrait"
                src="/img/bel.jpeg"
                alt="María Belén Cortese en su espacio de trabajo."
                width="400"
                height="400"
                loading="eager"
                fetchPriority="high"
                decoding="async"
              />
            </div>
          </div>
        </section>

        <section className="areas" id="areas" aria-labelledby="areas-title">
          <div className="areas-copy">
            <div className="areas-head">
              <p className="eyebrow">Una identidad · cuatro recorridos</p>
              <h2 id="areas-title">Elegí por dónde empezar.</h2>
            </div>
          </div>

          <figure
            className="orbit-stage"
            id="orbit-stage"
            aria-labelledby="orbit-caption"
            data-open={openSphere || undefined}
            onFocus={handleStageFocus}
          >
            <svg className="orbit-path" viewBox="0 0 100 100" aria-hidden="true" focusable="false">
              <SonarRing active={motionEnabled} />
            </svg>

            {areas.map((area) => (
              <button
                key={area.name}
                ref={(node) => { sphereRefs.current[area.name] = node; }}
                className={`sphere ${area.sphereClass}${openSphere === area.name ? " is-active" : ""}`}
                type="button"
                data-sphere={area.name}
                aria-expanded={openSphere === area.name}
                aria-controls={`orbit-card-${area.name}`}
                tabIndex={openSphere === area.name ? -1 : undefined}
                inert={Boolean(openSphere && openSphere !== area.name)}
                onPointerEnter={(event) => {
                  if (openSphere === area.name) return;
                  if (event.pointerType === "mouse" || event.pointerType === "pen") openCard(area.name, false);
                }}
                onPointerLeave={(event) => {
                  if (event.pointerType === "mouse" || event.pointerType === "pen") scheduleClose();
                }}
                onClick={() => openCard(area.name, true)}
              >
                <span className="sphere-label">{area.label}</span>
              </button>
            ))}

            {areas.map((area) => (
              <article
                key={area.name}
                ref={(node) => { cardRefs.current[area.name] = node; }}
                className={`orbit-card ${area.cardClass}${openSphere === area.name ? " is-open" : ""}${isClosing ? " is-closing" : ""}${openSphere === area.name && cardSettled ? " is-settled" : ""}`}
                id={`orbit-card-${area.name}`}
                data-orbit-card={area.name}
                data-side={area.side}
                tabIndex={-1}
                aria-labelledby={`orbit-card-${area.name}-title`}
                aria-hidden={openSphere !== area.name}
                inert={openSphere !== area.name}
                style={openSphere === area.name ? cardStyle ?? undefined : undefined}
                onPointerEnter={clearHoverClose}
                onPointerLeave={(event) => {
                  if (event.pointerType === "mouse" || event.pointerType === "pen") scheduleClose();
                }}
              >
                {area.guard ? <div className="expanded-guard" aria-hidden="true" /> : null}
                <p className="expanded-label">{area.eyebrow}</p>
                <h3 id={`orbit-card-${area.name}-title`}>{area.title}</h3>
                <p>{area.description}</p>
                <ul className="card-list">
                  {area.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
                <a className="card-cta" href={area.href}>Ingresar</a>
              </article>
            ))}

            <div className="center-anchor" aria-hidden="true">
              <div className="center-lockup-origin">
                <div className="center-wordmark">
                  <span className="center-wordmark-line">BELE</span>
                  <span className="center-wordmark-line">CORTESE<span className="brand-slash" aria-hidden="true" /></span>
                </div>
              </div>
            </div>
            <figcaption id="orbit-caption" className="visually-hidden">Lockup BELE CORTESE / en una esfera central; cuatro esferas de área permanecen fijas y conectadas por un trazo sonograma, sin movimiento orbital.</figcaption>
          </figure>
        </section>

        <section className="trust" aria-labelledby="trust-title">
          <div className="trust-grid">
            <div className="trust-copy">
              <p className="eyebrow">Trayectoria</p>
              <h2 id="trust-title">Una práctica que conecta clínica, accesibilidad y formación.</h2>
              <p>María Belén Cortese es Terapeuta Ocupacional. Su trabajo reúne atención clínica, docencia, accesibilidad e inclusión, y acompañamiento a organizaciones. Las credenciales y la experiencia verificadas se publican en Trayectoria.</p>
              <a className="trust-link" href="/trayectoria">Conocer la trayectoria</a>
            </div>
            <aside className="trust-card">
              <p className="name">María Belén Cortese</p>
              <p className="role">Terapeuta Ocupacional</p>
              <p>Licenciada en Terapia Ocupacional. Más de 20 años en neurodesarrollo, inclusión y accesibilidad.</p>
            </aside>
          </div>
        </section>

        <section className="contact-home" aria-labelledby="home-contact-title">
          <div className="contact-home-inner">
            <div>
              <p className="eyebrow">Contacto</p>
              <h2 id="home-contact-title">Hablemos.</h2>
              <p>Elegí el área y te llevamos al formulario correspondiente. Para una consulta clínica, WhatsApp sigue siendo el canal principal.</p>
            </div>
            <div className="contact-home-actions">
              <label htmlFor="home-area">¿Sobre qué querés consultar?</label>
              <select id="home-area" value={contactArea} onChange={(event) => setContactArea(event.target.value)}>
                <option value="">Elegí un área</option>
                <option value="clinica">Clínica</option>
                <option value="accesibilidad">Accesibilidad e inclusión</option>
                <option value="formacion">Formación y experiencias</option>
                <option value="welove">We Love TO</option>
                <option value="general">Trayectoria o consulta general</option>
              </select>
              <a className="btn" id="home-contact-link" href={contactHref}>Ir al formulario</a>
            </div>
          </div>
        </section>

        <footer className="site-footer" id="contacto">
          <div>
            <p className="eyebrow" style={{ color: "var(--neon)" }}>Bele Cortese</p>
            <h2>Una marca, cuatro recorridos.</h2>
            <p>Clínica, accesibilidad, formación y comunidad profesional. Trayectoria, Contacto, Accesibilidad del sitio y Privacidad acompañan el recorrido sin competir con las cuatro áreas.</p>
          </div>
          <div>
            <nav className="footer-links" aria-label="Enlaces del sitio">
              <a href="/clinica">Clínica</a>
              <a href="/accesibilidad-inclusion">Accesibilidad</a>
              <a href="/formacion">Formación</a>
              <a href="/we-love-to">We Love TO</a>
              <a href="/trayectoria">Trayectoria</a>
              <a href="/contacto">Contacto</a>
              <a href="/accesibilidad-del-sitio">Accesibilidad del sitio</a>
              <a href="/privacidad">Privacidad</a>
              <SocialLinks />
            </nav>
          </div>
        </footer>
      </main>
    </>
  );
}

import { useEffect, useRef, useState } from "react";
import "./Process.css";
import { WHATSAPP_URL } from "../../constants/contact";
import { trackWhatsAppClick } from "../../utils/analytics";

const AUTOPLAY_INTERVAL = 3200;

const steps = [
  {
    title: "Conversa inicial",
    description: "Entendemos o momento da sua empresa, os objetivos e as necessidades do projeto.",
  },
  {
    title: "Diagnóstico técnico",
    description: "Avaliamos os desafios, os requisitos e o cenário tecnológico atual.",
  },
  {
    title: "Proposta personalizada",
    description: "Definimos escopo, prazos, investimento e condições comerciais.",
  },
  {
    title: "Formalização contratual",
    description: "Estabelecemos responsabilidades e cláusulas de confidencialidade.",
  },
  {
    title: "Execução do projeto",
    description: "Desenvolvimento com entregas contínuas e acompanhamento próximo.",
  },
];

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function Process() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [autoIndex, setAutoIndex] = useState(0);
  const [hoverIndex, setHoverIndex] = useState(null);
  const [reduceMotion] = useState(prefersReducedMotion);
  const timelineRef = useRef(null);
  const [nodeCenters, setNodeCenters] = useState([]);

  // Mede o centro vertical de cada círculo (usado na timeline vertical do mobile).
  // offsetTop ignora transforms, então animações não distorcem a medição.
  useEffect(() => {
    const listEl = timelineRef.current;
    if (!listEl) return;

    const measure = () => {
      const items = listEl.querySelectorAll(".process-step");
      const centers = Array.from(items).map((item) => {
        const node = item.querySelector(".process-node");
        return item.offsetTop + node.offsetTop + node.offsetHeight / 2;
      });
      setNodeCenters(centers);
    };

    measure();

    if (!("ResizeObserver" in window)) {
      window.addEventListener("resize", measure);
      return () => window.removeEventListener("resize", measure);
    }

    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(listEl);
    return () => resizeObserver.disconnect();
  }, []);

  useEffect(() => {
    const rootEl = sectionRef.current;
    if (!rootEl) return;

    if (!("IntersectionObserver" in window)) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        } else if (entry.boundingClientRect.top > 0) {
          setIsVisible(false);
          setAutoIndex(0);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(rootEl);
    return () => observer.disconnect();
  }, []);

  // Percorre as etapas automaticamente enquanto o usuário não interage
  useEffect(() => {
    if (!isVisible || hoverIndex !== null || reduceMotion) return;

    const id = setInterval(() => {
      setAutoIndex((i) => (i + 1) % steps.length);
    }, AUTOPLAY_INTERVAL);

    return () => clearInterval(id);
  }, [isVisible, hoverIndex, reduceMotion]);

  const releaseHover = () => {
    if (hoverIndex !== null) setAutoIndex(hoverIndex);
    setHoverIndex(null);
  };

  const lastIndex = steps.length - 1;
  const activeIndex = isVisible ? hoverIndex ?? autoIndex : null;
  const progress =
    activeIndex === null
      ? 0
      : reduceMotion && hoverIndex === null
      ? 1
      : activeIndex / lastIndex;
  const isAutoplaying = isVisible && hoverIndex === null && !reduceMotion;

  const trackStart = nodeCenters[0] ?? 0;
  const trackLength = (nodeCenters[lastIndex] ?? 0) - trackStart;
  const progressY =
    trackLength > 0 && activeIndex !== null
      ? progress === 1
        ? 1
        : ((nodeCenters[activeIndex] ?? trackStart) - trackStart) / trackLength
      : 0;

  return (
    <section
      className={[
        "process",
        isVisible && "is-visible",
        isAutoplaying && "is-autoplay",
        reduceMotion && "is-static",
      ]
        .filter(Boolean)
        .join(" ")}
      id="process"
      aria-labelledby="process-title"
      ref={sectionRef}
      style={{ "--autoplay-duration": `${AUTOPLAY_INTERVAL}ms` }}
    >
      <div className="process-container">
        <header className="process-header">
          <span className="process-eyebrow">COMO TRABALHAMOS</span>
          <h2 className="process-title" id="process-title">
            Do primeiro contato à entrega,{" "}
            <span className="process-title-accent">com clareza em cada etapa.</span>
          </h2>
        </header>

        <ol
          className="process-timeline"
          ref={timelineRef}
          style={{
            "--progress": progress,
            "--progress-y": progressY,
            "--track-start": `${trackStart}px`,
            "--track-length": `${trackLength}px`,
          }}
        >
          <span className="process-glow" aria-hidden="true" />
          <span className="process-track" aria-hidden="true">
            <span className="process-track-fill" />
            <span className="process-track-head" />
          </span>

          {steps.map((step, index) => {
            const isActive = activeIndex === index;
            const isPassed = activeIndex !== null && index < activeIndex;

            return (
              <li
                key={step.title}
                className={[
                  "process-step",
                  isActive && "is-active",
                  isPassed && "is-passed",
                ]
                  .filter(Boolean)
                  .join(" ")}
                style={{ "--step-order": index }}
                aria-current={isActive ? "step" : undefined}
              >
                <span
                  className="process-node"
                  tabIndex={0}
                  role="button"
                  aria-label={`Etapa ${index + 1}: ${step.title}`}
                  onMouseEnter={() => setHoverIndex(index)}
                  onMouseLeave={releaseHover}
                  onFocus={() => setHoverIndex(index)}
                  onBlur={releaseHover}
                >
                  <span className="process-node-ring" />
                  <span className="process-node-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </span>

                <div className="process-card">
                  <h3 className="process-step-title">{step.title}</h3>
                  <p className="process-step-desc">{step.description}</p>
                  <span className="process-step-timer" aria-hidden="true" />
                </div>
              </li>
            );
          })}
        </ol>

        <p className="process-closing">
          Tudo começa com uma conversa.{" "}
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer noopener"
            className="process-closing-link"
            onClick={() => trackWhatsAppClick("process")}
          >
            <span>Fale com a nossa equipe</span>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12h14" />
              <path d="m13 6 6 6-6 6" />
            </svg>
          </a>
        </p>
      </div>
    </section>
  );
}

export default Process;

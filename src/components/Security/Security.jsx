import React, { useEffect, useRef } from "react";
import "./Security.css";

const pillars = [
  {
    title: "Confidencialidade contratual",
    description:
      "Atuação resguardada por acordos de sigilo, preservando informações estratégicas, regras de negócio e detalhes operacionais de cada cliente.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
  {
    title: "Segurança da informação",
    description:
      "Proteção dos dados e controle rigoroso de acessos durante todo o ciclo de desenvolvimento, homologação e manutenção dos sistemas.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="4" y="11" width="16" height="10" rx="2" />
        <path d="M8 11V7a4 4 0 0 1 8 0v4" />
        <circle cx="12" cy="16" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    title: "Qualidade técnica",
    description:
      "Desenvolvimento orientado às boas práticas de engenharia de software, código limpo, revisão contínua e arquitetura preparada para evoluir.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <polyline points="8 6 2 12 8 18" />
        <polyline points="16 6 22 12 16 18" />
        <line x1="14" y1="4" x2="10" y2="20" />
      </svg>
    ),
  },
  {
    title: "Compromisso profissional",
    description:
      "Relacionamentos comerciais pautados pela ética, transparência e responsabilidade em cada etapa da parceria.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="m11 17 2 2a1 1 0 1 0 3-3" />
        <path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4" />
        <path d="m21 3 1 11h-2" />
        <path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3" />
        <path d="M3 4h8" />
      </svg>
    ),
  },
];

const Security = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const rootEl = sectionRef.current;
    if (!rootEl) return;

    const revealElements = rootEl.querySelectorAll(".scroll-reveal");

    if (!("IntersectionObserver" in window)) {
      revealElements.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          } else if (entry.boundingClientRect.top > 0) {
            entry.target.classList.remove("is-visible");
          }
        });
      },
      {
        threshold: 0.15,
        rootMargin: "0px 0px -12% 0px",
      }
    );

    revealElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      className="security"
      id="security"
      aria-labelledby="security-title"
      ref={sectionRef}
    >
      <div className="security-container">
        <header className="security-header scroll-reveal">
          <span className="security-eyebrow">
            SEGURANÇA &amp; CONFIDENCIALIDADE
          </span>
          <h2 className="security-title" id="security-title">
            Sua tecnologia. Seus dados.{" "}
            <span className="security-title-accent">
              Nossa responsabilidade.
            </span>
          </h2>
          <p className="security-subtitle">
            Entendemos que sistemas empresariais envolvem informações
            estratégicas e operações críticas. Por respeito aos contratos de
            sigilo, não divulgamos detalhes de projetos ou depoimentos públicos,
            tratando a confidencialidade como parte fundamental do nosso
            trabalho.
          </p>
        </header>

        <div className="security-grid">
          {pillars.map((pillar, index) => (
            <article
              key={pillar.title}
              className="security-card scroll-reveal"
              style={{ "--card-order": index }}
            >
              <div className="security-card-icon">{pillar.icon}</div>
              <div className="security-card-body">
                <h3 className="security-card-title">{pillar.title}</h3>
                <p className="security-card-desc">{pillar.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Security;

import React, { useEffect, useRef } from "react";
import "./About.css";

const highlights = [
  {
    title: "Atuação multidisciplinar",
    description:
      "Escolhemos linguagens, frameworks e arquiteturas conforme a necessidade do projeto, sem dependência de uma única tecnologia.",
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
        <polygon points="12 2 2 7 12 12 22 7 12 2" />
        <polyline points="2 17 12 22 22 17" />
        <polyline points="2 12 12 17 22 12" />
      </svg>
    ),
  },
  {
    title: "Metodologia ágil e próxima",
    description:
      "Comunicação contínua, desenvolvimento colaborativo e visão de negócio alinhada às prioridades reais da sua operação.",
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
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    title: "Brasil e projetos internacionais",
    description:
      "Atendimento próximo e especializado para empresas em todo o país e no exterior, independentemente da localização geográfica.",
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
        <circle cx="12" cy="12" r="10" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
  },
  {
    title: "Experiência multissetorial",
    description:
      "Soluções desenvolvidas para empresas de diferentes portes e segmentos, adaptando a estratégia técnica às particularidades de cada negócio.",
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
        <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
      </svg>
    ),
  },
];

const facts = [
  {
    value: "Desde 2019",
    label: "Experiência prática dos fundadores",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
  },
  {
    value: "2023",
    label: "Fundação em Ipatinga - MG",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0Z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
  },
  {
    value: "Brasil e Exterior",
    label: "Atuação nacional e internacional",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="10" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
  },
];

const About = () => {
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
      className="about"
      id="about"
      aria-labelledby="about-title"
      ref={sectionRef}
    >
      <div className="about-container">
        <div className="about-layout">
          <div className="about-story scroll-reveal">
            <span className="about-eyebrow">SOBRE A GUPASOLUTIONS</span>

            <h2 className="about-title" id="about-title">
              A tecnologia deve se adaptar ao negócio,{" "}
              <span className="about-title-accent">e não o contrário.</span>
            </h2>

            <p className="about-text">
              Fundada em 2023 por profissionais com atuação no mercado de
              tecnologia desde 2019, a GUPASOLUTIONS nasceu para superar as
              limitações dos softwares padronizados e entregar sistemas
              personalizados à realidade de cada empresa.
            </p>

            <p className="about-text">
              Combinamos engenharia de software, visão de negócio e proximidade
              com o cliente para desenvolver novas aplicações, integrar
              plataformas e modernizar sistemas legados com segurança e
              escalabilidade.
            </p>

            <div className="about-facts" aria-label="Dados da GUPASOLUTIONS">
              {facts.map((fact) => (
                <div key={fact.label} className="about-fact-item">
                  <div className="about-fact-head">
                    <span className="about-fact-icon">{fact.icon}</span>
                    <strong className="about-fact-value">{fact.value}</strong>
                  </div>
                  <span className="about-fact-label">{fact.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="about-highlights">
            {highlights.map((item, index) => (
              <article
                key={item.title}
                className="about-card scroll-reveal"
                style={{ "--card-order": index }}
              >
                <div className="about-card-icon">{item.icon}</div>
                <h3 className="about-card-title">{item.title}</h3>
                <p className="about-card-desc">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

import React, { useEffect, useRef, useState } from "react";
import "./Footer.css";
import {
  EMAIL_ADDRESS,
  PHONE_DISPLAY,
  WHATSAPP_NUMBER,
  COMPANY_CNPJ,
  COMPANY_LOCATION,
  WHATSAPP_URL,
  GMAIL_WEB_URL,
  OUTLOOK_WEB_URL,
} from "../../constants/contact";
import { trackWhatsAppClick } from "../../utils/analytics";

const Footer = () => {
  const [emailExpanded, setEmailExpanded] = useState(false);
  const emailBtnRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (emailBtnRef.current && !emailBtnRef.current.contains(e.target)) {
        setEmailExpanded(false);
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setEmailExpanded(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <footer
      className="site-footer"
      aria-labelledby="footer-heading"
      id="contact"
    >
      <div className="footer-glow" aria-hidden="true" />

      <div className="footer-inner">
        <div className="footer-grid">
          {/* Coluna 1: Marca e Dados Institucionais */}
          <div className="footer-brand-col">
            <a
              href="#"
              className="footer-logo"
              aria-label="GupaSolutions - Voltar ao início"
            >
              <span className="footer-logo-title">GUPASOLUTIONS</span>
              <span className="footer-logo-subtitle">TECNOLOGIA E INOVAÇÃO</span>
            </a>

            <p className="footer-brand-desc">
              Sistemas sob medida, arquitetura escalável e soluções digitais
              focadas em resultado.
            </p>

            <ul className="footer-meta-list" aria-label="Informações institucionais">
              <li className="footer-meta-item">
                <svg
                  viewBox="0 0 24 24"
                  className="footer-meta-icon"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span>{COMPANY_LOCATION}</span>
              </li>

              <li className="footer-meta-item">
                <svg
                  viewBox="0 0 24 24"
                  className="footer-meta-icon"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="3" y="4" width="18" height="16" rx="2" />
                  <path d="M7 8h10M7 12h6M7 16h4" />
                </svg>
                <span>CNPJ: {COMPANY_CNPJ}</span>
              </li>

              <li className="footer-meta-item">
                <svg
                  viewBox="0 0 24 24"
                  className="footer-meta-icon"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <a href={`tel:+${WHATSAPP_NUMBER}`} className="footer-meta-link">
                  {PHONE_DISPLAY}
                </a>
              </li>

              <li className="footer-meta-item">
                <svg
                  viewBox="0 0 24 24"
                  className="footer-meta-icon"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                <a href={`mailto:${EMAIL_ADDRESS}`} className="footer-meta-link">
                  {EMAIL_ADDRESS}
                </a>
              </li>
            </ul>
          </div>

          {/* Coluna 2: Navegação */}
          <nav className="footer-nav-col" aria-label="Navegação do rodapé">
            <h3 className="footer-col-heading">Navegação</h3>
            <ul className="footer-nav-list">
              <li>
                <a href="#">Início</a>
              </li>
              <li>
                <a href="#about">Sobre</a>
              </li>
              <li>
                <a href="#services">Serviços</a>
              </li>
              <li>
                <a href="#projects">Nossos Projetos</a>
              </li>
              <li>
                <a href="#security">Segurança</a>
              </li>
              <li>
                <a href="#process">Como Trabalhamos</a>
              </li>
              <li>
                <a href="#contact">Contato</a>
              </li>
            </ul>
          </nav>

          {/* Coluna 3: Contato & Conversão + Selos sutis */}
          <div className="footer-contact-col">
            <h2 id="footer-heading" className="footer-title">
              Nos envie uma mensagem!
            </h2>
            <p className="footer-contact-subtitle">
              Fale direto com um especialista pelo WhatsApp ou por e-mail.
            </p>

            <div
              className="footer-cta"
              role="group"
              aria-label="Canais de contato"
            >
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer noopener"
                className="footer-btn-whatsapp"
                aria-label="Abrir conversa no WhatsApp"
                title="Conversar no WhatsApp"
                onClick={() => trackWhatsAppClick("footer")}
              >
                <svg viewBox="0 0 24 24" className="cta-icon" aria-hidden="true">
                  <path
                    d="M20.52 3.48A11.94 11.94 0 0 0 12.06 0C5.49 0 .16 5.33.16 11.9a11.83 11.83 0 0 0 1.55 5.89L0 24l6.38-1.66a11.9 11.9 0 0 0 5.7 1.47h.01c6.57 0 11.9-5.33 11.9-11.9 0-3.18-1.24-6.16-3.47-8.43ZM12.1 21.21h-.01a9.3 9.3 0 0 1-4.74-1.3l-.34-.2-3.78.99 1.01-3.68-.22-.38a9.29 9.29 0 1 1 8.08 4.57Zm5.42-7.01c-.3-.15-1.76-.86-2.03-.96-.27-.1-.46-.14-.66.15-.19.3-.76.95-.93 1.15-.17.2-.34.22-.64.07-.3-.15-1.25-.46-2.38-1.46-.88-.77-1.47-1.71-1.64-2-.17-.3-.02-.46.13-.61.13-.13.3-.34.45-.51.15-.17.2-.3.3-.5.1-.2.05-.38-.02-.53-.07-.15-.66-1.59-.9-2.18-.23-.56-.47-.48-.66-.49h-.57c-.2 0-.53.08-.81.38-.27.3-1.06 1.04-1.06 2.54s1.09 2.95 1.24 3.16c.15.2 2.15 3.3 5.2 4.62.73.32 1.31.51 1.76.65.74.23 1.41.2 1.94.12.59-.09 1.76-.72 2.01-1.42.25-.7.25-1.3.18-1.42-.07-.12-.27-.2-.58-.35Z"
                    fill="currentColor"
                  />
                </svg>
                <span>Falar no WhatsApp</span>
              </a>

              <div
                ref={emailBtnRef}
                className={`footer-btn email-morph ${
                  emailExpanded ? "is-expanded" : ""
                }`}
                role="button"
                tabIndex={emailExpanded ? -1 : 0}
                aria-expanded={emailExpanded}
                aria-label="Enviar email para Gupa Solutions"
                title={emailExpanded ? "" : "Enviar email"}
                onClick={() => {
                  if (!emailExpanded) setEmailExpanded(true);
                }}
                onKeyDown={(e) => {
                  if (!emailExpanded && (e.key === "Enter" || e.key === " ")) {
                    e.preventDefault();
                    setEmailExpanded(true);
                  }
                }}
              >
                <span className="email-envelope-layer" aria-hidden={emailExpanded}>
                  <svg viewBox="0 0 24 24" className="cta-icon" aria-hidden="true">
                    <path
                      d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Zm0 4-8 5L4 8V6l8 5 8-5v2Z"
                      fill="currentColor"
                    />
                  </svg>
                </span>

                <div
                  className="email-providers-layer"
                  aria-hidden={!emailExpanded}
                >
                  <a
                    href={GMAIL_WEB_URL}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="provider-half gmail"
                    aria-label="Enviar pelo Gmail"
                    title="Abrir no Gmail"
                    tabIndex={emailExpanded ? 0 : -1}
                    onClick={(e) => {
                      e.stopPropagation();
                      setEmailExpanded(false);
                    }}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="provider-icon"
                      aria-hidden="true"
                    >
                      <path
                        fill="currentColor"
                        d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z"
                      />
                    </svg>
                  </a>

                  <span className="provider-divider" aria-hidden="true" />

                  <a
                    href={OUTLOOK_WEB_URL}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="provider-half outlook"
                    aria-label="Enviar pelo Outlook"
                    title="Abrir no Outlook"
                    tabIndex={emailExpanded ? 0 : -1}
                    onClick={(e) => {
                      e.stopPropagation();
                      setEmailExpanded(false);
                    }}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="provider-icon"
                      aria-hidden="true"
                    >
                      <path
                        fill="currentColor"
                        d="M14 2v20L1 19.8V4.2L14 2zm1.5 3.5H22A1.5 1.5 0 0 1 23.5 7v10a1.5 1.5 0 0 1-1.5 1.5h-6.5v-2h6V10l-6 3.7V11.5l6-3.7V7.5h-6v-2zM7.8 8.2C5.6 8.2 4 9.9 4 12s1.6 3.8 3.8 3.8 3.8-1.7 3.8-3.8-1.6-3.8-3.8-3.8zm0 2.1c1 0 1.7.8 1.7 1.7s-.7 1.7-1.7 1.7-1.7-.8-1.7-1.7.7-1.7 1.7-1.7z"
                      />
                    </svg>
                  </a>
                </div>
              </div>
            </div>

            <div className="footer-trust-inline" aria-label="Segurança e infraestrutura">
              <div className="trust-badge">
                <span className="trust-icon trust-icon-ssl" aria-hidden="true">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                </span>
                <div className="trust-text">
                  <strong className="trust-title">Conexão segura</strong>
                  <span className="trust-subtitle">Criptografia SSL/TLS</span>
                </div>
              </div>

              <div className="trust-badge">
                <span className="trust-icon trust-icon-cloudflare" aria-hidden="true">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
                  </svg>
                </span>
                <div className="trust-text">
                  <strong className="trust-title">Proteção via Cloudflare</strong>
                  <span className="trust-subtitle">Infraestrutura de segurança</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Barra Inferior */}
        <div className="footer-bottom">
          <p className="footer-copy">
            © {new Date().getFullYear()} GUPASOLUTIONS. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

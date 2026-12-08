import { useEffect, useRef, useState } from "react";
import "./Hero.css";
import heroEndframe from "../../assets/images/hero_image.png";
import heroVideo from "../../assets/videos/hero_video.mp4";
import { WHATSAPP_URL } from "../../constants/contact";
import { trackWhatsAppClick } from "../../utils/analytics";

const heroTopics = [
  "Desenvolvimento de sistemas personalizados",
  "Modernização de sistemas legados",
  "Consultoria em arquitetura de software",
];

function Hero() {
  const [videoEnded, setVideoEnded] = useState(false);
  const videoRef = useRef(null);

  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl) return;

    videoEl.muted = true;
    videoEl.defaultMuted = true;
    videoEl.volume = 0;
  }, []);

  const handleLoadedMetadata = (e) => {
    e.currentTarget.muted = true;
    e.currentTarget.volume = 0;
  };

  return (
    <section className="hero" id="hero">
      <div className="hero-media" aria-hidden="true">
        <video
          ref={videoRef}
          className={`hero-video ${videoEnded ? "is-ended" : ""}`}
          src={heroVideo}
          autoPlay
          muted
          playsInline
          preload="auto"
          onLoadedMetadata={handleLoadedMetadata}
          onEnded={() => setVideoEnded(true)}
          onError={() => setVideoEnded(true)}
        />
        <img
          src={heroEndframe}
          alt=""
          decoding="async"
          fetchPriority="high"
          className={`hero-endframe ${videoEnded ? "is-visible" : ""}`}
        />
      </div>

      <div className="hero-overlay" aria-hidden="true" />

      <div className="hero-content">
        <p className="hero-text hero-eyebrow line1">
          <span className="hero-eyebrow-brand">GUPASOLUTIONS</span>
        </p>

        <h1 className="hero-text hero-headline line2">
          Desenvolvimento de Software Sob Medida para Empresas
        </h1>

        <p className="hero-text hero-subheadline line3">
          Desenvolvemos, modernizamos e mantemos sistemas personalizados,
          alinhados às necessidades do seu negócio.
        </p>

        <ul className="hero-topics" aria-label="Principais frentes de atuação">
          {heroTopics.map((topic, index) => (
            <li
              key={topic}
              className={`hero-text hero-topic-item topic-line-${index + 1}`}
            >
              {topic}
            </li>
          ))}
        </ul>

        <div className="hero-actions line-actions">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer noopener"
            className="hero-btn primary"
            onClick={() => trackWhatsAppClick("hero")}
          >
            FALE COM UM ESPECIALISTA
          </a>
          <a href="#projects" className="hero-btn secondary">
            NOSSOS CLIENTES
          </a>
        </div>

        <p className="hero-text hero-note line-note">
          Fale diretamente com nossa equipe técnica.
        </p>
      </div>
    </section>
  );
}

export default Hero;

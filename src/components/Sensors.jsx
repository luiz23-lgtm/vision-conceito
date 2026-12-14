import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import "../css/Sensors.css";
import boyJapan from "../assets/boy-japan.jpeg";
import girlFull from "../assets/girl-full.jpeg";
import girlFront from "../assets/girl-front.jpeg";
import man from "../assets/man.jpeg";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const angles = [
  {
    index: "01 / 04",
    badge: "Profile & Acoustics",
    title: "Precision balanced. Effortlessly worn.",
    description:
      "Downward-facing cameras and spatial audio pods sit seamlessly along the frame, keeping weight distributed naturally.",
    image: boyJapan,
    alt: "Side profile showing acoustic strap and sensor array",
  },
  {
    index: "02 / 04",
    badge: "Solo Knit Band",
    title: "Tailored comfort that breathes.",
    description:
      "3D-knitted ribs provide cushioning, breathability, and stretch, while the Fit Dial lets you fine-tune tension in seconds.",
    image: girlFull,
    alt: "Three-quarter view highlighting the Solo Knit Band",
  },
  {
    index: "03 / 04",
    badge: "EyeSight",
    title: "Stay connected to the room.",
    description:
      "When someone approaches, the outward OLED display reveals your eyes—signaling when you’re aware of them or immersed.",
    image: girlFront,
    alt: "Front view showing outward EyeSight display",
  },
  {
    index: "04 / 04",
    badge: "Modular System",
    title: "Engineered around you.",
    description:
      "Interchangeable Light Seals and headbands snap together magnetically for a custom, light-tight fit.",
    image: man,
    alt: "Full 360-degree view of the spatial headset",
  },
];

export default function Sensors() {
  const [activeIndex, setActiveIndex] = useState(0);
  const trackRef = useRef(null);

  useGSAP(() => {
    gsap.from(".sensors-header > *", {
      y: 26,
      opacity: 0,
      duration: 0.8,
      stagger: 0.12,
      ease: "power3.out",
      scrollTrigger: {
        trigger: "#sensors",
        start: "top 78%",
      },
    });

    gsap.from(".angle-card", {
      y: 36,
      opacity: 0,
      duration: 0.85,
      stagger: 0.14,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".angles-track",
        start: "top 82%",
      },
    });
  });

  const scrollToCard = (index) => {
    const track = trackRef.current;
    if (!track) return;

    const clamped = Math.max(0, Math.min(angles.length - 1, index));
    const cards = track.querySelectorAll(".angle-card");
    const targetCard = cards[clamped];

    if (targetCard) {
      track.scrollTo({
        left: targetCard.offsetLeft - track.offsetLeft,
        behavior: "smooth",
      });
      setActiveIndex(clamped);
    }
  };

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track) return;

    const cards = Array.from(track.querySelectorAll(".angle-card"));
    const scrollCenter = track.scrollLeft + track.clientWidth * 0.35;

    let closest = 0;
    let minDistance = Infinity;

    cards.forEach((card, idx) => {
      const cardCenter = card.offsetLeft - track.offsetLeft + card.clientWidth / 2;
      const dist = Math.abs(scrollCenter - cardCenter);
      if (dist < minDistance) {
        minDistance = dist;
        closest = idx;
      }
    });

    if (closest !== activeIndex) {
      setActiveIndex(closest);
    }
  };

  return (
    <section id="sensors" className="sensors-section">
      <div className="sensors-container">
        <div className="sensors-header">
          <span className="sensors-eyebrow">ERGONOMICS &amp; DESIGN</span>
          <h2>
            Every angle,
            <br />
            considered.
          </h2>
        </div>

        {/* Trilho Horizontal de Cards */}
        <div
          className="angles-track"
          ref={trackRef}
          onScroll={handleScroll}
        >
          {angles.map((item, idx) => (
            <article
              key={item.index}
              className={`angle-card ${activeIndex === idx ? "active" : ""}`}
              onClick={() => scrollToCard(idx)}
            >
              <img src={item.image} alt={item.alt} />

              {/* Degradê escuro para garantir leitura perfeita sobre fundos claros e escuros */}
              <div className="angle-overlay" />

              {/* Topo do card: Pilula a esquerda + Contador a direita */}
              <div className="angle-top">
                <span className="angle-pill">{item.badge}</span>
                <span className="angle-count">{item.index}</span>
              </div>

              {/* Base do card: Título e descrição estilo Apple */}
              <div className="angle-content">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>

        {/* Controles inferiores (Botões circulares + Pílula azul igual a referencia) */}
        <div className="angles-controls">
          <button
            type="button"
            className="angle-arrow"
            aria-label="Previous angle"
            disabled={activeIndex === 0}
            onClick={() => scrollToCard(activeIndex - 1)}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path
                d="M15 18L9 12L15 6"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          <div className="angles-dots" role="tablist" aria-label="Angle slides">
            {angles.map((item, idx) => (
              <button
                key={item.index}
                type="button"
                aria-label={`View ${item.badge}`}
                className={`angles-dot ${activeIndex === idx ? "active" : ""}`}
                onClick={() => scrollToCard(idx)}
              />
            ))}
          </div>

          <button
            type="button"
            className="angle-arrow"
            aria-label="Next angle"
            disabled={activeIndex === angles.length - 1}
            onClick={() => scrollToCard(activeIndex + 1)}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path
                d="M9 18L15 12L9 6"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
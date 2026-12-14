import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import "../css/Spaces.css";
import inSupoort from "../assets/inSupport.png";
import back from "../assets/back.png";
import two from "../assets/two.jpeg";
import underneath from "../assets/underneath.png";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const features = [
  {
    number: "01",
    eyebrow: "CAMERAS & SENSORS",
    title: "Eyes on the world.",
    description:
      "High-resolution downward and side cameras map your surroundings in real time so digital objects stay anchored exactly where they belong.",
    image: underneath,
    alt: "Lower camera array and depth sensors",
    theme: "light",
  },
  {
    number: "02",
    eyebrow: "SILICON & POWER",
    title: "Power that disappears.",
    description:
      "Dedicated spatial silicon processes sensor input and renders graphics simultaneously, paired with a machined aluminum battery for seamless portability.",
    image: two,
    alt: "Headset front view, side profile, and external aluminum battery",
    theme: "light",
  },
  {
    number: "03",
    eyebrow: "SPATIAL AUDIO",
    title: "Sound with space.",
    description:
      "Dual-driver audio pods positioned right next to each ear deliver rich, personalized Spatial Audio that blends naturally with your room.",
    image: inSupoort,
    alt: "Side profile highlighting the Spatial Audio pod",
    theme: "light", 
  },
  {
    number: "04",
    eyebrow: "ERGONOMIC FIT",
    title: "Balanced for every session.",
    description:
      "A dual-strap system with cushioned top support and a 3D-knitted rear band distributes weight evenly for effortless, all-day wear.",
    image: back,
    alt: "Dual-strap ergonomic head support system",
    theme: "light",
  },
];

export default function Spaces() {
  const [activeIndex, setActiveIndex] = useState(0);
  const trackRef = useRef(null);

  useGSAP(() => {
    gsap.from(".spaces-title", {
      y: 26,
      opacity: 0,
      duration: 0.8,
      ease: "power3.out",
      scrollTrigger: {
        trigger: "#spaces",
        start: "top 78%",
      },
    });

    gsap.from(".space-card", {
      y: 34,
      opacity: 0,
      duration: 0.85,
      stagger: 0.14,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".spaces-track",
        start: "top 82%",
      },
    });
  });

  const scrollToCard = (index) => {
    const track = trackRef.current;
    if (!track) return;

    const clamped = Math.max(0, Math.min(features.length - 1, index));
    const cards = track.querySelectorAll(".space-card");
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

    const cards = Array.from(track.querySelectorAll(".space-card"));
    const scrollCenter = track.scrollLeft + track.clientWidth * 0.35;

    let closest = 0;
    let minDistance = Infinity;

    cards.forEach((card, idx) => {
      const cardCenter =
        card.offsetLeft - track.offsetLeft + card.clientWidth / 2;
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
    <section id="spaces" className="spaces-section">
      <div className="spaces-container">
        <h2 className="spaces-title">Built to understand you.</h2>

        <div className="spaces-track" ref={trackRef} onScroll={handleScroll}>
          {features.map((item, idx) => (
            <article
              key={item.number}
              className={`space-card ${activeIndex === idx ? "active" : ""}`}
              onClick={() => scrollToCard(idx)}
            >
              {/* Coluna Esquerda: Número, Categoria, Título e Descrição */}
              <div className="space-card-copy">
                <span className="space-num">{item.number}</span>
                <span className="space-eyebrow">{item.eyebrow}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>

              {/* Coluna Direita: Moldura da Imagem */}
              <div
                className={`space-card-media ${
                  item.theme === "dark" ? "is-dark" : ""
                }`}
              >
                <img src={item.image} alt={item.alt} />
              </div>
            </article>
          ))}
        </div>

        {/* Controlos Inferiores */}
        <div className="spaces-controls">
          <button
            type="button"
            className="space-arrow"
            aria-label="Previous card"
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

          <div className="spaces-dots" role="tablist" aria-label="Feature cards">
            {features.map((item, idx) => (
              <button
                key={item.number}
                type="button"
                aria-label={`View ${item.title}`}
                className={`spaces-dot ${activeIndex === idx ? "active" : ""}`}
                onClick={() => scrollToCard(idx)}
              />
            ))}
          </div>

          <button
            type="button"
            className="space-arrow"
            aria-label="Next card"
            disabled={activeIndex === features.length - 1}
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
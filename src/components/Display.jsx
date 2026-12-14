import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import "../css/Display.css";
import frontGlass from "../assets/frontGlass.png";
import desmontaed from "../assets/desmontaed.png";
import lcd from "../assets/lcd.png";
import horDes from "../assets/horDes.png";
import horizon from "../assets/horizon.png";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const layers = [
  {
    number: "01/05",
    title: "Front Glass",
    description:
      "A singular piece of three-dimensionally formed laminated glass, optically polished to refract light without distortion.",
    image: frontGlass,
  },
  {
    number: "02/05",
    title: "Micro-OLED Display",
    description:
      "Dual custom micro-OLED panels pack 23 million pixels into two displays, delivering stunning 4K clarity to each eye.",
    image: lcd,
  },
  {
    number: "03/05",
    title: "Sensor Array",
    description:
      "A precision ring of high-speed cameras, LiDAR, and infrared illuminators maps your surroundings in real time.",
    image: desmontaed,
  },
  {
    number: "04/05",
    title: "Dual-Chip Architecture",
    description:
      "A custom aluminum alloy frame houses a dual-chip system engineered to process spatial data at the speed of sight.",
    image: horDes,
  },
  {
    number: "05/05",
    title: "Light Seal & Knit Band",
    description:
      "Soft, breathable textiles flex to conform to your face, delivering a tailored fit that feels virtually weightless.",
    image: horizon,
  },
];

export default function Display() {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentIndexRef = useRef(0);
  const triggerRef = useRef(null);

  useGSAP(() => {
    const totalSlides = layers.length;

    triggerRef.current = ScrollTrigger.create({
      trigger: "#display",
      start: "top 64px",
      end: `+=${totalSlides * 520}`,
      pin: true,
      scrub: 0.6,
      onUpdate: (self) => {
        const nextIndex = Math.min(
          totalSlides - 1,
          Math.floor(self.progress * totalSlides)
        );

        if (nextIndex !== currentIndexRef.current) {
          currentIndexRef.current = nextIndex;
          setActiveIndex(nextIndex);

          gsap.to(".display-track", {
            yPercent: -nextIndex * 100,
            duration: 0.65,
            ease: "power3.out",
            overwrite: "auto",
          });
        }
      },
    });
  });

  const handleSelectSlide = (index) => {
    const st = triggerRef.current;
    if (!st) return;

    const targetProgress = (index + 0.1) / layers.length;
    const targetScroll = st.start + (st.end - st.start) * targetProgress;

    window.scrollTo({
      top: targetScroll,
      behavior: "smooth",
    });
  };

  return (
    <section id="display" className="display-section">
      <div className="display-container">
        <h2 className="display-heading">Engineered, layer by layer.</h2>

        <div className="display-grid">
          {/* Coluna Esquerda: 01/05 a 03/05 */}
          <div className="display-col display-col-left">
            {layers.slice(0, 3).map((item, idx) => (
              <div
                key={item.number}
                className={`layer-spec ${activeIndex === idx ? "active" : ""}`}
                onClick={() => handleSelectSlide(idx)}
              >
                <span className="layer-num">{item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>

          {/* Centro: Card arredondado com carrossel vertical */}
          <div className="display-viewport">
            <div className="display-track">
              {layers.map((item, idx) => (
                <div
                  key={item.number}
                  className={`display-slide ${
                    activeIndex === idx ? "active" : ""
                  }`}
                >
                  <img src={item.image} alt={item.title} />
                </div>
              ))}
            </div>
          </div>

          {/* Coluna Direita: 04/05 e 05/05 + Indicador vertical */}
          <div className="display-col display-col-right">
            <div className="display-right-specs">
              {layers.slice(3, 5).map((item, idx) => {
                const realIndex = idx + 3;
                return (
                  <div
                    key={item.number}
                    className={`layer-spec ${
                      activeIndex === realIndex ? "active" : ""
                    }`}
                    onClick={() => handleSelectSlide(realIndex)}
                  >
                    <span className="layer-num">{item.number}</span>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                );
              })}
            </div>

            {/* Pílula e pontinhos verticais na direita */}
            <div className="display-dots" aria-label="Slide pagination">
              {layers.map((item, idx) => (
                <button
                  key={item.number}
                  type="button"
                  aria-label={`Go to ${item.title}`}
                  className={`display-dot ${
                    activeIndex === idx ? "active" : ""
                  }`}
                  onClick={() => handleSelectSlide(idx)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import "../css/Gallery.css";
import girlPass from "../assets/girl-full-pass.jpeg";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Gallery() {
  const numberRef = useRef(null);

  useGSAP(() => {
    gsap.from(".gallery-copy > *", {
      y: 28,
      opacity: 0,
      duration: 0.85,
      stagger: 0.12,
      ease: "power3.out",
      scrollTrigger: {
        trigger: "#gallery",
        start: "top 75%",
      },
    });

    gsap.from(".gallery-portrait", {
      scale: 0.94,
      y: 24,
      opacity: 0,
      duration: 0.95,
      ease: "power3.out",
      scrollTrigger: {
        trigger: "#gallery",
        start: "top 75%",
      },
    });

    const counter = { value: 0 };
    gsap.to(counter, {
      value: 23000000,
      duration: 1.8,
      ease: "power2.out",
      scrollTrigger: {
        trigger: ".gallery-banner",
        start: "top 82%",
        once: true,
      },
      onUpdate: () => {
        if (numberRef.current) {
          numberRef.current.textContent = Math.round(
            counter.value
          ).toLocaleString("en-US");
        }
      },
    });

    gsap.from(".metric-pill", {
      y: 18,
      opacity: 0,
      duration: 0.65,
      stagger: 0.1,
      ease: "power2.out",
      scrollTrigger: {
        trigger: ".gallery-banner",
        start: "top 78%",
      },
    });
  });

  return (
    <section id="gallery" className="gallery-section">
      <div className="gallery-top">
        <div className="gallery-container">
          <div className="gallery-copy">
            <span className="gallery-eyebrow">EYESIGHT &amp; OPTICS</span>
            <h2>
              Present in
              <br />
              every moment.
            </h2>
            <p>
              An outward lenticular OLED display naturally reveals your eyes
              when someone is nearby, while dual micro-OLED panels inside
              deliver lifelike color and razor-sharp detail.
            </p>
          </div>

          <div className="gallery-portrait">
            <img
              src={girlPass}
              alt="Woman wearing spatial computing headset with EyeSight display"
            />
          </div>
        </div>
      </div>

      <div className="gallery-banner">
        <div className="gallery-banner-inner">
          <div className="metric-number" ref={numberRef}>
            23,000,000
          </div>
          <p className="metric-subtitle">
            pixels across two postage-stamp micro-OLED displays
          </p>

          <div className="metric-pills">
            <div className="metric-pill">
              <strong>12 ms</strong> photon-to-photon latency
            </div>
            <div className="metric-pill">
              <strong>100 Hz</strong> adaptive refresh rate
            </div>
            <div className="metric-pill">
              <strong>92% DCI-P3</strong> wide color gamut
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
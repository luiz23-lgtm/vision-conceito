import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import "../css/Specs.css";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const specsList = [
  {
    label: "Display",
    value: "Dual custom micro-OLED · 23 million pixels · 92% DCI-P3",
    sub: "Supports 90Hz, 96Hz, and 100Hz refresh rates",
  },
  {
    label: "Chip",
    value: "Dual-chip architecture · M2 + R1 spatial co-processor",
    sub: "12-millisecond photon-to-photon latency",
  },
  {
    label: "Sensors",
    value: "2 high-resolution main cameras · 6 world-facing tracking cameras",
    sub: "4 eye-tracking cameras, TrueDepth camera, and LiDAR Scanner",
  },
  {
    label: "Audio",
    value: "Spatial Audio with dynamic head tracking",
    sub: "Dual-driver audio pods with personalized acoustic ray tracing",
  },
  {
    label: "Battery",
    value: "Up to 2 hours of general use · 2.5 hours of video playback",
    sub: "External machined aluminum pack · Use while charging",
  },
  {
    label: "Weight",
    value: "600–650 g (21.2–22.9 oz)",
    sub: "Varies by Light Seal and headband configuration",
  },
  {
    label: "Storage",
    value: "256GB · 512GB · 1TB",
    sub: "High-speed unified flash storage",
  },
];

export default function Specs() {
  useGSAP(() => {
    gsap.from(".specs-header > *", {
      y: 24,
      opacity: 0,
      duration: 0.8,
      stagger: 0.1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: "#specs",
        start: "top 78%",
      },
    });

    gsap.from(".spec-row", {
      y: 20,
      opacity: 0,
      duration: 0.65,
      stagger: 0.08,
      ease: "power2.out",
      scrollTrigger: {
        trigger: ".specs-table",
        start: "top 82%",
      },
    });
  });

  return (
    <section id="specs" className="specs-section">
      <div className="specs-container">
        <div className="specs-header">
          <span className="specs-eyebrow">SPECIFICATIONS</span>
          <h2>
            Technical
            <br />
            specifications.
          </h2>
        </div>

        <div className="specs-table" role="list">
          {specsList.map((item) => (
            <div key={item.label} className="spec-row" role="listitem">
              <span className="spec-label">{item.label}</span>
              <div className="spec-detail">
                <p className="spec-main">{item.value}</p>
                <span className="spec-sub">{item.sub}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
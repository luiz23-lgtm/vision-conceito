import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import "../css/Canvas.css";
import work from "../assets/work.jpeg";
import room from "../assets/room.webp";
import roomTwo from "../assets/roomTwo.jpg";
import girlFront from "../assets/girlFront.png";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const modes = [
  {
    id: "work",
    tab: "Work",
    lead: "Work",
    caption: "All the screens you need, without taking up desk space.",
    backdrop: work,
    windows: [
      {
        title: "Notes",
        detail: "Spatial Architecture · Q4",
        className: "win-top-left",
        type: "notes",
      },
      {
        title: "Safari",
        detail: "apple.com/vision",
        className: "win-top-right",
        type: "safari",
      },
      {
        title: "Media Player",
        detail: "4K HDR · Spatial Audio",
        className: "win-bottom-center",
        type: "player",
      },
    ],
  },
  {
    id: "watch",
    tab: "Watch",
    lead: "Watch",
    caption: "A cinema that fits right in your living room.",
    backdrop: room,
    windows: [
      {
        title: "Cinema",
        detail: "100-foot virtual screen · Dolby Atmos",
        className: "win-cinema",
        type: "cinema",
      },
      {
        title: "Up Next",
        detail: "Foundation · S3 E1",
        className: "win-side-mini",
        type: "upnext",
      },
    ],
  },
  {
    id: "create",
    tab: "Create",
    lead: "Create",
    caption: "Sketch, build, and design in three dimensions.",
    backdrop: roomTwo,
    windows: [
      {
        title: "Freeform",
        detail: "Infinite spatial canvas",
        className: "win-top-left",
        type: "notes",
      },
      {
        title: "3D Preview",
        detail: "Real-time ray tracing",
        className: "win-bottom-right",
        type: "model3d",
      },
    ],
  },
  {
    id: "relax",
    tab: "Relax",
    lead: "Relax",
    caption: "Unwind inside expansive, serene environments.",
    backdrop: girlFront,
    windows: [
      {
        title: "Environments",
        detail: "Highlands Panorama · Immersive",
        className: "win-relax-corner",
        type: "player",
      },
    ],
  },
];

function WindowMockup({ type }) {
  if (type === "notes") {
    return (
      <div className="win-ui-lines">
        <span className="ui-line w-85" />
        <span className="ui-line w-65" />
        <span className="ui-line w-75" />
      </div>
    );
  }

  if (type === "safari") {
    return (
      <div className="win-ui-safari">
        <div className="ui-url-bar" />
        <div className="ui-grid-mini">
          <span />
          <span />
        </div>
      </div>
    );
  }

  if (type === "player" || type === "upnext") {
    return (
      <div className="win-ui-player">
        <div className="ui-play-badge">▶</div>
        <div className="ui-progress">
          <span />
        </div>
      </div>
    );
  }

  if (type === "cinema") {
    return (
      <div className="win-ui-cinema">
        <div className="ui-cinema-glow" />
        <div className="ui-progress">
          <span />
        </div>
      </div>
    );
  }

  if (type === "model3d") {
    return (
      <div className="win-ui-3d">
        <div className="ui-orb" />
      </div>
    );
  }

  return null;
}

export default function Canvas() {
  const [activeIndex, setActiveIndex] = useState(0);
  const trackRef = useRef(null);

  useGSAP(() => {
    gsap.from(".canvas-header > *", {
      y: 26,
      opacity: 0,
      duration: 0.8,
      stagger: 0.1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: "#canvas",
        start: "top 78%",
      },
    });

    gsap.from(".canvas-card", {
      y: 34,
      opacity: 0,
      duration: 0.85,
      stagger: 0.14,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".canvas-track",
        start: "top 82%",
      },
    });
  });

  const scrollToCard = (index) => {
    const track = trackRef.current;
    if (!track) return;

    const clamped = Math.max(0, Math.min(modes.length - 1, index));
    const cards = track.querySelectorAll(".canvas-card");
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

    const cards = Array.from(track.querySelectorAll(".canvas-card"));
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
    <section id="canvas" className="canvas-section">
      <div className="canvas-container">
        <div className="canvas-header">
          <h2>Your room is the canvas.</h2>
          <p>
            Place apps anywhere. Scale them with a pinch.
            <br />
            Move them with a glance.
          </p>

          <div className="canvas-tabs" role="tablist" aria-label="Spatial modes">
            {modes.map((mode, idx) => (
              <button
                key={mode.id}
                type="button"
                role="tab"
                aria-selected={activeIndex === idx}
                className={`canvas-tab ${activeIndex === idx ? "active" : ""}`}
                onClick={() => scrollToCard(idx)}
              >
                {mode.tab}
              </button>
            ))}
          </div>
        </div>

        <div className="canvas-track" ref={trackRef} onScroll={handleScroll}>
          {modes.map((mode, idx) => (
            <article
              key={mode.id}
              className={`canvas-card ${activeIndex === idx ? "active" : ""}`}
              onClick={() => scrollToCard(idx)}
            >
              <div className="canvas-stage">
                <img src={mode.backdrop} alt={`${mode.tab} environment`} />
                <div className="canvas-stage-tint" />

                {mode.windows.map((win) => (
                  <div
                    key={win.title}
                    className={`spatial-window ${win.className}`}
                  >
                    <div>
                      <span className="window-title">{win.title}</span>
                      <span className="window-detail">{win.detail}</span>
                    </div>

                    <WindowMockup type={win.type} />
                    <span className="window-bar" />
                  </div>
                ))}
              </div>

              <p className="canvas-caption">
                <strong>{mode.lead}</strong> — {mode.caption}
              </p>
            </article>
          ))}
        </div>

        <div className="canvas-controls">
          <button
            type="button"
            className="canvas-arrow"
            aria-label="Previous mode"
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

          <div className="canvas-dots" aria-label="Mode pagination">
            {modes.map((mode, idx) => (
              <button
                key={mode.id}
                type="button"
                aria-label={`Select ${mode.tab}`}
                className={`canvas-dot ${activeIndex === idx ? "active" : ""}`}
                onClick={() => scrollToCard(idx)}
              />
            ))}
          </div>

          <button
            type="button"
            className="canvas-arrow"
            aria-label="Next mode"
            disabled={activeIndex === modes.length - 1}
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
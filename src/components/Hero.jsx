import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import "../css/Hero.css";
import GradientASCII from "../components/lib/GradientASCII";
import full from "../assets/full.png";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Hero() {
  useGSAP(() => {
    gsap.fromTo(
      ".full-image",
      {
        x: "-85vw",
        y: "-115vh",
        scale: 0.25,
        rotation: -18,
        rotationY: -25,
        rotationX: 12,
        autoAlpha: 0, 
        filter: "blur(12px)",
      },
      {
        x: "0vw",
        y: "0vh",
        scale: 1,
        rotation: 0,
        rotationY: 0,
        rotationX: 0,
        autoAlpha: 1,
        filter: "blur(0px)",
        ease: "power3.out",
        scrollTrigger: {
          trigger: "#hero",
          start: "top 64px",
          end: "bottom 88%",
          scrub: 2.5,
        },
      }
    );

    // 2. Legenda cinza estilo Apple surgindo quando o headset pousa
    gsap.fromTo(
      ".hero-caption",
      {
        y: 28,
        autoAlpha: 0,
      },
      {
        y: 0,
        autoAlpha: 1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".full-image",
          start: "top 65%",
          end: "top 35%",
          scrub: 1.8,
        },
      }
    );

    // 3. Flutuação contínua em gravidade zero
    gsap.to(".full-image img", {
      y: -10,
      rotation: 1,
      duration: 3.4,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });
  });

  return (
    <section id="hero" className="hero">
      <div className="hero-ascii">
        <GradientASCII
          colors={["#1e3fd8", "#f6f8ff", "#a5d8ff", "#38bdf8"]}
          shape="horizon"
          characters=" =+xX0S8#@"
          cellSize={18}
          density={0.8}
          glyphOpacity={0.85}
          glow={0.2}
          depthOfField={0}
          flicker={0.2}
          softness={0.5}
          scale={1}
          flow={0.5}
          speed={1}
          gradientOpacity={0.9}
          grain={0.08}
          variation={0}
          mouseInteraction
          scrambleRadius={0.1}
          clickEffect="wave"
          intro
          lightMode={false}
        />
      </div>

      <div className="text">
        <span>Welcome to the era of</span>
        <h1>spatial computing.</h1>
        <p>
          Apps, cinema, and workspaces seamlessly blended into the space around
          you.
        </p>
      </div>

      <div className="full-image">
        <img src={full} alt="Apple Vision" />
      </div>

      <div className="hero-caption">
        <p>
          <span>Singularly crafted.</span> A laminated glass front meets a
          custom aluminum alloy frame that gently curves around your face.
        </p>
        <span className="hero-caption-note">
          Available later this year · Starting at $3,499
        </span>
      </div>
    </section>
  );
}
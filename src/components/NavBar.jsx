import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import logo from "../assets/logo.png";
import "../css/NavBar.css";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const links = [
  { label: "Overview", id: "hero" },
  { label: "Display", id: "display" },
  { label: "Gallery", id: "gallery" },
  { label: "Sensors", id: "sensors" },
  { label: "Spaces", id: "spaces" },
  { label: "Specs", id: "specs" },
];

export default function NavBar() {
  useGSAP(() => {
    ScrollTrigger.create({
      start: 80,
      end: "max",
      toggleClass: { targets: ".header", className: "nav--scrolled" },
    });
  });

  return (
    <header className="header">
      <nav className="nav">
        <a href="#hero" className="nav-logo">
          <img src={logo} alt="Logo" />
        </a>

        <ul className="nav-links">
          {links.map(({ label, id }) => (
            <li key={id}>
              <a href={`#${id}`}>{label}</a>
            </li>
          ))}
        </ul>

        <a href="#cta" className="nav-buy">
          Buy
        </a>
      </nav>
    </header>
  );
}
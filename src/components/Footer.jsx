import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import "../css/Footer.css";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Footer() {
  useGSAP(() => {
    gsap.from(".cta-box > *", {
      y: 26,
      opacity: 0,
      duration: 0.85,
      stagger: 0.12,
      ease: "power3.out",
      scrollTrigger: {
        trigger: "#cta",
        start: "top 80%",
      },
    });
  });

  return (
    <div className="closing-wrapper">
      <section id="cta" className="cta-section">
        <div className="cta-box">
          <span className="cta-eyebrow">AVAILABLE NOW</span>
          <h2>Step into spatial computing.</h2>
          <p>
            Starting at <strong>$3,499</strong> or{" "}
            <strong>$291.58/mo.</strong> for 12 months. Includes Solo Knit
            Band, Dual Loop Band, Light Seal, and external battery.
          </p>

          <div className="cta-actions">
            <a href="#hero" className="cta-btn-primary">
              Order Online
            </a>
            <a href="#specs" className="cta-btn-secondary">
              Book a Demo &rsaquo;
            </a>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="footer-inner">
          <p className="footer-note">
            More ways to shop: Find an <span>Apple Store</span> or{" "}
            <span>other retailer</span> near you.
          </p>
          <hr />
          <div className="footer-bottom">
            <p>Copyright &copy; 2026 Vision Concept. All rights reserved.</p>
            <ul>
              <li>Privacy Policy</li>
              <li>Terms of Use</li>
              <li>Sales and Refunds</li>
              <li>Legal</li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}
import { useEffect } from "react";
import "../styles/premium-motion.css";

export default function PremiumEffects() {
  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const selectors = [
      "main section",
      "section",
      ".hero-content",
      ".about-content",
      ".menu-card",
      ".menu-item",
      ".gallery-item",
      "footer"
    ];

    const elements = [...new Set(
      selectors.flatMap(selector =>
        Array.from(document.querySelectorAll(selector))
      )
    )];

    elements.forEach(element => {
      if (
        element.closest("header") ||
        element.classList.contains("hero")
      ) return;

      element.classList.add("premium-reveal");
    });

    const hero = document.querySelector(
      ".hero-content, .hero h1, .hero"
    );

    if (hero) hero.classList.add("premium-hero-enter");

    if (reducedMotion || !("IntersectionObserver" in window)) {
      elements.forEach(element =>
        element.classList.add("premium-visible")
      );
      return;
    }

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("premium-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -45px 0px"
      }
    );

    elements.forEach(element => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <div
      className="premium-scroll-progress"
      aria-hidden="true"
    />
  );
}

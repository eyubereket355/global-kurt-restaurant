import { useEffect, useState } from "react";
import "./styles/luxury.css";

const EXTERIOR = "/images/hero/exterior-storefront.jpg";
const INTERIOR = "/images/gallery/interior-bar.jpg";

const navItems = [
  { label: "Home", href: "#home", image: EXTERIOR },
  { label: "Our Story", href: "#about", image: INTERIOR },
  { label: "Menu", href: "#menu", image: INTERIOR },
  { label: "Gallery", href: "#gallery", image: EXTERIOR },
  { label: "Reservations", href: "#reservations", image: INTERIOR },
  { label: "Contact", href: "#contact", image: EXTERIOR }
];

function Preloader() {
  const [progress, setProgress] = useState(0);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduced) {
      setProgress(100);
      setFinished(true);
      return;
    }

    let value = 0;
    const interval = setInterval(() => {
      value = Math.min(value + Math.floor(Math.random() * 12 + 5), 100);
      setProgress(value);

      if (value >= 100) {
        clearInterval(interval);
        setTimeout(() => setFinished(true), 450);
      }
    }, 65);

    return () => clearInterval(interval);
  }, []);

  if (finished) return null;

  return (
    <div className="preloader">
      <div className="preloader-inner">
        <span className="preloader-brand">GLOBAL KURT</span>
        <span className="preloader-percent">{progress}%</span>
        <div className="preloader-line">
          <span style={{ width: `${progress}%` }} />
        </div>
      </div>
    </div>
  );
}

function Navigation() {
  const [open, setOpen] = useState(false);
  const [preview, setPreview] = useState(EXTERIOR);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className="site-header">
        <a className="brand" href="#home" onClick={() => setOpen(false)}>
          <span>GLOBAL KURT</span>
          <small>& LOUNGE</small>
        </a>

        <button
          className={`menu-toggle ${open ? "active" : ""}`}
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
        >
          <span />
          <span />
        </button>
      </header>

      <div className={`menu-overlay ${open ? "menu-open" : ""}`}>
        <div className="menu-overlay-inner">
          <div className="menu-links">
            <span className="eyebrow">EXPLORE</span>
            {navItems.map((item, index) => (
              <a
                key={item.label}
                href={item.href}
                style={{ "--item-index": index }}
                onMouseEnter={() => setPreview(item.image)}
                onFocus={() => setPreview(item.image)}
                onClick={() => setOpen(false)}
              >
                <span className="menu-number">0{index + 1}</span>
                {item.label}
                <span className="menu-arrow">↗</span>
              </a>
            ))}
          </div>

          <div className="menu-preview">
            <img src={preview} alt="Restaurant preview" />
          </div>
        </div>
      </div>
    </>
  );
}

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-image" />
      <div className="hero-overlay" />

      <div className="hero-content">
        <span className="eyebrow hero-eyebrow">
          WELCOME TO GLOBAL KURT & LOUNGE
        </span>

        <h1 className="hero-title">
          <span>AN EXPERIENCE</span>
          <span>BEYOND THE</span>
          <span className="accent-text">ORDINARY.</span>
        </h1>

        <p className="hero-description">
          A space to gather, unwind, and enjoy the moment.
        </p>

        <div className="hero-actions">
          <a className="luxury-button magnetic" href="#reservations">
            <span>RESERVE A TABLE</span>
            <span>↗</span>
          </a>
          <a className="text-link" href="#about">DISCOVER MORE ↘</a>
        </div>
      </div>

      <div className="hero-bottom">
        <span>ADDIS ABABA</span>
        <span>SCROLL TO EXPLORE ↓</span>
        <span>01 — 06</span>
      </div>
    </section>
  );
}

function Marquee() {
  const phrase = "DINING  •  LOUNGE  •  EXPERIENCE  •  ";
  return (
    <div className="marquee" aria-label="Dining, lounge, experience">
      <div className="marquee-track" aria-hidden="true">
        {Array.from({ length: 4 }).map((_, i) => (
          <span key={i}>{phrase}</span>
        ))}
      </div>
    </div>
  );
}

function About() {
  return (
    <section className="about section-pad" id="about">
      <div className="section-heading reveal">
        <span className="eyebrow">01 — OUR STORY</span>
        <span className="section-side-label">THE PLACE TO BE</span>
      </div>

      <div className="about-grid">
        <div className="about-copy reveal">
          <h2 className="display-heading story-heading">
            A SPACE TO <em>GATHER.</em>
            <br />
            A MOMENT TO <em>REMEMBER.</em>
          </h2>
          <p className="body-copy">
            Welcome to GLOBAL KURT & LOUNGE. A space to gather,
            unwind, and enjoy the moment.
          </p>
          <a href="#gallery" className="text-link">EXPLORE OUR SPACE ↗</a>
        </div>

        <div className="about-image image-frame reveal">
          <img src={INTERIOR} alt="GLOBAL KURT & LOUNGE interior" loading="lazy" />
          <span className="image-caption">GLOBAL KURT & LOUNGE</span>
        </div>
      </div>
    </section>
  );
}

function Menu() {
  const cards = [
    {
      number: "01",
      title: "FOOD MENU",
      detail: "Discover our food selection."
    },
    {
      number: "02",
      title: "DRINKS MENU",
      detail: "Explore our drinks selection."
    },
    {
      number: "03",
      title: "SPECIAL SELECTIONS",
      detail: "Discover more at GLOBAL KURT."
    }
  ];

  return (
    <section className="menu-section section-pad" id="menu">
      <div className="section-heading reveal">
        <span className="eyebrow">02 — THE MENU</span>
        <span className="section-side-label">A TASTE OF THE EXPERIENCE</span>
      </div>

      <div className="menu-intro reveal">
        <h2 className="display-heading">
          MADE FOR <em>THE MOMENT.</em>
        </h2>
        <p className="body-copy">
          Explore our selections.
        </p>
      </div>

      <div className="menu-grid">
        {cards.map(card => (
          <article className="menu-card tilt-card reveal" key={card.number}>
            <span className="menu-card-number">{card.number}</span>
            <div>
              <h3>{card.title}</h3>
              <p>{card.detail}</p>
            </div>
            <span className="card-arrow">↗</span>
          </article>
        ))}
      </div>
    </section>
  );
}

function Gallery() {
  const [selected, setSelected] = useState(null);
  const images = [
    { src: EXTERIOR, alt: "GLOBAL KURT & LOUNGE exterior" },
    { src: INTERIOR, alt: "GLOBAL KURT & LOUNGE interior" }
  ];

  useEffect(() => {
    if (!selected) return;
    const onKey = e => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected]);

  return (
    <section className="gallery-section section-pad" id="gallery">
      <div className="section-heading reveal">
        <span className="eyebrow">03 — THE SPACE</span>
        <span className="section-side-label">A CLOSER LOOK</span>
      </div>

      <h2 className="display-heading reveal">
        THE ART OF <em>ATMOSPHERE.</em>
      </h2>

      <div className="gallery-grid">
        {images.map((image, index) => (
          <button
            className="gallery-item reveal"
            key={image.src}
            onClick={() => setSelected(image)}
            aria-label={`Expand ${image.alt}`}
          >
            <img src={image.src} alt={image.alt} loading="lazy" />
            <span className="gallery-index">0{index + 1} / 02</span>
            <span className="gallery-expand">EXPAND ↗</span>
          </button>
        ))}
      </div>

      {selected && (
        <div className="lightbox" onClick={() => setSelected(null)}>
          <button
            className="lightbox-close"
            onClick={() => setSelected(null)}
            aria-label="Close image"
          >×</button>
          <img src={selected.src} alt={selected.alt} />
        </div>
      )}
    </section>
  );
}

function Reservations() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    date: "",
    time: "",
    guests: "2",
    message: ""
  });
  const [submitted, setSubmitted] = useState(false);

  const update = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setSubmitted(false);
  };

  const submit = e => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="reservation-section section-pad" id="reservations">
      <div className="reservation-grid">
        <div className="reservation-copy reveal">
          <span className="eyebrow">04 — RESERVATIONS</span>
          <h2 className="display-heading">
            MAKE IT <em>A MOMENT.</em>
          </h2>
          <p className="body-copy">
            Plan your visit to GLOBAL KURT & LOUNGE.
          </p>
        </div>

        <form className="reservation-form reveal" onSubmit={submit}>
          <div className="form-row">
            <label>
              YOUR NAME
              <input name="name" value={form.name} onChange={update}
                placeholder="Full name" required />
            </label>
            <label>
              PHONE NUMBER
              <input name="phone" value={form.phone} onChange={update}
                placeholder="Phone number" required />
            </label>
          </div>

          <div className="form-row">
            <label>
              DATE
              <input type="date" name="date" value={form.date}
                onChange={update} required />
            </label>
            <label>
              TIME
              <input type="time" name="time" value={form.time}
                onChange={update} required />
            </label>
          </div>

          <label>
            NUMBER OF GUESTS
            <select name="guests" value={form.guests} onChange={update}>
              {["1", "2", "3", "4", "5", "6", "7", "8"].map(n =>
                <option key={n} value={n}>{n} guests</option>
              )}
            </select>
          </label>

          <label>
            ADDITIONAL MESSAGE
            <textarea name="message" value={form.message}
              onChange={update} placeholder="Optional message" rows="3" />
          </label>

          <button className="luxury-button form-submit" type="submit">
            <span>PREVIEW RESERVATION</span><span>↗</span>
          </button>

          {submitted && (
            <p className="form-feedback" role="status">
              Your reservation details have been entered for preview only.
              They have not been sent, and no table has been booked.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact-section section-pad" id="contact">
      <span className="eyebrow reveal">05 — GET IN TOUCH</span>
      <h2 className="display-heading reveal">
        WE LOOK FORWARD <em>TO WELCOMING YOU.</em>
      </h2>
      <p className="body-copy reveal">
        Contact details and opening hours will be added after confirmation.
      </p>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <span className="eyebrow">GLOBAL KURT & LOUNGE</span>
        <a href="#home" className="back-top">BACK TO TOP ↑</a>
      </div>
      <div className="footer-wordmark" aria-label="GLOBAL KURT">
        {"GLOBAL KURT".split("").map((letter, i) => (
          <span key={i} style={{ "--letter-index": i }}>
            {letter === " " ? "\u00A0" : letter}
          </span>
        ))}
      </div>
      <div className="footer-bottom">
        <span>© GLOBAL KURT & LOUNGE</span>
        <span>Website concept by NEXORA Technologies</span>
      </div>
    </footer>
  );
}

function MotionSetup() {
  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduced) {
      document.querySelectorAll(".reveal").forEach(el =>
        el.classList.add("visible")
      );
      return;
    }

    let ctx;

    const loadGSAP = async () => {
      if (!window.gsap || !window.ScrollTrigger) return;

      const gsap = window.gsap;
      const ScrollTrigger = window.ScrollTrigger;
      gsap.registerPlugin(ScrollTrigger);

      ctx = gsap.context(() => {
        gsap.utils.toArray(".reveal").forEach(el => {
          gsap.fromTo(el,
            { autoAlpha: 0, y: 42 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 1,
              ease: "power3.out",
              scrollTrigger: {
                trigger: el,
                start: "top 88%",
                once: true
              }
            }
          );
        });

        gsap.to(".hero-image", {
          yPercent: 16,
          ease: "none",
          scrollTrigger: {
            trigger: ".hero",
            start: "top top",
            end: "bottom top",
            scrub: true
          }
        });

        gsap.from(".footer-wordmark span", {
          y: 80,
          opacity: 0,
          stagger: 0.055,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".footer-wordmark",
            start: "top 90%",
            once: true
          }
        });
      });
    };

    loadGSAP();

    return () => {
      if (ctx) ctx.revert();
    };
  }, []);

  return null;
}

function Cursor() {
  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const dot = document.querySelector(".cursor-dot");
    const ring = document.querySelector(".cursor-ring");

    if (!dot || !ring) return;

    let x = 0, y = 0, rx = 0, ry = 0;
    let frame;

    const move = e => {
      x = e.clientX;
      y = e.clientY;
      dot.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
    };

    const animate = () => {
      rx += (x - rx) * 0.16;
      ry += (y - ry) * 0.16;
      ring.style.transform =
        `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;
      frame = requestAnimationFrame(animate);
    };

    const enter = () => ring.classList.add("cursor-hover");
    const leave = () => ring.classList.remove("cursor-hover");

    window.addEventListener("pointermove", move);
    document.querySelectorAll("a, button, input, select, textarea")
      .forEach(el => {
        el.addEventListener("pointerenter", enter);
        el.addEventListener("pointerleave", leave);
      });

    frame = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <div className="cursor-dot" />
      <div className="cursor-ring" />
    </>
  );
}

function MagneticSetup() {
  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const buttons = document.querySelectorAll(".magnetic");

    const handlers = [];

    buttons.forEach(button => {
      const move = e => {
        const rect = button.getBoundingClientRect();
        const dx = e.clientX - rect.left - rect.width / 2;
        const dy = e.clientY - rect.top - rect.height / 2;
        button.style.transform =
          `translate(${dx * 0.08}px, ${dy * 0.08}px)`;
      };

      const leave = () => {
        button.style.transform = "";
      };

      button.addEventListener("pointermove", move);
      button.addEventListener("pointerleave", leave);
      handlers.push(() => {
        button.removeEventListener("pointermove", move);
        button.removeEventListener("pointerleave", leave);
      });
    });

    return () => handlers.forEach(remove => remove());
  }, []);

  return null;
}

function TiltSetup() {
  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const cards = document.querySelectorAll(".tilt-card");
    const handlers = [];

    cards.forEach(card => {
      const move = e => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform =
          `perspective(900px) rotateX(${-y * 5}deg) rotateY(${x * 5}deg) translateY(-4px)`;
      };

      const leave = () => {
        card.style.transform = "";
      };

      card.addEventListener("pointermove", move);
      card.addEventListener("pointerleave", leave);
      handlers.push(() => {
        card.removeEventListener("pointermove", move);
        card.removeEventListener("pointerleave", leave);
      });
    });

    return () => handlers.forEach(remove => remove());
  }, []);

  return null;
}

export default function App() {
  return (
    <>
      <Preloader />
      <Navigation />
      <MotionSetup />
      <MagneticSetup />
      <TiltSetup />
      <Cursor />
      <Hero />
      <Marquee />
      <About />
      <Menu />
      <Gallery />
      <Reservations />
      <Contact />
      <Footer />
    </>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import ContactForm from "./ContactForm";

function href(value, base) {
  if (!value) return null;
  return value.startsWith("http") ? value : base + value.replace("@", "");
}

// Bosh sahifada oddiy #havola (Lenis silliq o'tkazadi), boshqa sahifada bosh sahifaga o'tkazadi
function NavLink({ hash, children }) {
  const pathname = usePathname();
  return pathname === "/" ? (
    <a className="pill" href={`#${hash}`}>{children}</a>
  ) : (
    <Link className="pill" href={`/#${hash}`}>{children}</Link>
  );
}

export default function Chrome({ settings = {} }) {
  const [open, setOpen] = useState(false);
  const panel = useRef(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    const el = panel.current;
    if (!el) return;

    if (open) {
      wasOpen.current = true;
      document.body.style.overflow = "hidden";
      gsap.set(el, { display: "block" });
      gsap.fromTo(el, { yPercent: 100 }, { yPercent: 0, duration: 1, ease: "expo.inOut" });
      gsap.fromTo(
        el.querySelectorAll(".talk__word"),
        { yPercent: 110 },
        { yPercent: 0, duration: 1, ease: "power4.out", stagger: 0.08, delay: 0.55 }
      );
      gsap.fromTo(
        el.querySelectorAll(".talk__fade"),
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", stagger: 0.1, delay: 0.9 }
      );
    } else if (wasOpen.current) {
      // faqat oyna ochilgandan keyingina yopish animatsiyasi va overflow'ni tiklash
      document.body.style.overflow = "";
      gsap.to(el, {
        yPercent: 100,
        duration: 0.8,
        ease: "expo.inOut",
        onComplete: () => gsap.set(el, { display: "none" }),
      });
    }
  }, [open]);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const words = [["Yangi", "loyiha"], ["boshlaymizmi?"]];

  return (
    <>
      <header className="nav">
        <div className="nav__left">
          <NavLink hash="projects">Loyihalar</NavLink>
          <NavLink hash="services">Xizmatlar</NavLink>
          <Link className="pill" href="/about">Haqimda</Link>
        </div>
        <Link className="nav__logo" href="/">Anvar</Link>
        <div className="nav__right">
          {settings.address && <span className="nav__info">{settings.address}</span>}
          <button className="talk-btn" onClick={() => setOpen(true)}>
            Gaplashamiz <span className="talk-btn__arrow">↗</span>
          </button>
        </div>
      </header>

      <div className="talk" ref={panel} data-lenis-prevent role="dialog" aria-modal="true" aria-label="Aloqa">
        <span className="talk__logo">Anvar</span>
        <button className="talk__close" onClick={() => setOpen(false)}>✕ Yopish</button>

        <div className="talk__grid">
          <div>
            <h2 className="talk__title">
              {words.map((line, i) => (
                <span className="talk__line" key={i}>
                  {line.map((w, j) => (
                    <span className="talk__word" key={j}>{w}</span>
                  ))}
                </span>
              ))}
            </h2>
            <p className="talk__hello talk__fade">yoki shunchaki salom ayting!</p>
          </div>

          <div>
            {settings.email && (
              <div className="talk__fade">
                <p className="talk__label">Murojaat va buyurtmalar</p>
                <a className="talk__link" href={`mailto:${settings.email}`}>{settings.email}</a>
              </div>
            )}
            {settings.phone && (
              <div className="talk__fade">
                <p className="talk__label">Telefon</p>
                <a className="talk__link" href={`tel:${settings.phone}`}>{settings.phone}</a>
              </div>
            )}
            {settings.phone2 && (
              <div className="talk__fade">
                <a className="talk__link" href={`tel:${settings.phone2}`}>{settings.phone2}</a>
              </div>
            )}

            <div className="talk__fade">
              <p className="talk__label">Yoki xabar qoldiring</p>
              <ContactForm />
            </div>
          </div>
        </div>

        {settings.instagram && (
          <a className="talk__soc talk__soc--l" href={href(settings.instagram, "https://instagram.com/")} target="_blank" rel="noreferrer">Instagram</a>
        )}
        {settings.telegram && (
          <a className="talk__soc talk__soc--r" href={href(settings.telegram, "https://t.me/")} target="_blank" rel="noreferrer">Telegram</a>
        )}
      </div>
    </>
  );
}
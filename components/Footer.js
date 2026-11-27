"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

function href(value, base) {
  if (!value) return null;
  return value.startsWith("http") ? value : base + value.replace("@", "");
}

export default function Footer({ settings = {} }) {
  const root = useRef(null);
  const pathname = usePathname();

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const st = { trigger: ".page", start: "bottom bottom", end: "bottom top", scrub: true };

      gsap.fromTo(".footer__title", { y: -260 }, { y: 0, ease: "bounce.out", scrollTrigger: st });
      gsap.fromTo(".footer__bottom", { y: -80, opacity: 0 }, { y: 0, opacity: 1, ease: "none", scrollTrigger: st });
    }, root);

    return () => ctx.revert();
  }, [pathname]);

  const links = [
    { label: "Telegram", url: href(settings.telegram, "https://t.me/") },
    { label: "Instagram", url: href(settings.instagram, "https://instagram.com/") },
    { label: settings.email, url: settings.email ? `mailto:${settings.email}` : null },
    { label: settings.phone, url: settings.phone ? `tel:${settings.phone}` : null },
  ].filter((l) => l.url && l.label);

  return (
    <footer className="footer" ref={root}>
      <div className="footer__inner">
        <p className="footer__tag">Keling, birga ishlaymiz</p>
        <h2 className="footer__title">
          Keling,<br />gaplashamiz
        </h2>
        <div className="footer__bottom">
          <div className="footer__links">
            {links.map((l) => (
              <a
                href={l.url}
                key={l.label}
                target={l.url.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
              >
                {l.label}
              </a>
            ))}
          </div>
          <span>© 2026 Anvar</span>
        </div>
      </div>
    </footer>
  );
}
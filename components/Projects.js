"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import RevealText from "./RevealText";

export default function Projects({ projects }) {
  const root = useRef(null);
  const [active, setActive] = useState("all");

  const categories = useMemo(() => {
    const map = new Map();
    projects.forEach((p) => map.set(p.category, p.category_display));
    return [...map.entries()];
  }, [projects]);

  const visible = active === "all" ? projects : projects.filter((p) => p.category === active);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.utils.toArray(".card").forEach((card) => {
        const st = { trigger: card, start: "top 88%" };

        gsap.from(card, { y: 70, duration: 1.3, ease: "power3.out", scrollTrigger: st });

        gsap.fromTo(
          card.querySelector(".card__media"),
          { clipPath: "inset(100% 0% 0% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 1.5, ease: "expo.out", scrollTrigger: st }
        );

        gsap.from(card.querySelector(".card__info"), {
          opacity: 0, y: 20, duration: 0.9, delay: 0.35, ease: "power3.out", scrollTrigger: st,
        });

        gsap.fromTo(
          card.querySelector(".card__img"),
          { yPercent: -5 },
          {
            yPercent: 5, ease: "none",
            scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: true },
          }
        );
      });
    }, root);

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [projects, active]);

  return (
    <section className="projects" id="projects" ref={root}>
      <p className="sec-label">Tanlangan ishlar ({visible.length})</p>
      <RevealText className="projects__title">Loyihalar</RevealText>

      <div className="filter">
        {[["all", "Hammasi"], ...categories].map(([key, label]) => (
          <button
            key={key}
            className={`filter__btn${active === key ? " is-active" : ""}`}
            aria-pressed={active === key}
            onClick={() => setActive(key)}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="projects__grid">
        {visible.map((p) => (
          <Link href={`/projects/${p.slug}`} className="card" key={p.id} data-cursor="Ko'rish">
            <div className="card__media">
              <div className="card__img">
                <Image src={p.image} alt={p.title} fill sizes="(max-width: 800px) 100vw, 33vw" />
              </div>
            </div>
            <div className="card__info">
              <span className="card__dot">{p.title.charAt(0)}</span>
              <div className="card__text">
                <h3 className="card__name">{p.title}</h3>
                <span className="card__cat">{p.category_display}</span>
              </div>
              <span className="card__arrow">↗</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
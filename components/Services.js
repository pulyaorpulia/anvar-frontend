"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import RevealText from "./RevealText";


const W = 1000;
const STEP = 340;
const TOP = 160;

function build(n) {
  const pts = Array.from({ length: n }, (_, i) => ({
    x: i % 2 === 0 ? 260 : 740,
    y: TOP + i * STEP,
  }));
  let d = `M500 0 C500 60, ${pts[0].x} ${pts[0].y - 120}, ${pts[0].x} ${pts[0].y}`;
  for (let i = 1; i < n; i++) {
    const a = pts[i - 1];
    const b = pts[i];
    d += ` C${a.x} ${a.y + 170}, ${b.x} ${b.y - 170}, ${b.x} ${b.y}`;
  }
  const last = pts[n - 1];
  d += ` C${last.x} ${last.y + 100}, 500 ${last.y + 120}, 500 ${last.y + 200}`;
  return { d, pts, H: last.y + 240 };
}

export default function Services({ services }) {
  const root = useRef(null);

  useEffect(() => {
    if (!services.length) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".svc__line",
        { strokeDashoffset: 1 },
        {
          strokeDashoffset: 0, ease: "none",
          scrollTrigger: { trigger: ".svc__stage", start: "top 60%", end: "bottom 70%", scrub: 0.6 },
        }
      );

      gsap.utils.toArray(".svc__item").forEach((item) => {
        gsap.from(item.querySelector(".svc__inner"), {
          opacity: 0, y: 50, scale: 0.92, duration: 1, ease: "power3.out",
          scrollTrigger: { trigger: item, start: "top 78%" },
        });
      });
    }, root);

    return () => ctx.revert();
  }, [services]);

  if (!services.length) return null;
  const { d, pts, H } = build(services.length);

  return (
    <section className="svc" id="services" ref={root}>
      <p className="sec-label">Xizmatlar</p>
      <RevealText className="svc__title">Nima qilamiz</RevealText>

      <div className="svc__stage" style={{ aspectRatio: `${W} / ${H}` }}>
        <svg className="svc__svg" viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
          <path className="svc__base" d={d} />
          <path className="svc__line" d={d} pathLength="1" strokeDasharray="1" strokeDashoffset="1" />
        </svg>

        {services.map((s, i) => (
          <div
            className="svc__item"
            key={s.id}
            style={{ left: `${pts[i].x / 10}%`, top: `${(pts[i].y / H) * 100}%` }}
          >
            <div className="svc__inner">
              <span className="svc__num">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="svc__name">{s.title}</h3>
              <p className="svc__desc">{s.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
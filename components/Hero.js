"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

const LINES = ["Grafik dizayn,", "yodda qoladi."];
const PILLS = ["Logotip va brending", "Mustaqil dizayner", "Packaging"];

export default function Hero({ image }) {
  const root = useRef(null);

  useEffect(() => {
    const el = root.current;
    let start;

    const ctx = gsap.context(() => {
      gsap.set(".hero__pill", { rotation: (i) => [-8, 5, -5][i] });

      const tl = gsap.timeline({ paused: true });
      tl.from(".hero__word", { yPercent: 115, duration: 1.3, ease: "power4.out", stagger: 0.07 })
        .from(".hero__pill", { scale: 0, duration: 0.8, ease: "back.out(2)", stagger: 0.12 }, "-=0.7")
        .from(".hero__fade", { opacity: 0, y: 30, duration: 1, ease: "power3.out" }, "-=0.6");

      if (el.querySelector(".hero__img")) {
        tl.from(".hero__img", { y: 160, opacity: 0, duration: 1.2, ease: "power3.out" }, "-=1");
      }

      gsap.to(".hero__pill", {
        y: -10, duration: 2, ease: "sine.inOut", yoyo: true, repeat: -1,
        stagger: { each: 0.4 },
      });

      start = () => tl.play();
      if (window.__loaderDone) start();
      else window.addEventListener("loader:done", start, { once: true });
    }, root);

    const onMove = (e) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      gsap.to(".hero__pill", { x: (i) => nx * (30 + i * 18), duration: 1.2, ease: "power3.out", overwrite: "auto" });
      gsap.to(".hero__img", { x: nx * -30, y: ny * -20, duration: 1.2, ease: "power3.out", overwrite: "auto" });
    };
    el.addEventListener("mousemove", onMove);

    return () => {
      el.removeEventListener("mousemove", onMove);
      if (start) window.removeEventListener("loader:done", start);
      ctx.revert();
    };
  }, []);

  return (
    <section className="hero" ref={root}>
      <div className="hero__titlewrap">
        <h1 className="hero__title">
          {LINES.map((line, i) => (
            <span className="hero__line" key={i}>
              {line.split(" ").map((word, j) => (
                <span className="hero__word" key={j}>{word}</span>
              ))}
            </span>
          ))}
        </h1>
        {PILLS.map((p, i) => (
          <span key={i} className={`hero__pill hero__pill--${i + 1}`}>{p}</span>
        ))}
      </div>

      <p className="hero__sub hero__fade">
        Logotip, brending, packaging va prezentatsiyalar.
      </p>

      {image && (
        // eslint-disable-next-line @next/next/no-img-element
        <img className="hero__img" src={image} alt="" />
      )}
    </section>
  );
}
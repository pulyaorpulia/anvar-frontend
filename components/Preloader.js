"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

const BG_START = 3000;
const BG_END = 1000;
const SWEEP = 0.65;

export default function Preloader() {
  const root = useRef(null);

  useEffect(() => {
    // Shu sessiyada allaqachon ko'rsatilgan: o'tkazib yuboramiz, Hero darrov boshlanadi
    if (document.documentElement.dataset.pre === "seen") {
      window.__loaderDone = true;
      if (root.current) root.current.style.display = "none";
      return;
    }

    document.body.style.overflow = "hidden";
    window.__loaderDone = false;

    let tl;

    const ctx = gsap.context(() => {
      const bg = [".pre__bg-orange", ".pre__bg-pink"];
      gsap.set(bg, { x: 0, y: 0, strokeWidth: BG_START, strokeDashoffset: 0 });
      gsap.set(".pre__ar path", { strokeDashoffset: 1.05 });

      tl = gsap.timeline({
        delay: 0.2,
        onComplete: () => {
          document.body.style.overflow = "";
          if (root.current) root.current.style.display = "none";
          try { sessionStorage.setItem("pre-seen", "1"); } catch {}
          window.__loaderDone = true;
          window.dispatchEvent(new Event("loader:done"));
        },
      });

      // 1) AR belgisi chizilib chiqadi
      gsap.utils.toArray(".pre__ar path").forEach((p, i) => {
        tl.to(p, { strokeDashoffset: 0, duration: 0.6, ease: "power2.inOut" }, i * 0.22);
      });

      // 2) ZARIPOV harflari tasodifiy burchakda sakrab chiqadi
      tl.fromTo(
        ".pre__letter",
        { scale: 0, opacity: 1, rotation: () => gsap.utils.random(-25, 25) },
        { scale: 1, rotation: 0, duration: 0.6, stagger: 0.07, ease: "back.out(3)" },
        0.9
      );

      // 3) Design agency
      tl.fromTo(".pre__sub", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }, 1.5);

      // 4) Chiqish: avval pushti, keyin to'q sariq chiziq pastga suriladi
      tl.addLabel("exit", "+=0.3");

      tl.to(
        ".pre__bg-pink",
        { strokeDashoffset: -0.5, strokeWidth: BG_END, x: 900, y: 1800, duration: SWEEP, ease: "power2.inOut" },
        "exit"
      );
      tl.to(".pre__logo", { opacity: 0, duration: 0.15, ease: "power1.out" }, `exit+=${SWEEP * 0.2}`);
      tl.to(
        ".pre__bg-orange",
        { strokeDashoffset: -0.5, strokeWidth: BG_END, x: -900, y: 1800, duration: SWEEP, ease: "power2.inOut" },
        `exit+=${SWEEP * 0.25}`
      );
    }, root);

    // Xavfsizlik: 9 soniyada tugamasa, majburan oxiriga o'tkazamiz
    const failsafe = setTimeout(() => tl && tl.progress(1), 9000);

    return () => {
      clearTimeout(failsafe);
      ctx.revert();
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <div className="pre" ref={root}>
      <svg className="pre__bg" viewBox="0 0 1500 1093" preserveAspectRatio="xMidYMid slice" fill="none">
        <path
          className="pre__bg-orange"
          pathLength="1"
          stroke="#FF5400"
          strokeWidth="3000"
          strokeLinecap="round"
          d="M1500 0C687.437 32.0206 767.477 1069.1 4.43459e-05 1093"
        />
        <path
          className="pre__bg-pink"
          pathLength="1"
          stroke="#F9E2E1"
          strokeWidth="3000"
          strokeLinecap="round"
          d="M0 0C812.563 32.0206 732.523 1069.1 1500 1093"
        />
      </svg>

      <div className="pre__logo">
        <svg className="pre__ar" viewBox="0 0 200 120">
          <path pathLength="1" d="M8 112 L48 10 L88 112" />
          <path pathLength="1" d="M26 76 H70" />
          <path pathLength="1" d="M112 112 V10 H146 C180 10 180 66 146 66 H112" />
          <path pathLength="1" d="M142 66 L184 112" />
        </svg>
        <div className="pre__name">
          {"ZARIPOV".split("").map((l, i) => (
            <span className="pre__letter" key={i}>{l}</span>
          ))}
        </div>
        <div className="pre__sub">Design agency</div>
      </div>
    </div>
  );
}
"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

const MAGNETIC = ".talk-btn, .pill, .filter__btn, .talk__soc";

export default function Cursor() {
  const dot = useRef(null);
  const ring = useRef(null);
  const label = useRef(null);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const dotEl = dot.current;
    const ringEl = ring.current;
    const labelEl = label.current;

    document.documentElement.classList.add("has-cursor");
    gsap.set([dotEl, ringEl], { xPercent: -50, yPercent: -50 });

    const dx = gsap.quickTo(dotEl, "x", { duration: 0.12, ease: "power3" });
    const dy = gsap.quickTo(dotEl, "y", { duration: 0.12, ease: "power3" });
    const rx = gsap.quickTo(ringEl, "x", { duration: 0.45, ease: "power3" });
    const ry = gsap.quickTo(ringEl, "y", { duration: 0.45, ease: "power3" });

    let shown = false;
    let mode = "default";
    let text = "";
    let mag = null;

    const setMode = (next, t = "") => {
      if (next === mode && t === text) return;
      mode = next;
      text = t;
      labelEl.textContent = t;
      const size = next === "label" ? 110 : next === "link" ? 64 : 40;
      gsap.to(ringEl, { width: size, height: size, duration: 0.5, ease: "power3.out", overwrite: "auto" });
      gsap.to(labelEl, { opacity: next === "label" ? 1 : 0, duration: 0.3 });
      gsap.to(dotEl, { scale: next === "default" ? 1 : 0, duration: 0.3 });
    };

    const onMove = (e) => {
      if (!shown) {
        shown = true;
        gsap.to([dotEl, ringEl], { opacity: 1, duration: 0.3 });
      }
      dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY);

      const t = e.target;
      const withLabel = t.closest?.("[data-cursor]");
      if (withLabel) setMode("label", withLabel.dataset.cursor);
      else if (t.closest?.("a, button")) setMode("link");
      else setMode("default");

      if (mag) {
        const r = mag.getBoundingClientRect();
        const mx = e.clientX - (r.left + r.width / 2);
        const my = e.clientY - (r.top + r.height / 2);
        gsap.to(mag, { x: mx * 0.25, y: my * 0.25, duration: 0.4, ease: "power3.out", overwrite: "auto" });
      }
    };

    const onOver = (e) => {
      const el = e.target.closest?.(MAGNETIC);
      if (el) mag = el;
    };

    const onOut = (e) => {
      if (mag && !mag.contains(e.relatedTarget)) {
        gsap.to(mag, { x: 0, y: 0, duration: 0.8, ease: "elastic.out(1, 0.4)", overwrite: "auto" });
        mag = null;
      }
    };

    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseover", onOver);
    document.addEventListener("mouseout", onOut);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseout", onOut);
      document.documentElement.classList.remove("has-cursor");
      gsap.killTweensOf([dotEl, ringEl, labelEl]);
    };
  }, []);

  return (
    <>
      <div className="cur-dot" ref={dot} />
      <div className="cur-ring" ref={ring}>
        <span className="cur-label" ref={label} />
      </div>
    </>
  );
}
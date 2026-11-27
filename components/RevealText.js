"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function RevealText({ as: Tag = "h2", className = "", children }) {
  const ref = useRef(null);
  const words = String(children).split(" ");

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(".rt__word", {
        yPercent: 115, duration: 1.2, ease: "power4.out", stagger: 0.08,
        scrollTrigger: { trigger: ref.current, start: "top 88%" },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <Tag className={className} ref={ref}>
      {words.map((w, i) => (
        <span className="rt__mask" key={i}>
          <span className="rt__word">{w}</span>
        </span>
      ))}
    </Tag>
  );
}
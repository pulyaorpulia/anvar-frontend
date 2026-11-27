"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import RevealText from "./RevealText";

// "150+" -> { pre: "", val: "150", post: "+" }
function split(number) {
  const m = String(number).match(/^(\D*)(\d+)(.*)$/);
  return m ? { pre: m[1], val: m[2], post: m[3] } : null;
}

export default function About({ settings = {}, achievements = [], team = [], partners = [] }) {
  const root = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.utils.toArray(".stat__val").forEach((el) => {
        const target = Number(el.dataset.target);
        const obj = { v: 0 };
        el.textContent = "0";
        gsap.to(obj, {
          v: target, duration: 2, ease: "power2.out",
          onUpdate: () => { el.textContent = Math.round(obj.v); },
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        });
      });

      if (achievements.length) {
        gsap.from(".stat", {
          y: 40, opacity: 0, duration: 1, ease: "power3.out", stagger: 0.12,
          scrollTrigger: { trigger: ".stats", start: "top 85%" },
        });
      }
      if (team.length) {
        gsap.from(".member", {
          y: 60, opacity: 0, duration: 1.1, ease: "power3.out", stagger: 0.1,
          scrollTrigger: { trigger: ".team", start: "top 85%" },
        });
      }
      if (settings.about_image) {
        gsap.fromTo(
          ".ab__img",
          { clipPath: "inset(100% 0% 0% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 1.5, ease: "expo.out",
            scrollTrigger: { trigger: ".ab__img", start: "top 85%" } }
        );
      }
    }, root);

    return () => ctx.revert();
  }, [achievements, team, partners, settings.about_image]);

  return (
    <main className="ab" ref={root}>
      <p className="sec-label">Haqimda</p>
      <RevealText as="h1" className="projects__title">Men kimman</RevealText>

      <div className="ab__top">
        <p className="ab__text">
          Men grafik dizaynerman. Logotip, brending, packaging va prezentatsiyalar bilan
          ishlayman: g'oyani eslab qolinadigan vizual obrazga aylantiraman.
        </p>
        {settings.about_image && (
          <div className="ab__img">
            <Image src={settings.about_image} alt="" fill sizes="(max-width: 800px) 100vw, 40vw" style={{ objectFit: "cover" }} />
          </div>
        )}
      </div>

      {achievements.length > 0 && (
        <div className="stats">
          {achievements.map((a) => {
            const p = split(a.number);
            return (
              <div className="stat" key={a.id}>
                <div className="stat__num">
                  {p ? (
                    <>
                      {p.pre}
                      <span className="stat__val" data-target={p.val}>{p.val}</span>
                      {p.post}
                    </>
                  ) : (
                    a.number
                  )}
                </div>
                <p className="stat__label">{a.label}</p>
              </div>
            );
          })}
        </div>
      )}

      {team.length > 0 && (
        <section className="ab__sec">
          <p className="sec-label">Jamoa</p>
          <div className="team">
            {team.map((m) => (
              <div className="member" key={m.id}>
                <div className="member__photo">
                  <Image src={m.photo} alt={m.name} fill sizes="(max-width: 800px) 50vw, 25vw" />
                </div>
                <h3 className="member__name">{m.name}</h3>
                <span className="member__role">{m.role}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {partners.length > 0 && (
        <section className="ab__sec">
          <p className="sec-label">Hamkorlar</p>
          <div className="partners">
            {partners.map((p) => {
              const logo = (
                <div className="partner" key={p.id}>
                  <Image src={p.logo} alt={p.name} fill sizes="200px" style={{ objectFit: "contain" }} />
                </div>
              );
              return p.website ? (
                <a href={p.website} key={p.id} target="_blank" rel="noreferrer">{logo}</a>
              ) : (
                logo
              );
            })}
          </div>
        </section>
      )}
    </main>
  );
}
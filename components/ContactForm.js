// components/ContactForm.js
"use client";

import { useState } from "react";
import { postContact } from "../lib/contact";

export default function ContactForm() {
  const [status, setStatus] = useState("idle"); // idle | sending | done | error
  const [errors, setErrors] = useState({});

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;               // await'dan oldin saqlab olamiz
    const data = Object.fromEntries(new FormData(form));
    setStatus("sending");
    setErrors({});
    try {
      const res = await postContact(data);
      if (res.ok) {
        form.reset();
        setStatus("done");
      } else {
        setErrors(res.errors || {});
        setStatus("error");
      }
    } catch {
      setErrors({ detail: "Server bilan aloqa yo'q. Keyinroq urinib ko'ring." });
      setStatus("error");
    }
  }

  const err = (f) => errors[f] && <span className="cf__err">{[].concat(errors[f]).join(" ")}</span>;

  return (
    <form className="cf" onSubmit={onSubmit} noValidate>
      <label>Ismingiz<input name="name" required />{err("name")}</label>
      <label>Email<input name="email" type="email" required />{err("email")}</label>
      <label>Telefon (ixtiyoriy)<input name="phone" />{err("phone")}</label>
      <label>Xabar<textarea name="message" required />{err("message")}</label>

      {errors.detail && <span className="cf__err">{errors.detail}</span>}
      {status === "done" && <p className="cf__ok">Rahmat! Xabaringiz yuborildi, tez orada javob beraman.</p>}

      <button className="talk-btn" disabled={status === "sending"}>
        {status === "sending" ? "Yuborilmoqda..." : "Yuborish"}
        <span className="talk-btn__arrow">↗</span>
      </button>
    </form>
  );
}
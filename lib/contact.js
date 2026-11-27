// lib/contact.js
const API = process.env.NEXT_PUBLIC_API_URL;

export async function postContact(data) {
  const res = await fetch(`${API}/api/contact/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  const body = await res.json().catch(() => ({}));
  return { ok: res.ok, errors: res.ok ? null : body };
}
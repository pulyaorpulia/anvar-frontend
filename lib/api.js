const API = process.env.NEXT_PUBLIC_API_URL;

async function get(path) {
  try {
    const res = await fetch(`${API}/api/${path}`, { next: { revalidate: 60 } });
    if (!res.ok) {
      console.error(`API ${path}: ${res.status}`);
      return null;
    }
    return await res.json();
  } catch (e) {
    console.error(`API ${path} xato:`, e.message);
    return null;
  }
}

async function list(path) {
  const data = await get(path);
  return Array.isArray(data) ? data : [];
}

export const getProjects = () => list("projects/");
export const getServices = () => list("services/");
export const getAchievements = () => list("achievements/");
export const getTeam = () => list("team/");
export const getPartners = () => list("partners/");

export async function getSettings() {
  return (await get("settings/")) || {};
}

export async function getProject(slug) {
  return await get(`projects/${slug}/`);
}
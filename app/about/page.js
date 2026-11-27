import About from "../../components/About";
import { getSettings, getAchievements, getTeam, getPartners } from "../../lib/api";

export const metadata = { title: "Haqimda — Anvar" };

export default async function AboutPage() {
  const [settings, achievements, team, partners] = await Promise.all([
    getSettings(),
    getAchievements(),
    getTeam(),
    getPartners(),
  ]);

  return <About settings={settings} achievements={achievements} team={team} partners={partners} />;
}
import Hero from "../components/Hero";
import Marquee from "../components/Marquee";
import Projects from "../components/Projects";
import Services from "../components/Services";
import { getProjects, getServices, getSettings } from "../lib/api";

export default async function Home() {
  const [projects, services, settings] = await Promise.all([
    getProjects(),
    getServices(),
    getSettings(),
  ]);

  return (
    <main>
      <Hero image={settings.hero_image} />
      <Marquee />
      <Projects projects={projects} />
      <Services services={services} />
    </main>
  );
}
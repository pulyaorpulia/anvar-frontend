import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject } from "../../../lib/api";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = await getProject(slug);
  return { title: project ? `${project.title} — Anvar` : "Topilmadi" };
}

export default async function ProjectPage({ params }) {
  const { slug } = await params; // Next.js 16 da params Promise
  const project = await getProject(slug);
  if (!project) notFound();

  return (
    <main className="pd">
      <Link href="/" className="pd__back">← Orqaga</Link>

      <p className="sec-label">{project.category_display}</p>
      <h1 className="pd__title">{project.title}</h1>

      {project.short_description && (
        <p className="pd__lead">{project.short_description}</p>
      )}

      <div className="pd__cover">
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="100vw"
          priority
          style={{ objectFit: "cover" }}
        />
      </div>

      {project.description && (
        <p className="pd__text">{project.description}</p>
      )}

      <div className="pd__gallery">
        {project.images?.map((img) => (
          <div key={img.id} className="pd__shot">
            <Image
              src={img.image_gallery}
              alt=""
              fill
              sizes="(max-width: 800px) 100vw, 50vw"
              style={{ objectFit: "cover" }}
            />
          </div>
        ))}
      </div>
    </main>
  );
}
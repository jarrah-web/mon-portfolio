import { projects } from "@/data/projects";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Github, Globe, CheckCircle2 } from "lucide-react";
import { notFound } from "next/navigation";
import { FadeIn } from "@/components/MotionPrimitives";

export default async function ProjectDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const project = projects.find((p) => p.id === parseInt(id, 10));

  if (!project) {
    notFound();
  }

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <Link
        href="/projects"
        className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary mb-8 transition-colors"
      >
        <ArrowLeft className="h-4 w-4 mr-2" />
        Retour aux projets
      </Link>

      <FadeIn className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-12 items-center">
        <div className="relative aspect-video rounded-xl overflow-hidden border border-border bg-muted shadow-sm">
          <Image
            src={project.image}
            alt={project.name}
            fill
            className="object-cover"
            priority
          />
        </div>

        <div className="space-y-5">
          <div>
            <p className="text-sm font-medium text-primary mb-1">
              {project.role} · {project.duration}
            </p>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
              {project.name}
            </h1>
          </div>

          <p className="text-base text-muted-foreground leading-relaxed">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 rounded-md text-xs sm:text-sm font-medium bg-secondary text-secondary-foreground border border-border/60"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition-opacity"
              >
                <Github className="mr-2 h-4 w-4" />
                Code Source
              </a>
            )}
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg border border-border bg-card text-foreground text-sm font-medium hover:bg-muted transition-colors"
              >
                <Globe className="mr-2 h-4 w-4" />
                Voir la démo
              </a>
            )}
          </div>
        </div>
      </FadeIn>

      <FadeIn delay={0.1}>
        <section className="rounded-xl border border-border bg-card p-6 sm:p-8 space-y-5">
          <h2 className="text-xl sm:text-2xl font-semibold text-foreground border-b border-border pb-3">
            Fonctionnalités clés
          </h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {project.features.map((feature, index) => (
              <li key={index} className="flex items-start gap-2.5 text-sm sm:text-base text-muted-foreground">
                <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </section>
      </FadeIn>
    </main>
  );
}

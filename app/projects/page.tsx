import { projects } from "@/data/projects";
import ProjectCard from "@/components/ProjectCard";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/MotionPrimitives";

export default function ProjectsPage() {
  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <FadeIn className="max-w-2xl mb-10 sm:mb-12">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-3">
          Mes Projets
        </h1>
        <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
          Sélection de réalisations web et mobiles conçues dans le cadre de ma formation en Conception des Systèmes d&apos;Information et de mes projets personnels.
        </p>
      </FadeIn>

      {projects.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-base text-muted-foreground">Aucun projet pour le moment.</p>
        </div>
      ) : (
        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {projects.map((project) => (
            <StaggerItem key={project.id} className="h-full">
              <ProjectCard project={project} />
            </StaggerItem>
          ))}
        </StaggerContainer>
      )}
    </main>
  );
}

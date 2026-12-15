import Image from "next/image";
import Link from "next/link";
import { personalData } from "@/data/personal";
import { Award, Briefcase, CheckCircle2, Code2, Download, ExternalLink, GraduationCap, MapPin } from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/MotionPrimitives";

export default function About() {
  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16">
      {/* Bio Section */}
      <FadeIn>
        <section className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div className="md:col-span-5 space-y-4">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-border bg-muted shadow-md">
            <Image
              src="/images/profile.jpeg"
              alt={personalData.about.name}
              fill
              sizes="(max-width: 768px) 100vw, 38vw"
              className="object-cover object-top brightness-[1.03] contrast-[1.03]"
              priority
            />
          </div>

          <div className="rounded-xl border border-border bg-card p-5 space-y-3">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4 text-primary shrink-0" />
              <span>{personalData.about.location}</span>
            </div>
            <div className="text-sm font-medium text-foreground">
              {personalData.about.subtext}
            </div>
            <a
              href="/cv.pdf"
              download="CV_Mame_Diarra_Dieng.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center px-4 py-2.5 text-sm font-semibold rounded-lg bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
            >
              <Download className="mr-2 h-4 w-4" />
              Télécharger mon CV
            </a>
          </div>
        </div>

        <div className="md:col-span-7 space-y-6">
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-2">
              {personalData.about.title}
            </h1>
            <p className="text-lg font-medium text-primary">
              {personalData.about.role}
            </p>
          </div>

          <div className="space-y-4 text-base text-muted-foreground leading-relaxed">
            {personalData.about.bioParagraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <div className="rounded-xl border border-border bg-card p-6 space-y-4">
            <h2 className="text-lg font-semibold text-foreground">Compétences clés</h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {personalData.about.keyCompetencies.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                  <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        </section>
      </FadeIn>

      {/* Technical Stack */}
      <FadeIn>
        <section className="space-y-6">
        <div className="flex items-center gap-2.5 border-b border-border pb-3">
          <Code2 className="h-6 w-6 text-primary" />
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground">Compétences Techniques</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {personalData.skillCategories.map((group) => (
            <div key={group.category} className="rounded-xl border border-border bg-card p-6 space-y-4">
              <h3 className="text-base font-semibold text-foreground">{group.category}</h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 rounded-md text-xs sm:text-sm font-medium bg-secondary text-secondary-foreground border border-border/60"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
        </section>
      </FadeIn>

      {/* Experience Section */}
      <FadeIn>
        <section className="space-y-6">
        <div className="flex items-center gap-2.5 border-b border-border pb-3">
          <Briefcase className="h-6 w-6 text-primary" />
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground">Expériences & Projets</h2>
        </div>

        <div className="space-y-5">
          {personalData.experiences.map((exp) => (
            <div key={exp.id} className="rounded-xl border border-border bg-card p-6 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 className="text-lg font-semibold text-foreground">{exp.title}</h3>
                  <div className="text-sm font-medium text-primary">
                    {exp.company} · {exp.type}
                  </div>
                </div>
                <div className="text-sm text-muted-foreground sm:text-right">
                  <div>{exp.period}</div>
                  <div>{exp.location}</div>
                </div>
              </div>

              <p className="text-sm sm:text-base text-muted-foreground">{exp.description}</p>

              <ul className="space-y-1.5 text-sm text-muted-foreground list-disc list-inside">
                {exp.achievements.map((achievement, i) => (
                  <li key={i}>{achievement}</li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2 pt-1">
                {exp.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-0.5 rounded-md text-xs font-medium bg-secondary text-secondary-foreground border border-border/60"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
        </section>
      </FadeIn>

      {/* Education Section */}
      <FadeIn>
        <section className="space-y-6">
        <div className="flex items-center gap-2.5 border-b border-border pb-3">
          <GraduationCap className="h-6 w-6 text-primary" />
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground">Formation</h2>
        </div>

        <div className="space-y-5">
          {personalData.education.map((edu) => (
            <div key={edu.id} className="rounded-xl border border-border bg-card p-6 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 className="text-lg font-semibold text-foreground">{edu.degree}</h3>
                  <div className="text-sm font-medium text-primary">{edu.school}</div>
                </div>
                <div className="text-sm text-muted-foreground sm:text-right">
                  <span className="inline-block px-2.5 py-0.5 rounded-md bg-primary/10 text-primary font-medium mr-2">
                    {edu.status}
                  </span>
                  <span>{edu.period}</span>
                </div>
              </div>

              <p className="text-sm sm:text-base text-muted-foreground">{edu.description}</p>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-muted-foreground">
                {edu.highlights.map((highlight, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        </section>
      </FadeIn>

      {/* Certifications Section */}
      <section className="space-y-6">
        <FadeIn className="flex items-center justify-between border-b border-border pb-3">
          <div className="flex items-center gap-2.5">
            <Award className="h-6 w-6 text-primary" />
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground">Certifications</h2>
          </div>
          <span className="text-xs sm:text-sm text-muted-foreground">
            Institut des Algorithmes du Sénégal (IAS) & Orange Digital Center
          </span>
        </FadeIn>

        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {personalData.certifications.map((cert) => (
            <StaggerItem key={cert.id}>
              <div
                className="h-full rounded-xl border border-border bg-card p-4 sm:p-5 flex items-start justify-between gap-4 transition-colors hover:border-primary/40"
              >
                <div className="space-y-1">
                  <h3 className="text-sm sm:text-base font-semibold text-foreground">{cert.title}</h3>
                  <p className="text-xs sm:text-sm text-muted-foreground">{cert.issuer}</p>
                  {cert.credentialId && (
                    <p className="text-xs text-muted-foreground/80 font-mono">N° {cert.credentialId}</p>
                  )}
                  {cert.file && (
                    <a
                      href={cert.file}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:underline pt-1"
                    >
                      Voir l&apos;attestation (PDF)
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
                <span className="shrink-0 text-xs font-medium px-2.5 py-1 rounded-md bg-secondary text-secondary-foreground border border-border/60">
                  {cert.date}
                </span>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </section>

      {/* CTA Footer */}
      <section className="rounded-xl border border-border bg-card p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-foreground">Intéressé(e) par mon profil ?</h2>
          <p className="text-sm text-muted-foreground mt-1">
            Découvrez mes réalisations ou contactez-moi directement pour échanger sur une opportunité.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/projects"
            className="px-4 py-2.5 rounded-lg border border-border bg-background text-sm font-medium text-foreground hover:bg-muted transition-colors"
          >
            Voir mes projets
          </Link>
          <Link
            href="/contact"
            className="px-4 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition-opacity"
          >
            Me contacter
          </Link>
        </div>
      </section>
    </main>
  );
}

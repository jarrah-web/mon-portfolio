import ContactForm from "@/components/ContactForm";
import { personalData } from "@/data/personal";
import { Mail, Github, Linkedin, MapPin } from "lucide-react";
import { FadeIn } from "@/components/MotionPrimitives";

export default function ContactPage() {
  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <FadeIn className="max-w-2xl mb-10 sm:mb-12">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-3">
          Contactez-moi
        </h1>
        <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
          Vous avez une opportunité, un projet ou une question ? N&apos;hésitez pas à m&apos;écrire directement via le formulaire ou mes réseaux.
        </p>
      </FadeIn>

      <FadeIn delay={0.08} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-xl border border-border bg-card p-6 sm:p-8 space-y-6">
            <h2 className="text-xl font-semibold text-foreground">Mes Coordonnées</h2>

            <div className="space-y-5">
              <div className="flex items-start gap-4">
                <div className="p-2.5 rounded-lg bg-primary/10 text-primary shrink-0">
                  <Mail className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-medium text-foreground">Email</div>
                  <a
                    href={`mailto:${personalData.about.email}`}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors break-all"
                  >
                    {personalData.about.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-2.5 rounded-lg bg-primary/10 text-primary shrink-0">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-sm font-medium text-foreground">Localisation</div>
                  <div className="text-sm text-muted-foreground">{personalData.about.location}</div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-2.5 rounded-lg bg-primary/10 text-primary shrink-0">
                  <Github className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-medium text-foreground">GitHub</div>
                  <a
                    href={personalData.about.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-muted-foreground hover:text-primary transition-colors break-all"
                  >
                    {personalData.about.githubHandle}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-2.5 rounded-lg bg-primary/10 text-primary shrink-0">
                  <Linkedin className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-medium text-foreground">LinkedIn</div>
                  <a
                    href={personalData.about.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-muted-foreground hover:text-primary transition-colors break-all"
                  >
                    {personalData.about.linkedinHandle}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 rounded-xl border border-border bg-card p-6 sm:p-8">
          <h2 className="text-xl font-semibold text-foreground mb-6">Envoyez-moi un message</h2>
          <ContactForm />
        </div>
      </FadeIn>
    </main>
  );
}

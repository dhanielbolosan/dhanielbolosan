import { ContactForm } from "@/components/contact/contact-form";
import { Hero } from "@/components/hero/hero";
import { PageSection } from "@/components/page-section";
import { ProjectsPanel } from "@/components/projects/projects-panel";
import { SiteNav } from "@/components/site-nav";
import { Skills } from "@/components/skills/skills";
import { education } from "@/components/timeline/education.data";
import { experience } from "@/components/timeline/experience.data";
import { StaticTimeline, Timeline } from "@/components/timeline/timeline";

function App() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-8 px-4 pb-16 sm:px-6 lg:max-w-none lg:flex-row lg:justify-center lg:gap-16 lg:py-32">
      <SiteNav />
      <main className="flex min-w-0 flex-col gap-8 lg:max-w-2xl lg:flex-1">
        <Hero />
        <PageSection id="experience" title="Experience">
          <Timeline entries={experience} />
        </PageSection>
        <PageSection id="education" title="Education">
          <StaticTimeline entries={education} />
        </PageSection>
        <PageSection id="skills" title="Skills">
          <Skills />
        </PageSection>
        <PageSection id="projects" title="Projects">
          <ProjectsPanel />
        </PageSection>
        <PageSection id="contact" title="Want to chat?">
          <ContactForm />
        </PageSection>
      </main>
    </div>
  );
}

export default App;

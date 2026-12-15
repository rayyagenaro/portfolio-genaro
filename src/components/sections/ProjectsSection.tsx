import { Container } from '../layout/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { FeaturedProject } from '../project/FeaturedProject';
import { ProjectPreview, type PreviewProject } from '../project/ProjectPreview';
import { projects } from '@/src/data/projects';

const previewProjects = [
  { id: 'umrah-ontology', label: 'UmrahYuk' },
  { id: 'it-bsc', label: 'IT Dashboard' },
  { id: 'airport-forecast', label: 'Forecasting' },
].flatMap(({ id, label }): PreviewProject[] => {
  const project = projects.find((item) => item.id === id);
  if (!project?.image) return [];

  return [{ label, title: project.title, category: project.category, slug: project.slug, image: project.image }];
});

const [thesis, ...otherProjects] = projects;

export function ProjectsSection() {
  return (
    <section id="projects">
      <Container>
        <div className="projects-opening">
          <SectionHeading title="Selected projects" intro="An undergraduate thesis and four academic projects in analytics, optimization, and forecasting." />
          {previewProjects.length > 0 && <ProjectPreview projects={previewProjects} />}
        </div>
        <FeaturedProject project={thesis} lead />
        <h3 className="additional-projects-title">More projects</h3>
        <div className="featured-list">
          {otherProjects.map((project) => <FeaturedProject key={project.id} project={project} />)}
        </div>
        <details className="model-disclosure">
          <summary>Explore an interactive 3D laptop</summary>
          <iframe src="/portfolio-laptop.html" title="Interactive low-poly laptop" loading="lazy" />
          <a href="https://tevy.dev/models/laptop" target="_blank" rel="noreferrer">Laptop model by Tevy · CC0 ↗</a>
        </details>
        <aside className="many-projects" aria-label="More projects on GitHub">
          <div>
            <h3>Project archive</h3>
          </div>
          <p>Coursework, experiments, and smaller builds across web development, analytics, optimization, and information systems.</p>
          <a href="https://github.com/rayyagenaro" target="_blank" rel="noreferrer">Explore GitHub <span aria-hidden="true">↗</span></a>
        </aside>
      </Container>
    </section>
  );
}

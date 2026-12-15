/* oxlint-disable next/no-html-link-for-pages -- Native navigation avoids Vinext's production router error. */
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Container } from '@/src/components/layout/Container';
import { CaseReflection } from '@/src/components/project/CaseReflection';
import { ScreenshotGallery } from '@/src/components/project/ScreenshotGallery';
import { Tag } from '@/src/components/ui/Tag';
import { projects, umrahProject } from '@/src/data/projects';

const caseProjects = projects.filter((project) => project !== umrahProject && project.caseStudy);
type Props = { params: Promise<{ slug: string }> };

async function findProject(params: Props['params']) {
  const { slug } = await params;
  const project = caseProjects.find((item) => item.slug === slug);
  if (!project) notFound();
  return project;
}

export function generateStaticParams() {
  return caseProjects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = await findProject(params);
  const title = `${project.title} Case Study`;
  return {
    title,
    description: project.shortDescription,
    alternates: { canonical: project.caseStudy },
    openGraph: { title, description: project.shortDescription, images: project.image ? [project.image] : undefined },
  };
}

export default async function ProjectCaseStudy({ params }: Props) {
  const project = await findProject(params);
  const sections = [
    ['Problem', project.problem],
    ['Approach', project.solution],
    ['My contribution', project.contribution],
    ['Outcome', project.results],
  ];

  return (
    <main id="main" className="case-study">
      <Container>
        <header className="case-study-header">
          <a href={`/#${project.slug}`} className="case-text-link"><span aria-hidden="true">←</span> Back to projects</a>
          <p className="meta">{project.category}</p>
          <h1>{project.title}</h1>
          <p className="case-intro">{project.shortDescription}</p>
          {project.github && <a className="button secondary" href={project.github} target="_blank" rel="noreferrer">GitHub repository <span aria-hidden="true">↗</span></a>}
        </header>

        <section className="case-section" aria-labelledby="case-story-heading">
          <h2 id="case-story-heading">How it was built</h2>
          <div className="case-story-grid">
            {sections.map(([heading, description]) => description && <div key={heading}><h3>{heading}</h3><p>{description}</p></div>)}
          </div>
          <div className="tags">{project.technologies.map((tech) => <Tag key={tech}>{tech}</Tag>)}</div>
        </section>

        {project.image && (
          <section className="case-section" aria-labelledby="case-preview-heading">
            <h2 id="case-preview-heading">Project preview</h2>
            <ScreenshotGallery screenshots={[{ src: project.image, label: 'Open full mockup', alt: `Project mockup of ${project.title}` }]} />
          </section>
        )}
        {project.reflection && <CaseReflection reflection={project.reflection} />}
        <a href={`/#${project.slug}`} className="case-text-link"><span aria-hidden="true">←</span> Back to projects</a>
      </Container>
    </main>
  );
}

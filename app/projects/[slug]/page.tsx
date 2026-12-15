/* oxlint-disable next/no-html-link-for-pages -- Native navigation avoids Vinext's production router error. */
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Container } from '@/src/components/layout/Container';
import { ProjectCaseStudy } from '@/src/components/project/ProjectCaseStudy';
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

export default async function ProjectCaseStudyPage({ params }: Props) {
  const project = await findProject(params);
  return (
    <main id="main" className="case-study">
      <Container>
        <a href={`/#${project.slug}`} className="case-text-link"><span aria-hidden="true">←</span> Back to projects</a>
        <ProjectCaseStudy project={project} />
      </Container>
    </main>
  );
}

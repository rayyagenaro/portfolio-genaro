/* oxlint-disable next/no-html-link-for-pages -- Native navigation avoids Vinext's production router error. */
import type { Metadata } from 'next';
import { Container } from '@/src/components/layout/Container';
import { ProjectCaseStudy } from '@/src/components/project/ProjectCaseStudy';
import { umrahCaseStudyPath, umrahProject } from '@/src/data/projects';

export const metadata: Metadata = {
  title: 'UmrahYuk Case Study | Genaro Iswandoko',
  description: umrahProject.shortDescription,
  alternates: { canonical: umrahCaseStudyPath },
  openGraph: { title: 'UmrahYuk Case Study', description: umrahProject.shortDescription, images: ['/photos/umrahyuk-results.jpg'] },
};

export default function UmrahYukCaseStudy() {
  return (
    <main id="main" className="case-study">
      <Container>
        <a href="/#projects" className="case-text-link"><span aria-hidden="true">←</span> Back to projects</a>
        <ProjectCaseStudy project={umrahProject} />
      </Container>
    </main>
  );
}

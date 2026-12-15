/* oxlint-disable next/no-html-link-for-pages -- Native navigation avoids Vinext's production router error. */
import type { Metadata } from 'next';
import { Container } from '@/src/components/layout/Container';
import { CaseReflection } from '@/src/components/project/CaseReflection';
import { ScreenshotGallery, type ProjectScreenshot } from '@/src/components/project/ScreenshotGallery';
import { Tag } from '@/src/components/ui/Tag';
import { umrahCaseStudyPath, umrahProject, umrahUsability } from '@/src/data/projects';

export const metadata: Metadata = {
  title: 'UmrahYuk Case Study | Genaro Iswandoko',
  description: umrahProject.shortDescription,
  alternates: { canonical: umrahCaseStudyPath },
  openGraph: { title: 'UmrahYuk Case Study', description: umrahProject.shortDescription, images: ['/photos/umrahyuk-results.jpg'] },
};

const screenshots: ProjectScreenshot[] = [
  { src: '/photos/umrahyuk-catalog.jpg', label: 'Package catalog', alt: 'UmrahYuk catalog grouping packages by type with starting prices, trip durations, and availability.' },
  { src: '/photos/umrahyuk-preferences.jpg', label: 'Preference form', alt: 'UmrahYuk preference form with budget, trip duration, flight type, and hotel distance next to a live preference summary.' },
  { src: '/photos/umrahyuk-results.jpg', label: 'Recommendation and explanation', alt: 'Example Umrah Reguler recommendation that explains the hotel-distance preference and shows matching package options.' },
];

export default function UmrahYukCaseStudy() {
  return (
    <main id="main" className="case-study">
      <Container>
        <header className="case-study-header">
          <a href="/#projects" className="case-text-link"><span aria-hidden="true">←</span> Back to projects</a>
          <p className="meta">{umrahProject.category}</p>
          <h1>{umrahProject.title}</h1>
          <p className="case-intro">{umrahProject.shortDescription}</p>
          <p className="case-proof"><strong>SUS {umrahUsability.score}</strong> <span>· {umrahUsability.participants} participants · Excellent</span></p>
          {umrahProject.demo && <a className="button primary" href={umrahProject.demo} target="_blank" rel="noreferrer">View live website <span aria-hidden="true">↗</span></a>}
        </header>

        <section className="case-section" aria-labelledby="case-screenshots-heading">
          <h2 id="case-screenshots-heading">Inside UmrahYuk</h2>
          <ScreenshotGallery screenshots={screenshots} />
        </section>

        <section className="case-section case-story" aria-labelledby="case-story-heading">
          <h2 id="case-story-heading">How the recommendation works</h2>
          <div className="case-story-grid">
            <div>
              <h3>Finding a suitable package</h3>
              <p>{umrahProject.problem} The form collects preferences such as budget, trip duration, direct or transit flights, and maximum distance from the hotel to the mosque.</p>
            </div>
            <div>
              <h3>Making the rules visible</h3>
              <p>{umrahProject.solution} In the example above, a maximum hotel distance of 300 metres narrows the options. The result explains why Umrah Reguler was selected and lets the traveler compare matching and nearby alternatives.</p>
            </div>
            <div>
              <h3>My contribution</h3>
              <p>{umrahProject.contribution}</p>
              <div className="tags">{umrahProject.technologies.map((tech) => <Tag key={tech}>{tech}</Tag>)}</div>
            </div>
            <div>
              <h3>Evaluation</h3>
              <p>{umrahProject.results}</p>
            </div>
          </div>
        </section>
        {umrahProject.reflection && <CaseReflection reflection={umrahProject.reflection} />}
        <a href="/#projects" className="case-text-link"><span aria-hidden="true">←</span> Back to projects</a>
      </Container>
    </main>
  );
}

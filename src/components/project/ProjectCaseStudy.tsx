import type { Project } from '@/src/types';
import { umrahProject, umrahUsability } from '@/src/data/projects';
import { Tag } from '../ui/Tag';
import { CaseReflection } from './CaseReflection';
import { ScreenshotGallery, type ProjectScreenshot } from './ScreenshotGallery';

const umrahScreenshots: ProjectScreenshot[] = [
  { src: '/photos/umrahyuk-catalog.jpg', label: 'Package catalog', alt: 'UmrahYuk catalog grouping packages by type with starting prices, trip durations, and availability.' },
  { src: '/photos/umrahyuk-preferences.jpg', label: 'Preference form', alt: 'UmrahYuk preference form with budget, trip duration, flight type, and hotel distance next to a live preference summary.' },
  { src: '/photos/umrahyuk-results.jpg', label: 'Recommendation and explanation', alt: 'Example Umrah Reguler recommendation that explains the hotel-distance preference and shows matching package options.' },
];

export function ProjectCaseStudy({ project, presentation = 'page' }: { project: Project; presentation?: 'page' | 'dialog' }) {
  const featured = project.id === umrahProject.id;
  const Heading = presentation === 'dialog' ? 'h2' : 'h1';
  const prefix = `case-${presentation}-${project.slug}`;
  const screenshots = featured ? umrahScreenshots : project.image
    ? [{ src: project.image, label: 'Open full mockup', alt: `Project mockup of ${project.title}` }]
    : [];
  const story = featured ? [
    ['Finding a suitable package', `${project.problem} The form collects preferences such as budget, trip duration, direct or transit flights, and maximum distance from the hotel to the mosque.`],
    ['Making the rules visible', `${project.solution} In the example above, a maximum hotel distance of 300 metres narrows the options. The result explains why Umrah Reguler was selected and lets the traveler compare matching and nearby alternatives.`],
    ['My contribution', project.contribution],
    ['Evaluation', project.results],
  ] : [
    ['Problem', project.problem],
    ['Approach', project.solution],
    ['My contribution', project.contribution],
    ['Outcome', project.results],
  ];
  const gallery = screenshots.length > 0 && (
    <section className="case-section" aria-labelledby={`${prefix}-gallery`}>
      <h2 id={`${prefix}-gallery`}>{featured ? 'Inside UmrahYuk' : 'Project preview'}</h2>
      <ScreenshotGallery screenshots={screenshots} idPrefix={`${prefix}-screenshot`} />
    </section>
  );

  return (
    <>
      <header className="case-study-header">
        <p className="meta">{project.category}</p>
        <Heading id={`${prefix}-title`} className="case-title">{project.title}</Heading>
        <p className="case-intro">{project.shortDescription}</p>
        {featured && <p className="case-proof"><strong>SUS {umrahUsability.score}</strong> <span>· {umrahUsability.participants} participants · Excellent</span></p>}
        {project.demo && <a className="button primary" href={project.demo} target="_blank" rel="noreferrer">View live website <span aria-hidden="true">↗</span></a>}
        {project.github && <a className="button secondary" href={project.github} target="_blank" rel="noreferrer">GitHub repository <span aria-hidden="true">↗</span></a>}
      </header>

      {featured && gallery}
      <section className="case-section" aria-labelledby={`${prefix}-story`}>
        <h2 id={`${prefix}-story`}>{featured ? 'How the recommendation works' : 'How it was built'}</h2>
        <div className="case-story-grid">
          {story.map(([heading, description]) => description && <div key={heading}><h3>{heading}</h3><p>{description}</p></div>)}
        </div>
        <div className="tags">{project.technologies.map((tech) => <Tag key={tech}>{tech}</Tag>)}</div>
      </section>
      {!featured && gallery}
      {project.reflection && <CaseReflection reflection={project.reflection} headingId={`${prefix}-reflection`} />}
    </>
  );
}

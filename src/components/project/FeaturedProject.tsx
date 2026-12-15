/* oxlint-disable next/no-img-element -- Vinext's next/image runtime currently breaks client hydration. */
import type { Project } from '@/src/types';
import { Tag } from '../ui/Tag';

export function FeaturedProject({ project, lead = false }: { project: Project; lead?: boolean }) {
  const Heading = lead ? 'h3' : 'h4';
  const links = (project.demo || project.github || project.caseStudy) && (
    <div className="project-links" aria-label={`${project.title} links`}>
      {project.caseStudy && <a href={project.caseStudy} data-case-study={project.slug} aria-haspopup="dialog" aria-label={`Read case study: ${project.title}`}>Read case study <span aria-hidden="true">→</span></a>}
      {project.demo && <a href={project.demo} target="_blank" rel="noreferrer">View live website <span aria-hidden="true">↗</span></a>}
      {project.github && <a href={project.github} target="_blank" rel="noreferrer">GitHub repository <span aria-hidden="true">↗</span></a>}
    </div>
  );
  const details = (
    <dl>
      <div><dt>Problem</dt><dd>{project.problem}</dd></div>
      <div><dt>Approach</dt><dd>{project.solution}</dd></div>
      <div><dt>Contribution</dt><dd>{project.contribution}</dd></div>
    </dl>
  );

  return (
    <article id={project.slug} className={`featured-project${lead ? ' featured-project-lead' : ' featured-project-compact'}`}>
      {!lead && project.image && (
        <figure className="compact-project-visual">
          <img src={project.image} alt={`Mockup of ${project.title}`} loading="lazy" decoding="async" />
        </figure>
      )}
      <div className="project-copy">
        <header className="project-intro">
          <p className="meta">{project.category}</p>
          <Heading>{project.title}</Heading>
          <p className="project-summary">{project.shortDescription}</p>
        </header>
        <p className="project-outcome"><strong>Result</strong> {project.results}</p>
        {links}
        {lead ? (
          <>
            {details}
            <div className="tags">{project.technologies.map((tech) => <Tag key={tech}>{tech}</Tag>)}</div>
          </>
        ) : (
          <details className="project-disclosure">
            <summary aria-label={`Project details: ${project.title}`}>Project details</summary>
            {details}
            <div className="tags">{project.technologies.map((tech) => <Tag key={tech}>{tech}</Tag>)}</div>
          </details>
        )}
      </div>
    </article>
  );
}

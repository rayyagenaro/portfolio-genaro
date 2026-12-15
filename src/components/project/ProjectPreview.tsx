'use client';

/* oxlint-disable next/no-img-element -- Vinext's next/image runtime currently breaks client hydration. */
import { useState, type PointerEvent } from 'react';

export interface PreviewProject {
  label: string;
  title: string;
  category: string;
  slug: string;
  image: string;
  caseStudy?: string;
  model?: string;
}

export function ProjectPreview({ projects }: { projects: PreviewProject[] }) {
  const [selected, setSelected] = useState(0);
  const project = projects[selected];

  function tiltPreview(event: PointerEvent<HTMLSpanElement>) {
    if (event.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const stage = event.currentTarget;
    const bounds = stage.getBoundingClientRect();
    const horizontal = (event.clientX - bounds.left) / bounds.width - 0.5;
    const vertical = (event.clientY - bounds.top) / bounds.height - 0.5;
    stage.style.setProperty('--tilt-x', `${vertical * -18}deg`);
    stage.style.setProperty('--tilt-y', `${horizontal * 22}deg`);
  }

  function resetPreview(event: PointerEvent<HTMLSpanElement>) {
    event.currentTarget.style.removeProperty('--tilt-x');
    event.currentTarget.style.removeProperty('--tilt-y');
  }

  return (
    <div className="project-preview-gallery">
      {project.model ? (
        <iframe className="project-preview-model" src={project.model} title="Interactive 3D preview of the UmrahYuk preference form" loading="lazy" />
      ) : (
        <span className="project-preview-stage" onPointerMove={tiltPreview} onPointerLeave={resetPreview} onPointerCancel={resetPreview}>
          <span className="project-preview-plane">
            <img key={project.slug} src={project.image} alt="" decoding="async" loading="lazy" />
          </span>
        </span>
      )}
      <a className="project-preview-link" href={project.caseStudy ?? `#${project.slug}`} data-case-study={project.caseStudy ? project.slug : undefined} aria-haspopup={project.caseStudy ? 'dialog' : undefined} aria-label={`Read case study: ${project.title}`}>
        <span className="project-preview-caption" aria-live="polite" aria-atomic="true">
          <span className="meta">{project.category}</span>
          <strong>{project.title}</strong>
        </span>
        <span className="project-preview-arrow" aria-hidden="true">→</span>
      </a>
      <fieldset className="project-preview-controls">
        <legend className="sr-only">Choose a project preview</legend>
        {projects.map((item, index) => (
          <button key={item.slug} type="button" aria-pressed={index === selected} onClick={() => setSelected(index)}>
            {item.label}
          </button>
        ))}
      </fieldset>
    </div>
  );
}

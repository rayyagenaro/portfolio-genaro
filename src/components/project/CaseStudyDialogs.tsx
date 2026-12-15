import { projects } from '@/src/data/projects';
import { CaseStudyDialogNavigation } from './CaseStudyDialogNavigation';
import { ProjectCaseStudy } from './ProjectCaseStudy';

export function CaseStudyDialogs() {
  return (
    <>
      <CaseStudyDialogNavigation />
      {projects.filter((project) => project.caseStudy).map((project) => (
        <dialog key={project.slug} id={`case-dialog-${project.slug}`} className="case-modal" aria-labelledby={`case-dialog-${project.slug}-title`}>
          <div className="case-modal-toolbar">
            <span>Case study</span>
            <form method="dialog"><button className="button secondary" type="submit" autoFocus>Close</button></form>
          </div>
          <article className="case-modal-content">
            <ProjectCaseStudy project={project} presentation="dialog" />
          </article>
        </dialog>
      ))}
    </>
  );
}

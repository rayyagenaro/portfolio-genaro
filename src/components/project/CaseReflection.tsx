import type { Project } from '@/src/types';

export function CaseReflection({ reflection }: { reflection: NonNullable<Project['reflection']> }) {
  return (
    <section className="case-section" aria-labelledby="case-reflection-heading">
      <h2 id="case-reflection-heading">Reflection</h2>
      <div className="case-story-grid">
        <div><h3>Takeaway</h3><p>{reflection.takeaway}</p></div>
        <div><h3>What I’d test next</h3><p>{reflection.nextStep}</p></div>
      </div>
    </section>
  );
}

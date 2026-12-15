/* oxlint-disable next/no-img-element -- Vinext's next/image runtime currently breaks client hydration. */
import { Container } from '../layout/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { profile } from '@/src/data/profile';

export function AboutSection() {
  return (
    <section id="about">
      <Container>
        <SectionHeading title="About me" />
        <div className="about-grid">
          <div className="about-portraits">
            <figure className="about-portrait-primary">
              <img src="/photos/profile1.webp" alt="Genaro after his undergraduate thesis defense at ITS" loading="lazy" decoding="async" />
              <figcaption>After my undergraduate thesis defense at ITS.</figcaption>
            </figure>
            <div className="about-portrait-secondary">
              <img className="about-portrait-formal" src="/photos/profile4formal.webp" alt="Formal portrait of Rayya Genaro" loading="lazy" decoding="async" />
              <img src="/photos/profile2.webp" alt="Genaro at the beach at sunset" loading="lazy" decoding="async" />
            </div>
          </div>
          <div className="about-copy">
            <p className="about-lead">I build web applications and data tools for teams that manage training, operations, and reporting.</p>
            <p>{profile.about}</p>
            <div className="facts">
              <div><span>Based in</span><b>{profile.location}</b></div>
              <div><span>Education</span><b>Information Systems, ITS</b></div>
              <div><span>Languages</span><b>Bahasa Indonesia (native) · English (fluent, ITS TEFL 520)</b></div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

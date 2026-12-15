import { Container } from '../layout/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { profile } from '@/src/data/profile';
import { AboutPhotoCarousel } from './AboutPhotoCarousel';

export function AboutSection() {
  return (
    <section id="about">
      <Container>
        <SectionHeading title="About me" />
        <div className="about-grid">
          <AboutPhotoCarousel />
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

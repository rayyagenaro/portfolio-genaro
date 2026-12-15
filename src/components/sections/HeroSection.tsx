/* oxlint-disable next/no-img-element -- The portrait is an existing optimized WebP. */
import { Container } from '../layout/Container';
import { profile } from '@/src/data/profile';
import { umrahCaseStudyPath, umrahProject, umrahUsability } from '@/src/data/projects';

export function HeroSection() {
  return (
    <section id="home" className="hero">
      <Container>
        <div className="hero-copy">
          <div className="hero-body">
            <h1><span>Athaalla Rayya</span> Genaro Iswandoko</h1>
            <p className="role">{profile.positioningTagline}</p>
            <p className="hero-intro">{profile.shortIntro}</p>
            <div className="hero-actions">
              <a className="button primary" href="#projects">View projects</a>
              <a className="button secondary" href={profile.resumeUrl} download>Download CV</a>
            </div>
          </div>
          <div className="hero-portrait">
            <img src="/photos/profile-formal-cutout.webp" alt="Formal portrait of Rayya Genaro" width="1000" height="1000" fetchPriority="high" />
          </div>
        </div>
        <div className="hero-project-note">
          <p><strong>{umrahProject.title}</strong> <span>SUS {umrahUsability.score} · {umrahUsability.participants} participants</span></p>
          <a href={umrahCaseStudyPath} data-case-study={umrahProject.slug} aria-haspopup="dialog" aria-label={`Read case study: ${umrahProject.title}`}>Read case study <span aria-hidden="true">→</span></a>
        </div>
      </Container>
    </section>
  );
}

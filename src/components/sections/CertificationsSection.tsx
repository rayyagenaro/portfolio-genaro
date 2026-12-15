import { Container } from '../layout/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { certifications } from '@/src/data/certifications';

export function CertificationsSection() {
  return (
    <section id="certifications">
      <Container>
        <SectionHeading title="Certifications" />
        <div className="cert-list">
          {certifications.map((item) => (
            <article key={item.id}>
              <div>
                <p className="meta">{item.issuer}{item.issued && ` · ${item.issued}`}</p>
                <h3>{item.name}</h3>
                <p>{item.summary}</p>
                {item.credentialUrl && (
                  <a href={item.credentialUrl} target="_blank" rel="noreferrer" aria-label={`View credential for ${item.name}`}>View credential ↗</a>
                )}
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

import type { Experience } from '@/src/types';

export const experience: Experience[] = [
  {
    id: 'pt-pal-indonesia', company: 'PT PAL Indonesia', position: 'Learning Management Systems (LMS) Developer Intern', period: 'Sep 2026 - Present',
    summary: 'Develop and maintain an internal Learning & Development platform. Joined PT PAL Indonesia through MagangHub Kemnaker Batch 2.',
    responsibilities: [
      'Built a searchable course catalog, content versioning, question banks, assessments, and supervisor review for the e-learning module.',
      'Built training workflows from registration and scheduling through attendance, testing, feedback, and certificate issuance.',
      'Load-tested attendance submissions with k6 at 50, 75, and 100 simulated users, profiled dashboard requests, and handled Docker releases and post-deployment checks.',
    ],
    technologies: ['Laravel', 'PostgreSQL', 'k6', 'Docker'],
  },
  {
    id: 'ika-maju-sejahtera', company: 'PT IKA Maju Sejahtera (PLN)', position: 'PLTS Data Survey Engineer Intern', period: 'Jun - Sep 2026',
    summary: 'Processed and validated geospatial survey data for rural electrification planning across Indonesia\'s 3T regions.',
    responsibilities: ['Automated coordinate validation, point-in-polygon analysis, and administrative matching.', 'Combined boundary, population, elevation, and soil data for spatial analysis.', 'Built interactive Web GIS tools for exploration and reporting.'],
    impact: 'Processed geospatial data for 485 remote locations in Indonesia’s 3T regions.',
    technologies: ['Python', 'GeoPandas', 'GeoJSON', 'Folium', 'Web GIS'],
  },
  {
    id: 'bank-indonesia', company: 'Bank Indonesia KpW Jawa Timur', position: 'Software Developer Intern', period: 'Jul - Aug 2025',
    summary: 'Built internal dashboards and administration tools to improve operational monitoring and workflows.',
    responsibilities: ['Designed MySQL schemas and integrated REST APIs.', 'Tested and optimized application reliability.', 'Translated cross-unit business needs into technical workflows.'],
    impact: 'Implemented Role-Based Access Control for stronger data security and access accuracy.',
    technologies: ['Next.js', 'React', 'MySQL', 'REST API', 'RBAC'],
  },
  {
    id: 'piramida', company: 'Piramida Teknologi Informasi', position: 'Information Technology Intern', period: 'Jan - Mar 2025',
    summary: 'Digitalized PT Pembangkitan Jawa-Bali business processes through functional workflow applications.',
    responsibilities: ['Mapped relational data flows between BPMN models and backend requirements.', 'Converted client requirements into structured technical documentation.', 'Tested workflow schemas before deployment.'],
    impact: 'Delivered BPMN-based process digitalization for PJB.',
    technologies: ['JavaScript', 'Camunda BPMN Modeler', 'BPMN', 'System Analysis'],
  },
];

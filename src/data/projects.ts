import type { Project } from '@/src/types';

export const umrahUsability = { score: 84.38, participants: 30 };
export const umrahCaseStudyPath = '/projects/umrahyuk';

export const umrahProject: Project = {
    id: 'umrah-ontology', slug: 'umrah-ontology', title: 'UmrahYuk', category: 'Undergraduate Thesis', featured: true,
    shortDescription: 'An ontology-based tool for finding Umrah packages by budget, flight preferences, and hotel distance.',
    problem: 'Travelers need a clearer way to match package options with their individual needs.',
    solution: 'An ontology models relationships between travelers, hotels, and flights. SWRL rules filter packages against the traveler’s preferences.',
    contribution: 'Modeled the domain in Protégé, wrote the SWRL rules, and built the Next.js and MySQL application.',
    technologies: ['Next.js', 'MySQL', 'Protégé', 'SWRL'],
    results: `Scored 1.00 on the Content Validity Index in expert review and ${umrahUsability.score} on the System Usability Scale with ${umrahUsability.participants} users (Excellent).`,
    image: '/photos/mockup_ta.png',
    demo: 'https://intip.in/WebsiteGenaro',
    caseStudy: umrahCaseStudyPath,
    reflection: {
      takeaway: 'The usability score captures how participants experienced the tool. The explanation beside each recommendation serves a different purpose: it lets travelers see which preference shaped the result before they compare packages.',
      nextStep: 'Test a no-match scenario with tighter budgets and multiple hard constraints. Check whether travelers can tell which preferences to relax and whether they understand the difference between rule matches and nearby alternatives.',
    },
};

export const projects: Project[] = [
  umrahProject,
  {
    id: 'it-bsc', slug: 'it-balanced-scorecard', title: 'IT Balanced Scorecard Performance Dashboard', category: 'Business Intelligence', featured: true,
    shortDescription: 'An academic team project for monitoring IT performance at PT Sandya Networks Indonesia with simulated data.',
    problem: 'IT performance needed a consistent view across headquarters and regional branches.',
    solution: 'An interactive Power BI dashboard maps KPIs across four IT-BSC perspectives with drill-down analysis.',
    contribution: 'Defined KPIs across four IT-BSC perspectives, generated simulated data, and developed Power BI visuals and drill-downs.',
    technologies: ['Microsoft Power BI', 'IT-BSC', 'ADDIE', 'Data Modeling'],
    results: 'Delivered separate dashboard views for headquarters and the East Java branch, with KPI trends, filters, and drill-downs.',
    image: '/photos/mockup_meoti.png',
    caseStudy: '/projects/it-balanced-scorecard',
    reflection: {
      takeaway: 'A shared KPI definition comes before a shared dashboard. Keeping headquarters and branch views separate lets each audience start with the right scope, while drill-downs make it possible to trace a trend to a more specific view.',
      nextStep: 'Replace the simulated inputs with approved operational data. Confirm each KPI owner, target, and update cadence before asking a headquarters user and a branch user to trace the same exception.',
    },
  },
  {
    id: 'vehicle-routing', slug: 'vehicle-routing-optimization', title: 'Vehicle Routing Optimization System', category: 'Optimization & Algorithms', featured: true,
    shortDescription: 'A comparative routing system for multiple delivery scenarios.',
    problem: 'Delivery routes require shorter distances while respecting different transportation constraints.',
    solution: 'A Python system compares Genetic Algorithm, Ant Colony Optimization, and 2-Opt methods.',
    contribution: 'Implemented the algorithms, ran comparative efficiency analysis, and engineered route visualizations.',
    technologies: ['Python', 'Genetic Algorithm', 'Ant Colony Optimization', '2-Opt'],
    results: 'Comparative efficiency analysis with route visualization across multiple scenarios.',
    image: '/photos/mockup_sc.png',
    github: 'https://github.com/rayyagenaro/Project-VRP-GA-ACO-2-Opt',
    caseStudy: '/projects/vehicle-routing-optimization',
    reflection: {
      takeaway: 'Route length is only one part of comparing heuristics. A route visualization helps make trade-offs inspectable by showing where the stops move when the scenario or method changes.',
      nextStep: 'Run the stochastic methods repeatedly under the same time budget and report the spread in route length, runtime, and feasible solutions for each scenario.',
    },
  },
  {
    id: 'admission-bi', slug: 'university-admission-bi', title: 'University Admission BI Dashboard', category: 'Business Intelligence', featured: true,
    shortDescription: 'Automated ETL and Power BI reporting for regional, participant, demographic, and KPI analysis.',
    problem: 'Admission data needs a consolidated view for regional, participant, demographic, and KPI analysis.',
    solution: 'A Pentaho ETL workflow prepares the data for an interactive Power BI dashboard.',
    contribution: 'Built the ETL flow, data model, and dashboard views from ingestion through reporting.',
    technologies: ['Microsoft Power BI', 'Pentaho Data Integration', 'ETL', 'Data Visualization'],
    results: 'Unified admission reporting across regional distribution, participant profiles, demographics, and core KPIs.',
    image: '/photos/mockup_dlh.png',
    caseStudy: '/projects/university-admission-bi',
    reflection: {
      takeaway: 'The dashboard depends on how applicants, regions, and categories are defined upstream. A consistent ETL flow gives the regional and demographic views a common starting point.',
      nextStep: 'Add reconciliation checks between source totals and reported totals, plus checks for duplicate applicants and missing demographic values. Document how records with unknown regions appear in the report.',
    },
  },
  {
    id: 'airport-forecast', slug: 'airport-passenger-forecast', title: 'Airport Passenger Forecasting System', category: 'Data Science', featured: true,
    shortDescription: 'Domestic passenger forecasting with seasonal analysis across SARIMA, LSTM, and hybrid models.',
    problem: 'Seasonal passenger demand requires a forecast that can capture both statistical patterns and nonlinear behavior.',
    solution: 'A comparative forecasting workflow evaluates SARIMA, LSTM, and hybrid SARIMA-LSTM models.',
    contribution: 'Prepared the time-series data, explored seasonal patterns, trained the models, and compared their forecasts.',
    technologies: ['Python', 'SARIMA', 'LSTM', 'Hybrid SARIMA-LSTM', 'EDA'],
    results: 'Compared model accuracy using MSE, MAE, MAPE, and R², and produced a forecast for domestic passenger demand.',
    image: '/photos/mockup_pap.png',
    github: 'https://github.com/rayyagenaro/Project-Airport-Passenger-Forecasting',
    caseStudy: '/projects/airport-passenger-forecast',
    reflection: {
      takeaway: 'The model comparison raises a practical question about where errors occur. A single aggregate score can make misses in seasonal peaks harder to see, even when those peaks matter for planning.',
      nextStep: 'Compare the models with a seasonal naive baseline using rolling forecast windows. Break down errors by horizon and peak season so the cost of extra model complexity can be judged in context.',
    },
  },
];

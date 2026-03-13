// Job Role Requirements Database
// Store detailed requirements for each job role

export interface JobRoleRequirement {
  title: string;
  icon: string;
  color: string;
  requiredSkills: string[];
  niceToHaveSkills: string[];
  technicalCompetencies: string[];
  responsibilities: string[];
  keyTerms: string[];
  tools: string[];
  educationTips: string;
  experienceTips: string;
}

export const jobRoleRequirements: Record<string, JobRoleRequirement> = {
  'software-developer': {
    title: 'Software Developer',
    icon: '💻',
    color: '#3B82F6',
    requiredSkills: ['JavaScript', 'TypeScript', 'React', 'Node.js', 'Git', 'HTML/CSS', 'REST APIs', 'Database Management'],
    niceToHaveSkills: ['Docker', 'AWS', 'GraphQL', 'CI/CD', 'Agile'],
    technicalCompetencies: [
      'Write clean, maintainable code',
      'Debug and troubleshoot issues',
      'Version control with Git',
      'API integration',
      'Database design and queries'
    ],
    responsibilities: [
      'Develop and maintain web applications',
      'Collaborate with cross-functional teams',
      'Participate in code reviews',
      'Write technical documentation',
      'Optimize application performance'
    ],
    keyTerms: ['Full-stack', 'Front-end', 'Back-end', 'Web Development', 'Software Engineering', 'Agile', 'Scrum'],
    tools: ['VS Code', 'Git', 'GitHub/GitLab', 'Postman', 'Chrome DevTools'],
    educationTips: 'Include projects, technologies used, and your role in development',
    experienceTips: 'Quantify impact: "Improved performance by X%", "Reduced load time by Y%"'
  },
  'data-scientist': {
    title: 'Data Scientist',
    icon: '📊',
    color: '#10B981',
    requiredSkills: ['Python', 'R', 'SQL', 'Machine Learning', 'Statistics', 'Data Visualization', 'Pandas', 'NumPy'],
    niceToHaveSkills: ['TensorFlow', 'PyTorch', 'Spark', 'Tableau', 'Power BI'],
    technicalCompetencies: [
      'Statistical analysis and modeling',
      'Data cleaning and preprocessing',
      'Build predictive models',
      'Create data visualizations',
      'Hypothesis testing'
    ],
    responsibilities: [
      'Analyze large datasets',
      'Develop machine learning models',
      'Present insights to stakeholders',
      'Design experiments and A/B tests',
      'Collaborate with engineering teams'
    ],
    keyTerms: ['Predictive modeling', 'Data mining', 'A/B testing', 'Statistical analysis', 'Deep Learning', 'NLP'],
    tools: ['Jupyter', 'Python', 'R Studio', 'SQL', 'Tableau'],
    educationTips: 'Highlight statistics courses, ML projects, and research work',
    experienceTips: 'Mention specific models built, accuracy achieved, business impact'
  },
  'ml-engineer': {
    title: 'ML Engineer',
    icon: '🤖',
    color: '#8B5CF6',
    requiredSkills: ['Python', 'TensorFlow', 'PyTorch', 'Deep Learning', 'NLP', 'Computer Vision', 'Model Deployment'],
    niceToHaveSkills: ['Kubernetes', 'Docker', 'MLOps', 'AWS SageMaker', 'Azure ML'],
    technicalCompetencies: [
      'Design neural network architectures',
      'Train and optimize models',
      'Deploy models to production',
      'Model monitoring and maintenance',
      'Feature engineering'
    ],
    responsibilities: [
      'Build scalable ML pipelines',
      'Optimize model performance',
      'Deploy models at scale',
      'Monitor model drift',
      'Research new ML techniques'
    ],
    keyTerms: ['Model deployment', 'Neural networks', 'Production ML', 'MLOps', 'Training', 'Inference'],
    tools: ['TensorFlow', 'PyTorch', 'Keras', 'MLflow', 'Docker'],
    educationTips: 'Showcase ML projects, publications, and competitions (Kaggle)',
    experienceTips: 'Include model metrics, deployment scale, latency improvements'
  },
  'frontend-developer': {
    title: 'Frontend Developer',
    icon: '🎨',
    color: '#EC4899',
    requiredSkills: ['HTML', 'CSS', 'JavaScript', 'React', 'Vue.js', 'Responsive Design', 'Browser DevTools'],
    niceToHaveSkills: ['Next.js', 'Tailwind', 'Webpack', 'TypeScript', 'Figma'],
    technicalCompetencies: [
      'Create responsive layouts',
      'Implement interactive UI components',
      'Optimize for performance',
      'Ensure cross-browser compatibility',
      'Accessibility implementation'
    ],
    responsibilities: [
      'Build user interfaces',
      'Implement designs from Figma/Sketch',
      'Optimize page load times',
      'Ensure mobile-first design',
      'Maintain design systems'
    ],
    keyTerms: ['User experience', 'Accessibility', 'Mobile-first', 'UI/UX', 'Component library', 'Design system'],
    tools: ['VS Code', 'Figma', 'Chrome DevTools', 'Git', 'npm/yarn'],
    educationTips: 'Include portfolio link, showcase UI projects',
    experienceTips: 'Mention specific frameworks, performance improvements, user metrics'
  },
  'backend-developer': {
    title: 'Backend Developer',
    icon: '⚙️',
    color: '#F59E0B',
    requiredSkills: ['Java', 'Python', 'Node.js', 'Microservices', 'Database Design', 'REST APIs', 'SQL'],
    niceToHaveSkills: ['Redis', 'RabbitMQ', 'Elasticsearch', 'Kafka', 'MongoDB'],
    technicalCompetencies: [
      'Design scalable APIs',
      'Database optimization',
      'Server-side logic',
      'Caching strategies',
      'Security best practices'
    ],
    responsibilities: [
      'Build server-side applications',
      'Design database schemas',
      'Implement authentication/authorization',
      'Optimize query performance',
      'Integrate third-party services'
    ],
    keyTerms: ['System design', 'Scalability', 'High availability', 'Microservices', 'API design', 'Cloud'],
    tools: ['IntelliJ', 'Postman', 'Docker', 'MySQL/PostgreSQL', 'Redis'],
    educationTips: 'Highlight system design courses, database projects',
    experienceTips: 'Quantify: "Handled X requests/sec", "Reduced latency by Y%"'
  },
  'devops-engineer': {
    title: 'DevOps Engineer',
    icon: '🚀',
    color: '#EF4444',
    requiredSkills: ['Linux', 'Docker', 'Kubernetes', 'CI/CD', 'AWS', 'Terraform', 'Monitoring'],
    niceToHaveSkills: ['Ansible', 'Prometheus', 'Grafana', 'Jenkins', 'Azure'],
    technicalCompetencies: [
      'Infrastructure as Code',
      'Container orchestration',
      'Automated deployments',
      'Monitoring and logging',
      'Cloud architecture'
    ],
    responsibilities: [
      'Manage cloud infrastructure',
      'Automate deployment pipelines',
      'Monitor system health',
      'Implement security measures',
      'Troubleshoot production issues'
    ],
    keyTerms: ['Infrastructure as Code', 'Automation', 'Cloud native', 'SRE', 'Containers', 'Orchestration'],
    tools: ['AWS Console', 'Docker', 'Kubernetes', 'Terraform', 'Jenkins'],
    educationTips: 'Include certifications (AWS, Kubernetes), automation projects',
    experienceTips: 'Mention uptime improvements, deployment frequency, cost savings'
  },
  'sales-executive': {
    title: 'Sales Executive',
    icon: '💼',
    color: '#14B8A6',
    requiredSkills: ['Communication', 'Negotiation', 'CRM', 'Lead Generation', 'Presentation', 'Client Relations'],
    niceToHaveSkills: ['Salesforce', 'HubSpot', 'Cold Calling', 'LinkedIn Sales Navigator'],
    technicalCompetencies: [
      'Prospect and qualify leads',
      'Conduct product demonstrations',
      'Negotiate contracts',
      'Manage sales pipeline',
      'Close deals'
    ],
    responsibilities: [
      'Generate new business',
      'Build client relationships',
      'Meet/exceed sales targets',
      'Prepare sales presentations',
      'Maintain CRM records'
    ],
    keyTerms: ['Revenue growth', 'Pipeline management', 'Customer acquisition', 'Quota achievement', 'B2B Sales'],
    tools: ['Salesforce', 'HubSpot', 'LinkedIn', 'Zoom', 'Microsoft Office'],
    educationTips: 'Highlight sales achievements, competitions won',
    experienceTips: 'Quantify: "Exceeded quota by X%", "Generated $Y in revenue"'
  },
  'business-development': {
    title: 'Business Development Manager',
    icon: '📈',
    color: '#0EA5E9',
    requiredSkills: ['Strategic Planning', 'Market Analysis', 'Partnerships', 'Networking', 'Contract Negotiation'],
    niceToHaveSkills: ['Public speaking', 'Financial modeling', 'Industry knowledge'],
    technicalCompetencies: [
      'Identify market opportunities',
      'Develop business strategies',
      'Negotiate partnerships',
      'Analyze market trends',
      'Build stakeholder relationships'
    ],
    responsibilities: [
      'Research new markets',
      'Develop strategic partnerships',
      'Create business proposals',
      'Attend industry events',
      'Drive revenue growth'
    ],
    keyTerms: ['Business growth', 'Market expansion', 'Strategic partnerships', 'Revenue streams', 'B2B'],
    tools: ['CRM software', 'LinkedIn', 'Market research tools', 'Presentation software'],
    educationTips: 'Include business strategy projects, case competitions',
    experienceTips: 'Mention deals closed, partnerships formed, market share growth'
  },
  'electronics-technician': {
    title: 'Electronics Technician',
    icon: '🔌',
    color: '#F97316',
    requiredSkills: ['Circuit Testing', 'Soldering', 'Multimeter', 'Electrical Safety', 'Troubleshooting', 'Blueprint Reading'],
    niceToHaveSkills: ['PLC', 'AutoCAD', 'OSHA certification', 'Fiber optics'],
    technicalCompetencies: [
      'Test electronic circuits',
      'Repair electronic equipment',
      'Read technical schematics',
      'Use test equipment',
      'Follow safety protocols'
    ],
    responsibilities: [
      'Install electronic systems',
      'Perform preventive maintenance',
      'Diagnose equipment failures',
      'Document repairs',
      'Ensure quality standards'
    ],
    keyTerms: ['Quality control', 'Preventive maintenance', 'Safety compliance', 'Technical documentation', 'Testing'],
    tools: ['Multimeter', 'Oscilloscope', 'Soldering station', 'Hand tools', 'Test equipment'],
    educationTips: 'List technical certifications, hands-on training',
    experienceTips: 'Specify equipment worked on, safety record, efficiency improvements'
  },
  'mechanical-technician': {
    title: 'Mechanical Technician',
    icon: '⚙️',
    color: '#64748B',
    requiredSkills: ['Mechanical Systems', 'CAD', 'Precision Measurement', 'Hydraulics', 'Maintenance', 'Blueprint Reading'],
    niceToHaveSkills: ['Welding', 'CNC', 'Robotics', 'Six Sigma'],
    technicalCompetencies: [
      'Maintain mechanical equipment',
      'Perform precision measurements',
      'Read technical drawings',
      'Troubleshoot hydraulic systems',
      'Calibrate instruments'
    ],
    responsibilities: [
      'Repair machinery',
      'Perform routine maintenance',
      'Install new equipment',
      'Maintain maintenance records',
      'Ensure safety compliance'
    ],
    keyTerms: ['Equipment calibration', 'Quality assurance', 'Technical support', 'Preventive maintenance', 'Troubleshooting'],
    tools: ['CAD software', 'Calipers', 'Micrometers', 'Hand tools', 'Power tools'],
    educationTips: 'Include CAD certifications, technical training programs',
    experienceTips: 'Mention specific machinery, downtime reduction, maintenance schedules'
  },
  'it-support': {
    title: 'IT Support Technician',
    icon: '🖥️',
    color: '#3B82F6',
    requiredSkills: ['Windows/Mac', 'Hardware Troubleshooting', 'Network Config', 'Active Directory', 'Help Desk', 'Customer Service'],
    niceToHaveSkills: ['CompTIA A+', 'CCNA', 'Server admin', 'Scripting'],
    technicalCompetencies: [
      'Diagnose hardware/software issues',
      'Configure networks',
      'Manage user accounts',
      'Install and configure systems',
      'Provide technical support'
    ],
    responsibilities: [
      'Respond to help desk tickets',
      'Install computer systems',
      'Troubleshoot network issues',
      'Train users on systems',
      'Maintain IT inventory'
    ],
    keyTerms: ['Customer service', 'Problem resolution', 'System installation', 'Technical support', 'Ticketing'],
    tools: ['Active Directory', 'Remote desktop', 'Ticketing systems', 'Diagnostic tools'],
    educationTips: 'List IT certifications, customer service training',
    experienceTips: 'Quantify: "Resolved X tickets/day", "Achieved Y% satisfaction rating"'
  },
  'field-service': {
    title: 'Field Service Technician',
    icon: '🔧',
    color: '#22C55E',
    requiredSkills: ['Equipment Repair', 'Diagnostics', 'Customer Service', 'Travel Flexibility', 'Safety Protocols'],
    niceToHaveSkills: ['Heavy machinery', 'Hydraulics', 'CDL license', 'Electrical systems'],
    technicalCompetencies: [
      'Diagnose equipment problems',
      'Perform on-site repairs',
      'Conduct equipment training',
      'Complete service reports',
      'Manage parts inventory'
    ],
    responsibilities: [
      'Travel to customer sites',
      'Repair and maintain equipment',
      'Train customers on equipment use',
      'Order replacement parts',
      'Ensure customer satisfaction'
    ],
    keyTerms: ['On-site service', 'Emergency response', 'Customer training', 'Field work', 'Independent'],
    tools: ['Diagnostic equipment', 'Hand tools', 'Power tools', 'Service vehicle', 'Tablet/laptop'],
    educationTips: 'Include technical certifications, equipment-specific training',
    experienceTips: 'Mention travel flexibility, first-time fix rate, customer satisfaction scores'
  }
};

// Export array format for easy iteration
export const JOB_ROLES_ARRAY = Object.entries(jobRoleRequirements).map(([id, role]) => ({
  id,
  ...role
}));

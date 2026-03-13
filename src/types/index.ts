export interface JobRole {
  id: string;
  title: string;
  icon: string;
  color: string;
  requiredSkills: string[];
  niceToHaveSkills: string[];
  highlightTerms: string[];
  description: string;
}

export interface SkillAnalysis {
  matchedSkills: string[];
  missingSkills: string[];
  skillsToHighlight: string[];
  matchPercentage: number;
}

export const JOB_ROLES: JobRole[] = [
  {
    id: 'software-developer',
    title: 'Software Developer',
    icon: '💻',
    color: '#3B82F6',
    requiredSkills: [
      'JavaScript', 'TypeScript', 'React', 'Node.js', 'Git', 
      'REST APIs', 'Database (SQL/NoSQL)', 'Problem Solving'
    ],
    niceToHaveSkills: [
      'Docker', 'Kubernetes', 'AWS', 'GraphQL', 'Testing (Jest/Cypress)'
    ],
    highlightTerms: [
      'Full-stack development', 'Agile methodology', 'Code review',
      'CI/CD', 'Version control'
    ],
    description: 'Build and maintain web applications and software solutions'
  },
  {
    id: 'data-scientist',
    title: 'Data Scientist',
    icon: '📊',
    color: '#10B981',
    requiredSkills: [
      'Python', 'R', 'SQL', 'Machine Learning', 'Statistics',
      'Data Visualization', 'Pandas', 'NumPy'
    ],
    niceToHaveSkills: [
      'TensorFlow', 'PyTorch', 'Spark', 'Hadoop', 'Tableau'
    ],
    highlightTerms: [
      'Predictive modeling', 'Statistical analysis', 'Data mining',
      'A/B testing', 'Big data'
    ],
    description: 'Analyze complex data to extract insights and build ML models'
  },
  {
    id: 'ml-engineer',
    title: 'Machine Learning Engineer',
    icon: '🤖',
    color: '#8B5CF6',
    requiredSkills: [
      'Python', 'TensorFlow', 'PyTorch', 'Deep Learning', 'NLP',
      'Computer Vision', 'MLOps', 'Cloud Platforms'
    ],
    niceToHaveSkills: [
      'Kubernetes', 'Docker', 'MLflow', 'Kubeflow', 'FastAPI'
    ],
    highlightTerms: [
      'Model deployment', 'Neural networks', 'Algorithm optimization',
      'Production ML systems', 'Model monitoring'
    ],
    description: 'Design and deploy machine learning models at scale'
  },
  {
    id: 'frontend-developer',
    title: 'Frontend Developer',
    icon: '🎨',
    color: '#EC4899',
    requiredSkills: [
      'HTML', 'CSS', 'JavaScript', 'React', 'Vue.js',
      'Responsive Design', 'State Management', 'Web Performance'
    ],
    niceToHaveSkills: [
      'Next.js', 'Nuxt.js', 'Tailwind CSS', 'Webpack', 'Figma'
    ],
    highlightTerms: [
      'User experience', 'Component architecture', 'Accessibility',
      'Cross-browser compatibility', 'Mobile-first design'
    ],
    description: 'Create beautiful and responsive user interfaces'
  },
  {
    id: 'backend-developer',
    title: 'Backend Developer',
    icon: '⚙️',
    color: '#F59E0B',
    requiredSkills: [
      'Java', 'Python', 'Node.js', 'Spring Boot', 'Microservices',
      'Database Design', 'API Development', 'Security'
    ],
    niceToHaveSkills: [
      'Redis', 'RabbitMQ', 'Elasticsearch', 'gRPC', 'Event-driven architecture'
    ],
    highlightTerms: [
      'System design', 'Scalability', 'High availability',
      'Database optimization', 'Server architecture'
    ],
    description: 'Build robust server-side applications and APIs'
  },
  {
    id: 'devops-engineer',
    title: 'DevOps Engineer',
    icon: '🚀',
    color: '#EF4444',
    requiredSkills: [
      'Linux', 'Docker', 'Kubernetes', 'CI/CD', 'AWS/Azure',
      'Terraform', 'Monitoring', 'Scripting'
    ],
    niceToHaveSkills: [
      'Ansible', 'Prometheus', 'Grafana', 'Jenkins', 'GitOps'
    ],
    highlightTerms: [
      'Infrastructure as Code', 'Automation', 'Cloud native',
      'Container orchestration', 'Site reliability'
    ],
    description: 'Automate deployment and manage cloud infrastructure'
  }
];

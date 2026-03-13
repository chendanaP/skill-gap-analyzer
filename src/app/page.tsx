'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { analyzeResume } from '../utils/resumeAnalyzer';
import { JOB_ROLES_ARRAY } from '../utils/jobRolesDB';
import { generateResumePDF } from '../utils/pdfGenerator';
import type { JobRole } from '../types';

// Curated Udemy course suggestions for common skills
const UDEMY_COURSES: Record<string, { label: string; url: string }> = {
  javascript: {
    label: 'The Complete JavaScript Course 2025',
    url: 'https://www.udemy.com/course/the-complete-javascript-course/'
  },
  typescript: {
    label: 'Understanding TypeScript',
    url: 'https://www.udemy.com/course/understanding-typescript/'
  },
  react: {
    label: 'React - The Complete Guide',
    url: 'https://www.udemy.com/course/react-the-complete-guide-incl-redux/'
  },
  'node.js': {
    label: 'NodeJS - The Complete Guide',
    url: 'https://www.udemy.com/course/nodejs-the-complete-guide/'
  },
  java: {
    label: 'Java Programming Masterclass',
    url: 'https://www.udemy.com/course/java-the-complete-java-developer-course/'
  },
  python: {
    label: 'Complete Python Bootcamp',
    url: 'https://www.udemy.com/course/complete-python-bootcamp/'
  },
  sql: {
    label: 'The Complete SQL Bootcamp',
    url: 'https://www.udemy.com/course/the-complete-sql-bootcamp/'
  },
  communication: {
    label: 'Communication Skills Machine',
    url: 'https://www.udemy.com/course/communication-skills-machine/'
  },
  'public speaking': {
    label: 'Public Speaking Masterclass',
    url: 'https://www.udemy.com/course/public-speaking-masterclass/'
  },
  leadership: {
    label: 'Leadership: Practical Leadership Skills',
    url: 'https://www.udemy.com/course/practical-leadership-skills/'
  },
  'data structures': {
    label: 'Mastering Data Structures & Algorithms',
    url: 'https://www.udemy.com/course/datastructurescncpp/'
  },
  'machine learning': {
    label: 'Machine Learning A-Z',
    url: 'https://www.udemy.com/course/machinelearning/'
  }
};

export default function Home() {
  const [currentSection, setCurrentSection] = useState('analyze');
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [resumeText, setResumeText] = useState<string>('Software Developer with 3+ years of experience in JavaScript, React, Node.js, and Python. Developed web applications, led development teams, and improved application performance by 40%. Skilled in AWS, Docker, Git, and agile methodologies. Experience with MongoDB, SQL databases, and RESTful APIs.');
  const [selectedRole, setSelectedRole] = useState<JobRole | null>(null);
  const [analysisResult, setAnalysisResult] = useState<ReturnType<typeof analyzeResume> | null>(null);
  const [interviewQuestions, setInterviewQuestions] = useState<
    { type: 'technical' | 'gap' | 'behavioral' | 'project' | 'situational'; question: string; tip: string }[]
  >([]);
  const [isLoadingQuestions, setIsLoadingQuestions] = useState(false);
  // Resume Builder State
  const [builderStep, setBuilderStep] = useState(1);
  const [resumeData, setResumeData] = useState({
    personalInfo: { name: '', email: '', phone: '', linkedin: '', location: '', portfolio: '' },
    summary: '',
    skills: [],
    softSkills: [],
    experience: [],
    education: [],
    projects: [],
    certifications: [],
    selectedRole: null
  });

  const handleFileUpload = function(file: File) {
    if (!file) return;

    setUploadedFile(file);

    // For text files, read directly
    if (file.type.startsWith('text/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const text = (e.target?.result || '').toString();
        setResumeText(text);
      };
      reader.readAsText(file);
      return;
    }

    // For PDF/DOC files, try to extract text or use filename as fallback
    const reader = new FileReader();
    reader.onload = (e) => {
      // For now, we'll use a simple text extraction approach
      // In a real app, you'd use a library like pdf-parse or mammoth.js
      const arrayBuffer = e.target?.result as ArrayBuffer;
      let extractedText = '';

      try {
        // Try to decode as UTF-8 text (works for some PDFs/DOCs that contain readable text)
        const uint8Array = new Uint8Array(arrayBuffer);
        extractedText = new TextDecoder('utf-8').decode(uint8Array);

        // Clean up the text - remove non-printable characters and excessive whitespace
        extractedText = extractedText
          .replace(/[^\x20-\x7E\n\r\t]/g, ' ') // Keep only printable ASCII and whitespace
          .replace(/\s+/g, ' ')
          .trim();

        // If extraction didn't work well, fall back to filename
        if (extractedText.length < 50) {
          extractedText = `Resume: ${file.name}\n\nThis appears to be a ${file.type || 'document'} file. For best analysis results, please upload a plain text version or copy-paste the resume content directly.`;
        }
      } catch {
        // Fallback to filename-based placeholder
        extractedText = `Resume: ${file.name}\n\nUnable to extract text from this file format. Please try uploading a .txt file or copy-paste the resume content.`;
      }

      setResumeText(extractedText);
    };

    reader.readAsArrayBuffer(file);
  };

  const analyzeForRole = function(role: JobRole) {
    try {
      setSelectedRole(role);
      const text = resumeText || 'JavaScript React Node.js Python Git Docker AWS MongoDB software developer experience developed created implemented led optimized improved performance by 40% reduced costs by $5K team collaboration communication';

      console.log('Analyzing resume for role:', role.title, 'with text length:', text.length);

      // Use smart AI analyzer
      const result = analyzeResume(text, role.id);
      console.log('Analysis result:', result);

      setAnalysisResult(result);
    } catch (error) {
      console.error('Error analyzing resume:', error);
      alert('There was an error analyzing your resume. Please try again.');
    }
  };  const generateInterviewQuestions = function() {
    if (!uploadedFile || !selectedRole) {
      alert('Please upload a resume and select a job role first');
      return;
    }
    
    setIsLoadingQuestions(true);
    
    try {
      // Generate questions based on resume analysis and job role
      const text = resumeText || uploadedFile.name;
      const result = analyzeResume(text, selectedRole.id);
      
      // Generate HR questions based on skills, gaps, and role
      const questions: { type: 'technical' | 'gap' | 'behavioral' | 'project' | 'situational'; question: string; tip: string }[] = [];
      
      // Technical skill questions
      if (result.matchedSkills && result.matchedSkills.length > 0) {
        result.matchedSkills.slice(0, 5).forEach((skill) => {
          questions.push({
            type: 'technical',
            question: `Can you describe your experience with ${skill} and provide an example of how you&apos;ve used it in a project?`,
            tip: 'Explain specific projects where you applied this skill'
          });
        });
      }
      
      // Gap-based questions (areas to improve)
      if (result.missingSkills && result.missingSkills.length > 0) {
        result.missingSkills.slice(0, 3).forEach((skill) => {
          questions.push({
            type: 'gap',
            question: `I notice ${skill} is listed in the job requirements but not prominently in your resume. How would you approach learning or working with ${skill}?`,
            tip: 'Show willingness to learn and any related transferable skills'
          });
        });
      }
      
      // Behavioral questions based on strengths
      if (result.strengths && result.strengths.length > 0) {
        questions.push({
          type: 'behavioral',
          question: `Your resume shows strong ${result.strengths[0]}. Can you tell me about a time when you demonstrated this in a challenging situation?`,
          tip: 'Use the STAR method: Situation, Task, Action, Result'
        });
      }
      
      // Project/Experience questions
      questions.push({
        type: 'project',
        question: 'Looking at your most recent experience, what was your biggest contribution and what impact did it have?',
        tip: 'Quantify your impact with numbers or metrics'
      });
      
      questions.push({
        type: 'situational',
        question: `In this ${selectedRole.title} role, you'll face challenges with tight deadlines. How do you prioritize tasks when working on multiple projects?`,
        tip: 'Demonstrate your problem-solving and time management approach'
      });
      
      // Role-specific questions
      if (selectedRole.id === 'software-developer') {
        questions.push({
          type: 'technical',
          question: 'Can you walk me through your development process from receiving requirements to deploying code?',
          tip: 'Mention version control, testing, and collaboration'
        });
      } else if (selectedRole.id === 'data-scientist') {
        questions.push({
          type: 'technical',
          question: 'How do you approach a new data problem? What steps do you take from data collection to model deployment?',
          tip: 'Discuss data cleaning, exploration, modeling, and validation'
        });
      } else if (selectedRole.id === 'sales-executive') {
        questions.push({
          type: 'behavioral',
          question: 'Tell me about a time you turned around a difficult sales situation. What was your approach?',
          tip: 'Focus on relationship building and persistence'
        });
      }
      
      // Weakness-based questions
      if (result.weaknesses && result.weaknesses.length > 0) {
        questions.push({
          type: 'improvement',
          question: `Based on your resume, one area for improvement might be ${result.weaknesses[0]}. What steps are you taking to strengthen this?`,
          tip: 'Show self-awareness and concrete improvement plans'
        });
      }
      
      // Add general HR questions
      questions.push({
        type: 'general',
        question: 'Why are you interested in this position, and how does it align with your career goals?',
        tip: 'Connect your goals with the company mission'
      });
      
      questions.push({
        type: 'general',
        question: 'What unique value do you bring to our team that other candidates might not offer?',
        tip: 'Highlight your unique combination of skills and experiences'
      });
      
      setInterviewQuestions(questions);
      setIsLoadingQuestions(false);
      
    } catch (error) {
      console.error('Error generating interview questions:', error);
      setIsLoadingQuestions(false);
      alert('Failed to generate questions. Please try again.');
    }
  };


  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-900">
      {/* Navigation Bar */}
      <nav className="bg-slate-950/80 backdrop-blur-md border-b border-slate-800 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setCurrentSection('home')}>
            <span className="text-2xl">🎯</span>
            <span className="text-lg font-semibold text-slate-100">Skill Gap Analyzer</span>
          </div>
          <div className="flex flex-col md:flex-row md:space-x-1.5 space-y-2 md:space-y-0">
            <button 
              onClick={() => setCurrentSection('home')} 
              className={'px-4 py-1.5 rounded-full text-sm transition-all duration-200 font-medium ' + (
                currentSection === 'home' 
                  ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg shadow-purple-500/30 scale-105' 
                  : 'bg-white/10 text-gray-300 hover:bg-white/20 hover:text-white'
              )}
            >
              🏠 Home
            </button>
            <button 
              onClick={() => setCurrentSection('builder')} 
              className={'px-4 py-1.5 rounded-full text-sm transition-all duration-200 font-medium ' + (
                currentSection === 'builder' 
                  ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg shadow-purple-500/30 scale-105' 
                  : 'bg-white/10 text-gray-300 hover:bg-white/20 hover:text-white'
              )}
            >
              🛠️ Resume Builder
            </button>
            <button 
              onClick={() => setCurrentSection('analyze')} 
              className={'px-4 py-1.5 rounded-full text-sm transition-all duration-200 font-medium ' + (
                currentSection === 'analyze' 
                  ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg shadow-purple-500/30 scale-105' 
                  : 'bg-white/10 text-gray-300 hover:bg-white/20 hover:text-white'
              )}
            >
              📄 Resume Analyzer
            </button>
            <button 
              onClick={() => setCurrentSection('best')} 
              className={'px-4 py-1.5 rounded-full text-sm transition-all duration-200 font-medium ' + (
                currentSection === 'best' 
                  ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg shadow-purple-500/30 scale-105' 
                  : 'bg-white/10 text-gray-300 hover:bg-white/20 hover:text-white'
              )}
            >
              🏆 Best Resume
            </button>
            <button 
              onClick={() => setCurrentSection('interview')} 
              className={'px-4 py-1.5 rounded-full text-sm transition-all duration-200 font-medium ' + (
                currentSection === 'interview' 
                  ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg shadow-purple-500/30 scale-105' 
                  : 'bg-white/10 text-gray-300 hover:bg-white/20 hover:text-white'
              )}
            >
              🎤 Interview Prep
            </button>
            <button 
              onClick={() => setCurrentSection('compare')} 
              className={'px-4 py-1.5 rounded-full text-sm transition-all duration-200 font-medium ' + (
                currentSection === 'compare' 
                  ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg shadow-purple-500/30 scale-105' 
                  : 'bg-white/10 text-gray-300 hover:bg-white/20 hover:text-white'
              )}
            >
              🔁 Compare Resumes
            </button>
            <button 
              onClick={() => setCurrentSection('info')} 
              className={'px-4 py-1.5 rounded-full text-sm transition-all duration-200 font-medium ' + (
                currentSection === 'info' 
                  ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg shadow-purple-500/30 scale-105' 
                  : 'bg-white/10 text-gray-300 hover:bg-white/20 hover:text-white'
              )}
            >
              📘 Resume Guide
            </button>
          </div>
        </div>
      </nav>

      {currentSection === 'home' && <HomeSection key="home" onGetStarted={() => setCurrentSection('builder')} />}
      {currentSection === 'info' && <ResumeInfoSection key="info" />}
      {currentSection === 'analyze' && (
        <AnalyzeSection 
          key="analyze" 
          uploadedFile={uploadedFile} 
          resumeText={resumeText}
          selectedRole={selectedRole} 
          analysisResult={analysisResult}
          onFileUpload={handleFileUpload}
          onResumeTextChange={setResumeText}
          onSelectRole={analyzeForRole} 
        />
      )}
      {currentSection === 'builder' && <ResumeBuilder key="builder" resumeData={resumeData} setResumeData={setResumeData} builderStep={builderStep} setBuilderStep={setBuilderStep} />}
      {currentSection === 'best' && <BestResumeSection key="best" />}
      {currentSection === 'interview' && (
        <InterviewPrepSection 
          key="interview"
          uploadedFile={uploadedFile}
          setUploadedFile={setUploadedFile}
          resumeText={resumeText}
          setResumeText={setResumeText}
          selectedRole={selectedRole}
          onSelectRole={analyzeForRole}
          interviewQuestions={interviewQuestions}
          isLoadingQuestions={isLoadingQuestions}
          onGenerateQuestions={generateInterviewQuestions}
        />
      )}
      {currentSection === 'compare' && <CompareSection key="compare" selectedRole={selectedRole} />}
    </div>
  );
}

function HomeSection(props) {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="relative mb-20">
        {/* Soft animated background orbs */}
        <motion.div
          className="pointer-events-none absolute -top-16 -left-10 w-40 h-40 rounded-full bg-indigo-500/40 blur-3xl"
          animate={{ y: [0, -10, 0], opacity: [0.4, 0.7, 0.4] }}
          transition={{ duration: 10, repeat: Infinity }}
        />
        <motion.div
          className="pointer-events-none absolute -bottom-24 right-0 w-56 h-56 rounded-full bg-purple-500/40 blur-3xl"
          animate={{ y: [0, 12, 0], opacity: [0.5, 0.8, 0.5] }}
          transition={{ duration: 12, repeat: Infinity }}
        />

        <motion.div
          className="relative text-center"
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 10, repeat: Infinity, repeatType: 'mirror' }}
        >
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-extrabold mb-4 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent drop-shadow-2xl"
          >
            Bridge Your Skill Gap
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-gray-200 mb-8 max-w-3xl mx-auto leading-relaxed"
          >
            Turn your resume into a placement-ready profile with AI-powered insights, role-specific guidance, and a beautiful ATS-friendly builder.
          </motion.p>
          <motion.button 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            whileHover={{ scale: 1.05, boxShadow: '0 25px 60px rgba(129, 140, 248, 0.6)' }}
            whileTap={{ scale: 0.96 }}
            onClick={props.onGetStarted} 
            className="px-10 py-4 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600 rounded-full text-lg md:text-xl font-semibold text-white shadow-xl transition-all duration-300"
          >
            Get Started 🚀
          </motion.button>

          {/* Floating cards illustration */}
          <div className="mt-10 flex flex-col md:flex-row items-center justify-center gap-4 md:gap-6">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              whileHover={{ y: -6 }}
              className="w-full md:w-60 bg-slate-900/70 border border-slate-700 rounded-2xl px-5 py-4 shadow-lg shadow-indigo-900/40"
            >
              <div className="flex items-center gap-3 mb-2">
                <span className="text-2xl">📄</span>
                <p className="text-sm font-semibold text-slate-100">Smart Resume Analyzer</p>
              </div>
              <p className="text-xs text-slate-300">
                Instantly see how well your resume matches your dream role and which skills to improve.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.75, duration: 0.6 }}
              whileHover={{ y: -6 }}
              className="w-full md:w-60 bg-slate-900/70 border border-slate-700 rounded-2xl px-5 py-4 shadow-lg shadow-indigo-900/40"
            >
              <div className="flex items-center gap-3 mb-2">
                <span className="text-2xl">🛠️</span>
                <p className="text-sm font-semibold text-slate-100">AI Resume Builder</p>
              </div>
              <p className="text-xs text-slate-300">
                Guided sections and templates that keep everything clean, concise, and recruiter-friendly.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.6 }}
              whileHover={{ y: -6 }}
              className="w-full md:w-60 bg-slate-900/70 border border-slate-700 rounded-2xl px-5 py-4 shadow-lg shadow-indigo-900/40"
            >
              <div className="flex items-center gap-3 mb-2">
                <span className="text-2xl">🎯</span>
                <p className="text-sm font-semibold text-slate-100">Role-Based Insights</p>
              </div>
              <p className="text-xs text-slate-300">
                Recommendations tailored to Software, Data, Core Engineering and more, mapped to UN SDGs.
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>

      <div className="mb-20">
        <h2 className="text-4xl font-bold text-center mb-12 text-white">Mapped to UN SDGs</h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <SDGCard
            number={4}
            title="Quality Education"
            description="Ensure inclusive education and lifelong learning"
            color="from-indigo-500 to-purple-500"
            icon="📚"
          />
          <SDGCard
            number={8}
            title="Decent Work & Growth"
            description="Promote economic growth and decent work"
            color="from-sky-500 to-indigo-500"
            icon="💼"
          />
          <SDGCard
            number={9}
            title="Innovation & Infrastructure"
            description="Build resilient infrastructure and foster innovation"
            color="from-violet-500 to-fuchsia-500"
            icon="🏗️"
          />
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
        <FeatureCard icon="🤖" title="AI Analysis" desc="Comprehensive skill matching" />
        <FeatureCard icon="💬" title="Soft Skills" desc="Language-based detection" />
        <FeatureCard icon="📝" title="Content Quality" desc="Action verbs & metrics" />
        <FeatureCard icon="📐" title="Formatting" desc="Font & structure checks" />
      </div>
    </div>
  );
}

function FeatureCard(props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.6 }}
      whileHover={{ scale: 1.05, y: -6 }}
      className="relative group"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-pink-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300 opacity-50"></div>
      <div className="relative bg-gradient-to-br from-white/15 to-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/30 hover:border-white/50 transition-all duration-300 shadow-xl">
        <div className="text-6xl mb-4">{props.icon}</div>
        <h3 className="text-xl font-semibold text-white mb-2">{props.title}</h3>
        <p className="text-gray-200">{props.desc}</p>
      </div>
    </motion.div>
  );
}

function SDGCard(props) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 24, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.6 }}
      whileHover={{ scale: 1.06, y: -10 }}
      className="relative group"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-600/20 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-300 opacity-50"></div>
      <div className="relative bg-gradient-to-br from-white/15 to-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/30 hover:border-white/50 transition-all duration-300 shadow-2xl">
        <div className={'w-20 h-20 rounded-2xl bg-gradient-to-br ' + props.color + ' flex items-center justify-center text-4xl mb-6 shadow-xl'}>{props.icon}</div>
        <h3 className="text-2xl font-bold text-white mb-3">SDG {props.number}: {props.title}</h3>
        <p className="text-gray-200 leading-relaxed">{props.description}</p>
      </div>
    </motion.div>
  );
}

interface SampleResume {
  name: string;
  title: string;
  summary: string;
  highlights: string[];
  skills: string[];
  experience: string[];
  projects: string[];
}

function ResumeInfoSection() {
  const [selectedRoleId, setSelectedRoleId] = useState(JOB_ROLES_ARRAY[0]?.id || 'software-developer');
  const SAMPLE_RESUMES: Record<string, SampleResume> = {
    'software-developer': {
      name: 'Aarav Kumar',
      title: 'Software Developer',
      summary: 'Results-driven Software Developer with 2+ years of experience building scalable web applications using JavaScript, TypeScript, React, and Node.js. Passionate about writing clean code, improving performance, and collaborating with cross-functional teams.',
      highlights: [
        'Strong projects that showcase React + Node.js',
        'Clear bullet points with impact and metrics in Experience',
        'Skills section aligned with job description (JS, TS, React, APIs, Databases)',
        'Links to GitHub and portfolio in header'
      ],
      skills: ['JavaScript', 'TypeScript', 'React', 'Next.js', 'Node.js', 'REST APIs', 'MongoDB', 'Git', 'Jest'],
      experience: [
        'Developed and maintained a React + Node.js placement tracker platform used by 500+ students.',
        'Implemented lazy loading and memoization, reducing dashboard load time by 40%.',
        'Integrated REST APIs and improved error handling, reducing production bugs by 30%.'
      ],
      projects: [
        'Skill Gap Analyzer – Built a Next.js app that analyzes resumes and highlights missing skills for different job roles.',
        'Placement Tracker – Designed a dashboard to track readiness score, aptitude, and coding progress.'
      ]
    },
    'data-scientist': {
      name: 'Ananya Sharma',
      title: 'Data Scientist',
      summary: 'Data Scientist with strong foundations in statistics, Python, and machine learning. Experienced in building end-to-end models from data cleaning to deployment and presenting insights to non-technical stakeholders.',
      highlights: [
        'Projects section with ML models, datasets, and evaluation metrics',
        'Tools like Pandas, NumPy, Scikit-learn, and SQL clearly listed',
        'Experience bullets mention business impact (accuracy, revenue, savings)'
      ],
      skills: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'SQL', 'Statistics', 'Data Visualization', 'TensorFlow'],
      experience: [
        'Built a churn prediction model that improved retention campaigns, reducing churn by 12%.',
        'Automated data cleaning pipelines in Python, saving 5+ hours of manual work per week.',
        'Created dashboards in Power BI to present KPIs to the management team.'
      ],
      projects: [
        'Student Performance Predictor – Trained regression and classification models to predict exam performance.',
        'Placement Probability Model – Built a model to estimate placement chances based on skills and CGPA.'
      ]
    }
    // You can extend this object with more roles as needed
  };

  const sample = SAMPLE_RESUMES[selectedRoleId] || SAMPLE_RESUMES['software-developer'];

  const COMMON_STRUCTURE = [
    { title: 'Header', points: ['Full name, job title', 'Location (City, Country)', 'Phone, Email, LinkedIn / GitHub'] },
    { title: 'Professional Summary', points: ['3–4 lines focused on role and impact', 'Mention years of experience and key technologies', 'Align with your target job role'] },
    { title: 'Skills', points: ['Group skills by category (Languages, Frameworks, Tools)', 'Align skills with job description', 'Avoid listing tools you don’t actually know'] },
    { title: 'Experience', points: ['Company, Role, Location, Duration', '3–6 bullet points per role using action verbs', 'Include metrics: % improvement, time saved, revenue impact'] },
    { title: 'Projects', points: ['Short project name + tech stack', '1–3 bullets on what you built and the impact', 'Highlight GitHub links if available'] },
    { title: 'Education', points: ['Degree, College, Year of Graduation', 'CGPA / Percentage (if strong)', 'Relevant coursework or academic projects'] },
    { title: 'Certifications / Achievements', points: ['Relevant certifications (cloud, programming, data, etc.)', 'Hackathons, coding contest ranks, scholarships'] }
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto mb-10">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 text-center">Resume Information & Best Practices</h2>
        <p className="text-slate-300 text-sm md:text-base text-center">
          Use this section as a checklist before you finalize any resume. It applies to Software, Data, Core Engineering, and Non-tech roles.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto mb-12">
        {COMMON_STRUCTURE.map((block) => (
          <div key={block.title} className="bg-slate-900/70 border border-slate-700 rounded-2xl p-5">
            <h3 className="text-lg font-semibold text-white mb-2">{block.title}</h3>
            <ul className="list-disc list-inside text-sm text-slate-300 space-y-1">
              {block.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-4">
          <h3 className="text-2xl font-bold text-white">Role-wise Sample Resume</h3>
          <select
            value={selectedRoleId}
            onChange={(e) => setSelectedRoleId(e.target.value)}
            className="px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-sm text-slate-100 focus:outline-none focus:border-purple-500"
          >
            {JOB_ROLES_ARRAY.map((role) => (
              <option key={role.id} value={role.id} style={{ color: 'black' }}>
                {role.icon} {role.title}
              </option>
            ))}
          </select>
        </div>

        <div className="bg-slate-900/80 border border-slate-700 rounded-2xl p-6 md:p-8 text-sm text-slate-100">
          <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-2 mb-4">
            <div>
              <p className="text-xl font-bold">{sample.name}</p>
              <p className="text-sm text-slate-300">{sample.title}</p>
            </div>
            <p className="text-xs text-slate-400">
              Email • Phone • City, Country • LinkedIn • GitHub
            </p>
          </div>

          <div className="mb-4">
            <h4 className="font-semibold text-sky-300 mb-1">Professional Summary</h4>
            <p className="text-sm text-slate-200">{sample.summary}</p>
          </div>

          <div className="mb-4">
            <h4 className="font-semibold text-sky-300 mb-1">Key Things This Resume Highlights</h4>
            <ul className="list-disc list-inside text-xs text-slate-300 space-y-1">
              {sample.highlights.map((h: string) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </div>

          <div className="mb-4">
            <h4 className="font-semibold text-sky-300 mb-1">Skills</h4>
            <div className="flex flex-wrap gap-1.5">
              {sample.skills.map((s: string) => (
                <span key={s} className="px-2.5 py-1 rounded-full bg-slate-800 border border-slate-600 text-[11px]">
                  {s}
                </span>
              ))}
            </div>
          </div>

          <div className="mb-4">
            <h4 className="font-semibold text-sky-300 mb-1">Experience (sample bullets)</h4>
            <ul className="list-disc list-inside text-xs text-slate-300 space-y-1">
              {sample.experience.map((e: string) => (
                <li key={e}>{e}</li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-sky-300 mb-1">Projects (sample bullets)</h4>
            <ul className="list-disc list-inside text-xs text-slate-300 space-y-1">
              {sample.projects.map((p: string) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

function BestResumeSection() {
  const [selectedRoleId, setSelectedRoleId] = useState(JOB_ROLES_ARRAY[0]?.id || 'software-developer');
  const [resumes, setResumes] = useState<{ name: string; text: string }[]>([]);
  const [bestIndex, setBestIndex] = useState<number | null>(null);
  const [scores, setScores] = useState<ReturnType<typeof analyzeResume>[] | null>(null);

  function handleFilesUpload(files: FileList | null) {
    if (!files || files.length === 0) return;

    // New upload: clear previous scores / winner
    setScores(null);
    setBestIndex(null);

    Array.from(files).forEach((file) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const text = (e.target?.result || '').toString();
        setResumes((prev) => [
          ...prev,
          { name: file.name, text: text || file.name }
        ]);
      };
      reader.onerror = () => {
        // Fallback: at least keep the file name so analyzer can use some text
        setResumes((prev) => [
          ...prev,
          { name: file.name, text: file.name }
        ]);
      };

      // Try to read as plain text for all types (PDF/Docx will still yield some text for keyword search)
      reader.readAsText(file);
    });
  }

  function evaluateBestResume() {
    if (!selectedRoleId || resumes.length === 0) return;

    const roleId = selectedRoleId;

    // Enhanced scoring with multiple factors
    const withScores = resumes.map((r) => {
      const result = analyzeResume(r.text || r.name, roleId);

      // Calculate comprehensive score with improved weighting
      const baseScore = result.overallScore ?? result.score ?? 0;
      const matchPercentage = result.matchPercentage ?? 0;

      // Bonus points for having metrics/quantifiable achievements
      const hasMetrics = result.hasMetrics ? 8 : 0;

      // Bonus points for strong action verbs
      const hasActionVerbs = result.hasActionVerbs ? 5 : 0;

      // Bonus for word count (content richness)
      const wordCountBonus = Math.min(5, Math.floor((result.wordCount ?? 0) / 50));

      // Penalty for missing critical skills (reduced penalty)
      const missingPenalty = (result.weaknesses?.length ?? result.missingSkills?.length ?? 0) * 1.5;

      // Final weighted score
      const finalScore = Math.min(100, Math.max(0,
        (baseScore * 0.5) +
        (matchPercentage * 0.3) +
        hasMetrics +
        hasActionVerbs +
        wordCountBonus -
        missingPenalty
      ));

      return {
        name: r.name,
        text: r.text,
        analysis: result,
        score: Math.round(finalScore),
        match: matchPercentage,
        strengths: result.strengths ?? [],
        missing: result.weaknesses ?? result.missingSkills ?? [],
        recommendations: result.recommendations ?? [],
        hasMetrics: result.hasMetrics ?? false,
        hasActionVerbs: result.hasActionVerbs ?? false,
        wordCount: result.wordCount ?? 0
      };
    });

    setScores(withScores);

    if (withScores.length > 0) {
      // Find best resume based on comprehensive score
      let bestIdx = 0;
      for (let i = 1; i < withScores.length; i++) {
        if (withScores[i].score > withScores[bestIdx].score) {
          bestIdx = i;
        }
      }
      setBestIndex(bestIdx);
    } else {
      setBestIndex(null);
    }
  }

  const best = bestIndex !== null && scores ? scores[bestIndex] : null;

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="mb-10 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">Find the Best Resume</h2>
        <p className="text-slate-300 text-sm md:text-base max-w-3xl mx-auto">
          Upload multiple resumes for the same candidate, choose a target job role, and let AI pick the strongest version with a clear explanation.
        </p>
      </div>

      <div className="max-w-6xl mx-auto mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="flex-1">
          <label
            htmlFor="multi-resume-upload"
            className="block border-3 border-dashed border-purple-500/50 rounded-2xl py-12 px-6 text-center cursor-pointer hover:border-purple-400 hover:bg-purple-500/10 transition-all bg-gradient-to-br from-purple-900/40 to-blue-900/40 backdrop-blur-sm shadow-xl hover:shadow-2xl hover:shadow-purple-500/20"
          >
            <div className="text-5xl mb-4">📄📄📄</div>
            <p className="text-white text-lg font-semibold mb-2">
              {resumes.length > 0
                ? `${resumes.length} resume${resumes.length > 1 ? 's' : ''} uploaded`
                : 'Click to upload multiple resume versions'}
            </p>
            <p className="text-sm text-gray-300 mb-1">Upload 2–5 resumes for AI comparison</p>
            <p className="text-xs text-gray-400">Supports: PDF, DOC, DOCX, TXT (best-effort parsing)</p>
            {resumes.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2 justify-center">
                {resumes.map((file, idx) => (
                  <span key={idx} className="px-3 py-1 bg-purple-600/30 border border-purple-400/30 rounded-full text-xs text-purple-200">
                    📄 {file.name}
                  </span>
                ))}
              </div>
            )}
          </label>
          <input
            id="multi-resume-upload"
            type="file"
            multiple
            accept=".pdf,.doc,.docx,.txt"
            className="hidden"
            onChange={(e) => handleFilesUpload(e.target.files)}
          />
        </div>

        <div className="flex-1">
          <p className="text-xs text-slate-400 mb-1">Select target job role</p>
          <select
            value={selectedRoleId}
            onChange={(e) => setSelectedRoleId(e.target.value)}
            className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-sm text-slate-100 focus:outline-none focus:border-purple-500"
          >
            {JOB_ROLES_ARRAY.map((role) => (
              <option key={role.id} value={role.id} style={{ color: 'black' }}>
                {role.icon} {role.title}
              </option>
            ))}
          </select>
        </div>

        <button
          onClick={evaluateBestResume}
          disabled={resumes.length < 2}
          className="px-8 py-3.5 rounded-full bg-gradient-to-r from-sky-500 to-purple-600 text-white font-semibold text-sm shadow-md hover:shadow-lg transition disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Analyze & Choose Best
        </button>
      </div>

      {scores && scores.length > 0 && (
        <div className="max-w-6xl mx-auto space-y-8">
          <div className="bg-slate-900/80 border border-slate-700 rounded-2xl p-7 md:p-8">
            <h3 className="text-xl md:text-2xl font-semibold text-white mb-4 flex items-center gap-2">
              <span>📊</span> AI Comparison Overview
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-[11px] md:text-sm text-left text-slate-200 border-collapse">
                <thead>
                  <tr className="border-b border-slate-700 text-slate-300">
                    <th className="py-2 pr-4">Resume</th>
                    <th className="py-2 pr-4">Score (/100)</th>
                    <th className="py-2 pr-4">Match %</th>
                    <th className="py-2 pr-4">Key Strengths</th>
                    <th className="py-2 pr-4">Missing Skills</th>
                    <th className="py-2 pr-4">AI Insights</th>
                  </tr>
                </thead>
                <tbody>
                  {scores.map((s, idx) => (
                    <tr
                      key={s.name + idx}
                      className={
                        'border-b border-slate-800 ' +
                        (idx === bestIndex ? 'bg-emerald-500/10' : 'bg-transparent')
                      }
                    >
                      <td className="py-2.5 pr-4">
                        <div className="flex flex-col">
                          <span className="font-semibold">{s.name}</span>
                          {idx === bestIndex && (
                            <span className="mt-1 px-2 py-0.5 rounded-full bg-emerald-500 text-[10px] text-slate-900 font-bold inline-flex items-center gap-1">
                              🏆 BEST CHOICE
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="py-2.5 pr-4">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-lg">{s.score}</span>
                          {s.hasMetrics && <span title="Has quantifiable achievements" className="text-green-400">✓</span>}
                        </div>
                      </td>
                      <td className="py-2.5 pr-4">
                        <div className="flex items-center gap-2">
                          <span>{s.match}%</span>
                          <div className="w-16 h-2 bg-slate-700 rounded-full overflow-hidden">
                            <div 
                              className={`h-full ${s.match >= 70 ? 'bg-green-500' : s.match >= 40 ? 'bg-yellow-500' : 'bg-red-500'}`}
                              style={{ width: `${s.match}%` }}
                            />
                          </div>
                        </div>
                      </td>
                      <td className="py-2.5 pr-4 max-w-[200px]">
                        {s.strengths && s.strengths.length > 0 ? (
                          <div className="space-y-1">
                            {s.strengths.slice(0, 2).map((strength: string, i: number) => (
                              <div key={i} className="text-green-300">✓ {strength}</div>
                            ))}
                            {s.strengths.length > 2 && (
                              <div className="text-xs text-slate-400">+{s.strengths.length - 2} more</div>
                            )}
                          </div>
                        ) : (
                          <span className="text-slate-500">-</span>
                        )}
                      </td>
                      <td className="py-2.5 pr-4 max-w-[200px]">
                        {s.missing && s.missing.length > 0 ? (
                          <div className="space-y-1">
                            {s.missing.slice(0, 2).map((skill: string, i: number) => (
                              <div key={i} className="text-red-300">✗ {skill}</div>
                            ))}
                            {s.missing.length > 2 && (
                              <div className="text-xs text-slate-400">+{s.missing.length - 2} more</div>
                            )}
                          </div>
                        ) : (
                          <span className="text-green-400">✓ All key skills present</span>
                        )}
                      </td>
                      <td className="py-2.5 pr-4 max-w-[250px]">
                        <div className="space-y-1">
                          {s.recommendations && s.recommendations.length > 0 && s.recommendations[0] ? (
                            <div className="text-xs text-blue-300">
                              💡 {typeof s.recommendations[0] === 'object' ?
                                (s.recommendations[0].title || s.recommendations[0].description || 'Recommendation available') :
                                s.recommendations[0]}
                            </div>
                          ) : (
                            <span className="text-slate-500">No specific recommendations</span>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {best && (
            <div className="bg-slate-900/80 border border-emerald-500/60 rounded-2xl p-7 md:p-8">
              <h3 className="text-xl md:text-2xl font-semibold text-emerald-300 mb-3 flex items-center gap-2">
                <span>🏆</span> Best Resume for {JOB_ROLES_ARRAY.find((r) => r.id === selectedRoleId)?.title}
              </h3>
              <p className="text-xs text-slate-300 mb-3">
                We selected <span className="font-semibold text-sky-300">{best.name}</span> because it has the highest
                overall score and stronger alignment to the target role.
              </p>
              <ul className="list-disc list-inside text-xs text-slate-200 space-y-1 mb-4">
                <li>Higher overall score / match percentage compared to other versions.</li>
                <li>More required skills present and clearly highlighted in the resume.</li>
                <li>Better use of action verbs and quantifiable impact in experience bullets (as detected by the analyzer).</li>
              </ul>
              <p className="text-xs text-slate-400">
                Tip: Use this resume as a base and refine the wording, projects, and formatting before applying.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function InterviewPrepSection(props) {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="mb-10 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">🎤 Interview Question Generator</h2>
        <p className="text-slate-300 text-sm md:text-base max-w-3xl mx-auto">
          Upload your resume and select a job role to get personalized HR interview questions based on your skills, experience, and potential gaps
        </p>
      </div>

      <div className="max-w-5xl mx-auto mb-8 space-y-6">
        {/* Upload Section */}
        <div className="bg-gradient-to-br from-purple-900/40 to-blue-900/40 backdrop-blur-sm border-2 border-dashed border-purple-500/50 rounded-2xl p-8 hover:border-purple-400 transition-all">
          {!props.uploadedFile ? (
            <label htmlFor="interview-resume-upload" className="cursor-pointer block text-center">
              <div className="text-5xl mb-4">📄</div>
              <p className="text-white text-lg font-semibold mb-2">Upload Your Resume</p>
              <p className="text-sm text-gray-300">PDF, DOC, DOCX, or TXT format</p>
              <input
                id="interview-resume-upload"
                type="file"
                accept=".pdf,.doc,.docx,.txt"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    props.setUploadedFile(file);
                    const reader = new FileReader();
                    reader.onload = (event) => {
                      props.setResumeText(event.target?.result?.toString() || file.name);
                    };
                    reader.readAsText(file);
                  }
                }}
              />
            </label>
          ) : (
            <div className="text-center">
              <div className="text-4xl mb-3">✅</div>
              <p className="text-white text-lg font-semibold">{props.uploadedFile.name}</p>
              <button
                onClick={() => props.setUploadedFile(null)}
                className="mt-3 px-4 py-2 bg-red-600/80 hover:bg-red-600 rounded-lg text-sm transition-all"
              >
                Remove File
              </button>
            </div>
          )}
        </div>

        {/* Role Selection */}
        {props.uploadedFile && (
          <div className="bg-slate-900/60 border border-slate-700 rounded-xl p-6">
            <h3 className="text-xl font-semibold text-white mb-4">Select Target Job Role</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 max-h-[400px] overflow-y-auto">
              {JOB_ROLES_ARRAY.map((role) => {
                const isSelected = props.selectedRole && props.selectedRole.id === role.id;
                return (
                  <button
                    key={role.id}
                    onClick={() => props.onSelectRole(role)}
                    className={`p-4 rounded-xl text-left transition-all border-2 ${
                      isSelected
                        ? 'bg-gradient-to-r from-blue-600/30 to-purple-600/30 border-purple-400 shadow-lg shadow-purple-500/20'
                        : 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/30'
                    }`}
                  >
                    <div className="text-2xl mb-2">{role.icon}</div>
                    <p className={`text-sm font-semibold ${isSelected ? 'text-white' : 'text-gray-300'}`}>
                      {role.title}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Generate Button */}
            <div className="mt-6 text-center">
              <button
                onClick={props.onGenerateQuestions}
                disabled={!props.selectedRole || props.isLoadingQuestions}
                className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 rounded-full text-white font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl hover:scale-105"
              >
                {props.isLoadingQuestions ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    Generating Questions...
                  </span>
                ) : (
                  '🚀 Generate Interview Questions'
                )}
              </button>
            </div>
          </div>
        )}

        {/* Questions Display */}
        {props.interviewQuestions.length > 0 && (
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-white flex items-center gap-2">
              <span>💡</span> Personalized Interview Questions
              <span className="px-3 py-1 bg-purple-600/50 rounded-full text-sm">
                {props.interviewQuestions.length} Questions
              </span>
            </h3>

            <div className="grid gap-4">
              {props.interviewQuestions.map((q, idx) => (
                <div
                  key={idx}
                  className={`bg-slate-900/60 border-l-4 rounded-xl p-6 backdrop-blur-sm transition-all hover:scale-[1.02] ${
                    q.type === 'technical' ? 'border-blue-500' :
                    q.type === 'behavioral' ? 'border-green-500' :
                    q.type === 'gap' ? 'border-yellow-500' :
                    q.type === 'improvement' ? 'border-orange-500' :
                    'border-purple-500'
                  }`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">
                        {q.type === 'technical' ? '⚙️' :
                         q.type === 'behavioral' ? '🎯' :
                         q.type === 'gap' ? '⚠️' :
                         q.type === 'improvement' ? '📈' :
                         q.type === 'project' ? '📊' :
                         q.type === 'situational' ? '🤔' :
                         '💼'}
                      </span>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wide ${
                        q.type === 'technical' ? 'bg-blue-500/20 text-blue-300' :
                        q.type === 'behavioral' ? 'bg-green-500/20 text-green-300' :
                        q.type === 'gap' ? 'bg-yellow-500/20 text-yellow-300' :
                        q.type === 'improvement' ? 'bg-orange-500/20 text-orange-300' :
                        q.type === 'project' ? 'bg-indigo-500/20 text-indigo-300' :
                        q.type === 'situational' ? 'bg-pink-500/20 text-pink-300' :
                        'bg-purple-500/20 text-purple-300'
                      }`}>
                        {q.type}
                      </span>
                    </div>
                    <span className="text-gray-500 text-sm">#{idx + 1}</span>
                  </div>
                  
                  <p className="text-white text-lg mb-3 leading-relaxed">{q.question}</p>
                  
                  <div className="bg-gradient-to-r from-emerald-500/10 to-teal-500/10 border border-emerald-500/30 rounded-lg p-3">
                    <p className="text-emerald-300 text-sm flex items-start gap-2">
                      <span>💡</span>
                      <span><strong>Tip:</strong> {q.tip}</span>
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Export/Print Button */}
            <div className="text-center mt-8">
              <button
                onClick={() => window.print()}
                className="px-6 py-3 bg-slate-700 hover:bg-slate-600 rounded-lg text-white font-semibold transition-all"
              >
                📥 Print / Save as PDF
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function CompareSection({ selectedRole }: { selectedRole: JobRole | null }) {
  const [shortlistedFile, setShortlistedFile] = useState<File | null>(null);
  const [shortlistedText, setShortlistedText] = useState('');
  const [userFile, setUserFile] = useState<File | null>(null);
  const [userText, setUserText] = useState('');
  const [shortlistedKeywords, setShortlistedKeywords] = useState<string[]>([]);
  const [userKeywords, setUserKeywords] = useState<string[]>([]);
  const [comparison, setComparison] = useState<{
    missingSkills: string[];
    newSkills: string[];
    missingSoftSkills: string[];
    newSoftSkills: string[];
    shortlistedScore: number;
    userScore: number;
    scoreImprovement: number;
    matchImprovement: number;
    qualityImprovements: string[];
    shortlistedAnalysis: ReturnType<typeof analyzeResume> | null;
    userAnalysis: ReturnType<typeof analyzeResume> | null;
    shortlistedWordCount: number;
    userWordCount: number;
  } | null>(null);

  const KEYWORDS = [
    // Technical
    'javascript','typescript','react','next.js','node.js','python','java','c++','html','css','sql',
    'mongodb','mysql','postgresql','aws','azure','docker','kubernetes','git','devops',
    // Soft skills
    'communication','leadership','teamwork','problem solving','time management','adaptability',
    'creativity','critical thinking','collaboration','presentation',
    // Experience-related
    'internship','project','experience','achievement','impact','results'
  ];

  function extractInfo(text: string, roleId?: string) {
    const lower = text.toLowerCase();
    const words = lower.split(/\s+/).filter(Boolean);
    const wordCount = words.length;

    // Basic structural sections
    const sectionLabels: { id: string; patterns: string[] }[] = [
      { id: 'summary', patterns: ['summary', 'profile', 'objective'] },
      { id: 'skills', patterns: ['skills', 'technical skills'] },
      { id: 'experience', patterns: ['experience', 'employment', 'work history'] },
      { id: 'education', patterns: ['education', 'academics'] },
      { id: 'projects', patterns: ['projects', 'personal projects'] },
      { id: 'certifications', patterns: ['certifications', 'licenses'] },
    ];

    const sections: string[] = sectionLabels
      .filter(cfg => cfg.patterns.some(p => lower.includes(p)))
      .map(cfg => cfg.id);

    // Try to pull skills from a "Skills" section if present
    let skillsFromSection: string[] = [];
    const skillsSectionMatch = text.match(/skills[^:\n]*[:\-]?(.*?)(?:\n\n|education|experience|projects|certifications|$)/i);
    if (skillsSectionMatch && skillsSectionMatch[1]) {
      const raw = skillsSectionMatch[1];
      skillsFromSection = raw
        .split(/[\n,•\-;]/)
        .map(s => s.trim())
        .filter(s => s.length > 1 && s.length <= 40);
    }

    // Build a map of normalized skill -> display label
    const skillsMap = new Map<string, string>();

    // First, anything explicitly listed in the Skills section
    skillsFromSection.forEach((s) => {
      const key = s.toLowerCase();
      if (!skillsMap.has(key)) {
        skillsMap.set(key, s);
      }
    });

    // Then, any known keywords found anywhere in the resume text
    KEYWORDS.forEach((kw) => {
      if (lower.includes(kw)) {
        const key = kw.toLowerCase();
        if (!skillsMap.has(key)) {
          skillsMap.set(key, kw);
        }
      }
    });

    // If we have a roleId, also check for role-specific skills
    if (roleId) {
      const role = JOB_ROLES_ARRAY.find(r => r.id === roleId);
      if (role) {
        const allRoleSkills = [...role.requiredSkills, ...role.niceToHaveSkills];
        allRoleSkills.forEach((skill) => {
          const skillLower = skill.toLowerCase();
          if (lower.includes(skillLower) && !skillsMap.has(skillLower)) {
            skillsMap.set(skillLower, skill);
          }
        });
      }
    }

    const keywordsLower = Array.from(skillsMap.keys());
    const keywordsDisplay = Array.from(skillsMap.values());

    return { wordCount, keywords: keywordsDisplay, keywordsLower, sections };
  }

  function handleFileUpload(file: File, type: 'shortlisted' | 'user') {
    if (!file) return;

    // For text files, read directly
    if (file.type.startsWith('text/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const text = (e.target?.result || '').toString();
        processText(text, file, type);
      };
      reader.readAsText(file);
      return;
    }

    // For PDF/DOC files, try to extract text or use filename as fallback
    const reader = new FileReader();
    reader.onload = (e) => {
      // For now, we'll use a simple text extraction approach
      // In a real app, you'd use a library like pdf-parse or mammoth.js
      const arrayBuffer = e.target?.result as ArrayBuffer;
      let extractedText = '';

      try {
        // Try to decode as UTF-8 text (works for some PDFs/DOCs that contain readable text)
        const uint8Array = new Uint8Array(arrayBuffer);
        extractedText = new TextDecoder('utf-8').decode(uint8Array);

        // Clean up the text - remove non-printable characters and excessive whitespace
        extractedText = extractedText
          .replace(/[^\x20-\x7E\n\r\t]/g, ' ') // Keep only printable ASCII and whitespace
          .replace(/\s+/g, ' ')
          .trim();

        // If extraction didn't work well, fall back to filename
        if (extractedText.length < 50) {
          extractedText = `Resume: ${file.name}\n\nThis appears to be a ${file.type || 'document'} file. For best analysis results, please upload a plain text version or copy-paste the resume content directly.`;
        }
      } catch {
        // Fallback to filename-based placeholder
        extractedText = `Resume: ${file.name}\n\nUnable to extract text from this file format. Please try uploading a .txt file or copy-paste the resume content.`;
      }

      processText(extractedText, file, type);
    };

    reader.readAsArrayBuffer(file);
  }

  function processText(text: string, file: File, type: 'shortlisted' | 'user') {
    const info = extractInfo(text, selectedRole?.id);

    if (type === 'shortlisted') {
      setShortlistedFile(file);
      setShortlistedText(text);
      setShortlistedKeywords(info.keywords);
    } else {
      setUserFile(file);
      setUserText(text);
      setUserKeywords(info.keywords);
    }
  }

  function compareResumes() {
    if (!shortlistedText || !userText || !selectedRole) return;

    // Use the analyzeResume function for both resumes to get role-specific analysis
    const shortlistedAnalysis = analyzeResume(shortlistedText, selectedRole.id);
    const userAnalysis = analyzeResume(userText, selectedRole.id);

    // Compare matched skills
    const shortlistedSkills = new Set(shortlistedAnalysis.matchedSkills.map(s => s.toLowerCase()));
    const userSkills = new Set(userAnalysis.matchedSkills.map(s => s.toLowerCase()));

    const missingSkills = shortlistedAnalysis.matchedSkills.filter(skill =>
      !userSkills.has(skill.toLowerCase())
    );

    const newSkills = userAnalysis.matchedSkills.filter(skill =>
      !shortlistedSkills.has(skill.toLowerCase())
    );

    // Compare scores and improvements
    const scoreImprovement = userAnalysis.score - shortlistedAnalysis.score;
    const matchImprovement = userAnalysis.matchPercentage - shortlistedAnalysis.matchPercentage;

    // Compare soft skills
    const shortlistedSoftSkills = new Set(shortlistedAnalysis.detectedSoftSkills || []);
    const userSoftSkills = new Set(userAnalysis.detectedSoftSkills || []);

    const missingSoftSkills = (shortlistedAnalysis.detectedSoftSkills || []).filter(skill =>
      !userSoftSkills.has(skill)
    );

    const newSoftSkills = (userAnalysis.detectedSoftSkills || []).filter(skill =>
      !shortlistedSoftSkills.has(skill)
    );

    // Compare content quality
    const qualityImprovements = [];
    if (!shortlistedAnalysis.hasActionVerbs && userAnalysis.hasActionVerbs) {
      qualityImprovements.push('Added strong action verbs');
    }
    if (!shortlistedAnalysis.hasMetrics && userAnalysis.hasMetrics) {
      qualityImprovements.push('Added quantifiable achievements');
    }
    if ((userAnalysis.wordCount || 0) > (shortlistedAnalysis.wordCount || 0)) {
      qualityImprovements.push(`Increased content length by ${(userAnalysis.wordCount || 0) - (shortlistedAnalysis.wordCount || 0)} words`);
    }

    setComparison({
      missingSkills,
      newSkills,
      missingSoftSkills,
      newSoftSkills,
      shortlistedScore: shortlistedAnalysis.score,
      userScore: userAnalysis.score,
      scoreImprovement,
      matchImprovement,
      qualityImprovements,
      shortlistedAnalysis,
      userAnalysis,
      shortlistedWordCount: shortlistedAnalysis.wordCount || 0,
      userWordCount: userAnalysis.wordCount || 0
    });
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-10 text-center relative">
        {/* softly moving glow behind heading */}
        <motion.div
          className="pointer-events-none absolute inset-x-1/3 -top-10 h-32 rounded-full bg-gradient-to-r from-sky-500/40 via-purple-500/30 to-fuchsia-500/40 blur-3xl"
          animate={{ opacity: [0.3, 0.8, 0.3], scale: [1, 1.05, 1] }}
          transition={{ duration: 12, repeat: Infinity, repeatType: 'mirror' }}
        />
        <motion.h2
          className="relative text-3xl md:text-4xl font-bold text-white mb-3"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Compare Shortlisted vs New Resume
        </motion.h2>
        <motion.p
          className="relative text-slate-300 max-w-2xl mx-auto text-sm md:text-base"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          Upload the <span className="font-semibold text-sky-300">shortlisted resume</span> first, then your
          <span className="font-semibold text-purple-300"> updated resume</span>. We&apos;ll highlight what is missing and what you added.
        </motion.p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8 mb-10">
        {/* Shortlisted resume */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          className="bg-slate-900/70 border border-slate-700 rounded-2xl p-6 backdrop-blur-sm"
        >
          <h3 className="text-xl font-semibold text-white mb-3">1. Shortlisted Resume</h3>
          <p className="text-sm text-slate-300 mb-4">
            Upload the resume that got shortlisted or used previously in interviews.
          </p>
          <label
            htmlFor="shortlisted-upload"
            className="block border-2 border-dashed border-slate-600 rounded-xl py-6 px-4 text-center cursor-pointer hover:border-sky-400 transition-colors"
          >
            <div className="text-4xl mb-2">📄</div>
            <p className="text-slate-100 text-sm mb-1">
              {shortlistedFile ? shortlistedFile.name : 'Click to upload shortlisted resume'}
            </p>
            <p className="text-xs text-slate-400">PDF, DOC, or TXT (text extraction is best-effort)</p>
          </label>
          <input
            id="shortlisted-upload"
            type="file"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) handleFileUpload(file, 'shortlisted');
            }}
          />

          {shortlistedKeywords.length > 0 && (
            <div className="mt-4">
              <p className="text-xs text-slate-400 mb-2">Key skills detected in shortlisted resume:</p>
              <div className="flex flex-wrap gap-1.5">
                {shortlistedKeywords.map((kw) => (
                  <span
                    key={kw}
                    className="px-2.5 py-1 rounded-full bg-sky-500/15 border border-sky-500/40 text-[11px] text-sky-200"
                  >
                    {kw}
                  </span>
                ))}
              </div>
            </div>
          )}
        </motion.div>

        {/* New resume */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          className="bg-slate-900/70 border border-slate-700 rounded-2xl p-6 backdrop-blur-sm"
        >
          <h3 className="text-xl font-semibold text-white mb-3">2. Your Updated Resume</h3>
          <p className="text-sm text-slate-300 mb-4">
            Upload the latest version you want to use for upcoming applications.
          </p>
          <label
            htmlFor="user-upload"
            className={`block border-2 border-dashed rounded-xl py-6 px-4 text-center cursor-pointer transition-colors ${
              shortlistedFile
                ? 'border-slate-600 hover:border-purple-400'
                : 'border-slate-800 cursor-not-allowed opacity-60'
            }`}
          >
            <div className="text-4xl mb-2">📄</div>
            <p className="text-slate-100 text-sm mb-1">
              {userFile ? userFile.name : 'Upload your new / updated resume'}
            </p>
            <p className="text-xs text-slate-400">Enabled after shortlisted resume is uploaded</p>
          </label>
          <input
            id="user-upload"
            type="file"
            className="hidden"
            disabled={!shortlistedFile}
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) handleFileUpload(file, 'user');
            }}
          />

          {userKeywords.length > 0 && (
            <div className="mt-4">
              <p className="text-xs text-slate-400 mb-2">Key skills detected in your new resume:</p>
              <div className="flex flex-wrap gap-1.5">
                {userKeywords.map((kw) => (
                  <span
                    key={kw}
                    className="px-2.5 py-1 rounded-full bg-purple-500/15 border border-purple-500/40 text-[11px] text-purple-200"
                  >
                    {kw}
                  </span>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </div>

      <div className="flex justify-center mb-10">
        <button
          onClick={compareResumes}
          disabled={!shortlistedText || !userText}
          className="px-8 py-3 rounded-full bg-gradient-to-r from-sky-500 to-purple-600 text-white font-semibold text-sm md:text-base shadow-lg shadow-indigo-900/50 disabled:opacity-40 disabled:cursor-not-allowed transition-all hover:shadow-purple-700/60"
        >
          Compare Resumes with AI
        </button>
      </div>

      {comparison && (
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-slate-900/80 border border-slate-700 rounded-2xl p-6">
            <h4 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
              <span>📊</span> Summary
            </h4>
            <div className="space-y-2 text-sm text-slate-200">
              <p>
                Shortlisted resume length:{' '}
                <span className="font-semibold text-sky-300">{comparison.oldWordCount} words</span>
              </p>
              <p>
                New resume length:{' '}
                <span className="font-semibold text-purple-300">{comparison.newWordCount} words</span>
              </p>
              {comparison.newWordCount < comparison.oldWordCount && (
                <p className="text-amber-300">
                  Your new resume is shorter. Make sure you didn&apos;t remove strong points from the shortlisted version.
                </p>
              )}
            </div>
          </div>

          <div className="bg-slate-900/80 border border-slate-700 rounded-2xl p-6">
            <h4 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
              <span>✅</span> AI Feedback
            </h4>

            <div className="space-y-4 text-sm">
              {/* Score Comparison */}
              <div className="bg-slate-800/50 rounded-lg p-4">
                <h5 className="text-white font-medium mb-3">📊 Resume Scores</h5>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center">
                    <p className="text-slate-300 text-xs">Shortlisted Resume</p>
                    <p className="text-2xl font-bold text-amber-400">{comparison.shortlistedScore}/100</p>
                    <p className="text-xs text-slate-400">{comparison.shortlistedAnalysis?.matchPercentage}% match</p>
                  </div>
                  <div className="text-center">
                    <p className="text-slate-300 text-xs">Your New Resume</p>
                    <p className="text-2xl font-bold text-emerald-400">{comparison.userScore}/100</p>
                    <p className="text-xs text-slate-400">{comparison.userAnalysis?.matchPercentage}% match</p>
                  </div>
                </div>
                {comparison.scoreImprovement !== 0 && (
                  <div className="mt-3 text-center">
                    <p className={`text-sm font-medium ${comparison.scoreImprovement > 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                      {comparison.scoreImprovement > 0 ? '↗' : '↘'} {Math.abs(comparison.scoreImprovement)} point {comparison.scoreImprovement > 0 ? 'improvement' : 'decrease'}
                    </p>
                  </div>
                )}
              </div>

              {/* Skills Comparison */}
              <div>
                <p className="text-slate-200 font-medium mb-1">Skills missing from new resume:</p>
                {comparison.missingSkills?.length > 0 ? (
                  <div className="flex flex-wrap gap-1.5">
                    {comparison.missingSkills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 rounded-full bg-rose-500/20 border border-rose-500/50 text-[11px] text-rose-100"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="text-emerald-300 text-xs">Great! All skills from your shortlisted resume are preserved.</p>
                )}
              </div>

              <div>
                <p className="text-slate-200 font-medium mb-1">New skills added:</p>
                {comparison.newSkills?.length > 0 ? (
                  <div className="flex flex-wrap gap-1.5">
                    {comparison.newSkills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/50 text-[11px] text-emerald-100"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                ) : (
                    <p className="text-xs text-slate-400">
                    No new skills detected. Consider adding recent technologies or tools you&apos;ve learned.
                  </p>
                )}
              </div>

              {/* Soft Skills */}
              {comparison.missingSoftSkills?.length > 0 && (
                <div>
                  <p className="text-slate-200 font-medium mb-1">Soft skills to re-add:</p>
                  <div className="flex flex-wrap gap-1.5">
                    {comparison.missingSoftSkills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 rounded-full bg-blue-500/20 border border-blue-500/50 text-[11px] text-blue-100"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Quality Improvements */}
              {comparison.qualityImprovements?.length > 0 && (
                <div>
                  <p className="text-slate-200 font-medium mb-1">Quality improvements detected:</p>
                  <ul className="text-xs text-emerald-300 space-y-1">
                    {comparison.qualityImprovements.map((improvement, idx) => (
                      <li key={idx}>✓ {improvement}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Content Length */}
              <div className="text-xs text-slate-400">
                <p>Shortlisted: {comparison.shortlistedWordCount} words | New: {comparison.userWordCount} words</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function AnalyzeSection(props) {
  const handleDrop = function(e) { 
    e.preventDefault(); 
    const file = e.dataTransfer.files[0]; 
    if (file) props.onFileUpload(file); 
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="grid lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <h2 className="text-3xl font-bold text-white mb-6">Upload Resume</h2>
          <motion.div
            onDragOver={(e) => e.preventDefault()}
            onDrop={handleDrop}
            whileHover={{ scale: 1.01, boxShadow: '0 18px 45px rgba(129,140,248,0.45)' }}
            className="border-2 border-dashed border-purple-500/50 rounded-2xl p-12 text-center hover:border-purple-500 transition-all cursor-pointer bg-white/5 backdrop-blur-sm"
          >
            <input type="file" onChange={(e) => e.target.files?.[0] && props.onFileUpload(e.target.files[0])} className="hidden" id="file-upload" />
            <label htmlFor="file-upload" className="cursor-pointer">
              <div className="text-6xl mb-4">📄</div>
              <p className="text-xl text-white mb-2">{props.uploadedFile ? props.uploadedFile.name : 'Drop resume here'}</p>
              <p className="text-gray-400">PDF, DOC, TXT</p>
            </label>
          </motion.div>

          {(props.uploadedFile || props.resumeText) && (
            <div>
              <h3 className="text-2xl font-bold text-white mb-4">Select Job Role (12 Available)</h3>
              <div className="grid grid-cols-1 gap-3 max-h-[600px] overflow-y-auto pr-2">
                {JOB_ROLES_ARRAY.map(function(role) {
                  const isSelected = props.selectedRole && props.selectedRole.id === role.id;
                  return (
                    <motion.button 
                      key={role.id} 
                      onClick={() => props.onSelectRole(role)}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className={'p-5 rounded-2xl text-left transition-all duration-300 border-2 ' + (
                        isSelected 
                          ? 'bg-gradient-to-r from-blue-600/30 to-purple-600/30 border-purple-400 shadow-xl shadow-purple-500/30' 
                          : 'bg-white/10 border-white/20 hover:bg-white/20 hover:border-white/40'
                      )}
                    >
                      <div className="flex items-center space-x-4">
                        <div className={'w-14 h-14 rounded-2xl flex items-center justify-center text-3xl ' + (
                          isSelected ? 'bg-gradient-to-br from-blue-500 to-purple-600' : 'bg-white/20'
                        )}>
                          {role.icon}
                        </div>
                        <div>
                          <p className={'text-lg font-bold ' + (isSelected ? 'text-white' : 'text-gray-200')}>{role.title}</p>
                          <p className="text-sm text-gray-300">{role.description}</p>
                        </div>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Manual Resume Input */}
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
            <h3 className="text-xl font-semibold text-white mb-4">Or Paste Resume Text</h3>
            <textarea
              placeholder="Paste your resume content here for analysis..."
              value={props.resumeText}
              onChange={(e) => {
                props.onResumeTextChange(e.target.value);
                setUploadedFile(null);
              }}
              rows={6}
              className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 resize-none"
            />
            <p className="text-xs text-gray-400 mt-2">Supports plain text. For best results, include your skills, experience, and achievements.</p>
          </div>
        </div>

        <div className="space-y-6">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-white mb-2">AI Resume Analyzer</h2>
            <p className="text-gray-300 mb-6">Upload your resume or paste your text below, then select a job role to get AI-powered analysis and recommendations.</p>
          </div>

          {props.analysisResult && props.selectedRole ? (
            <AnalysisDisplay analysisResult={props.analysisResult} selectedRole={props.selectedRole} />
          ) : (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">📊</div>
              <p className="text-xl text-gray-400 mb-2">Ready for AI Analysis</p>
              <p className="text-gray-500">Select a job role below to analyze your resume</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function AnalysisDisplay(props) {
  console.log('AnalysisDisplay rendered with:', {
    hasAnalysisResult: !!props.analysisResult,
    score: props.analysisResult?.score,
    matchPercentage: props.analysisResult?.matchPercentage,
    selectedRole: props.selectedRole?.title
  });
  // derive missing skills from analysis result
  const missingSkills = Array.from(
    new Set(
      (props.analysisResult.weaknesses || props.analysisResult.missingSkills || []).map((s: string) =>
        typeof s === 'string' ? s : String(s)
      )
    )
  );

  const recommendedCourses = missingSkills
    .map((skill) => {
      const key = skill.toLowerCase();
      // try direct match, and some loose matches (e.g. "java developer" -> "java")
      const exact = UDEMY_COURSES[key];
      if (exact) {
        return { skill, course: exact };
      }

      const fuzzyKey = Object.keys(UDEMY_COURSES).find((k) => key.includes(k));
      if (fuzzyKey) {
        return { skill, course: UDEMY_COURSES[fuzzyKey] };
      }

      return null;
    })
    .filter(Boolean) as { skill: string; course: { label: string; url: string } }[];

  return (
    <div className="space-y-6">
      <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <span className="text-4xl">{props.selectedRole.icon}</span>
            <h3 className="text-3xl font-bold text-white">{props.selectedRole.title}</h3>
          </div>
          <div className="text-right">
            <p className="text-gray-300 text-sm">Overall Score</p>
            <p className={'text-5xl font-bold ' + (props.analysisResult.overallScore >= 70 ? 'text-green-400' : props.analysisResult.overallScore >= 40 ? 'text-yellow-400' : 'text-red-400')}>{props.analysisResult.overallScore}/100</p>
          </div>
        </div>

        <div className="mb-8">
          <div className="flex justify-between items-end mb-2">
            <span className="text-gray-300">Technical Match</span>
            <span className="text-4xl font-bold text-white">{props.analysisResult.matchPercentage}%</span>
          </div>
          <div className="w-full bg-white/20 rounded-full h-6">
            <div className={'h-6 rounded-full ' + (props.analysisResult.matchPercentage >= 70 ? 'bg-gradient-to-r from-green-500 to-emerald-500' : props.analysisResult.matchPercentage >= 40 ? 'bg-gradient-to-r from-yellow-500 to-orange-500' : 'bg-gradient-to-r from-red-500 to-pink-500')} style={{ width: props.analysisResult.matchPercentage + '%' }}></div>
          </div>
        </div>

        {props.analysisResult.strengths && props.analysisResult.strengths.length > 0 && (
          <div className="mb-6 p-4 bg-green-500/10 border border-green-500/30 rounded-xl">
            <h4 className="text-lg font-semibold text-green-300 mb-3 flex items-center"><span className="text-2xl mr-2">✅</span> Your Strengths</h4>
            <div className="flex flex-wrap gap-2">
              {props.analysisResult.strengths.map(function(skill) {
                return <span key={skill} className="px-3 py-1 bg-green-500/20 text-green-300 rounded-full text-sm border border-green-500/30">{skill}</span>;
              })}
            </div>
          </div>
        )}

        {props.analysisResult.detectedSoftSkills && props.analysisResult.detectedSoftSkills.length > 0 && (
          <div className="mb-6 p-4 bg-blue-500/10 border border-blue-500/30 rounded-xl">
            <h4 className="text-lg font-semibold text-blue-300 mb-3 flex items-center"><span className="text-2xl mr-2">💬</span> Soft Skills Detected</h4>
            <div className="flex flex-wrap gap-2">
              {props.analysisResult.detectedSoftSkills.map(function(skill) {
                return <span key={skill} className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm border border-blue-500/30">{skill}</span>;
              })}
            </div>
          </div>
        )}
      </div>

      {recommendedCourses.length > 0 && (
        <div className="bg-slate-900/80 backdrop-blur-sm rounded-2xl p-8 border border-slate-700">
          <h4 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
            <span>🎓</span> Recommended Udemy Courses for Your Missing Skills
          </h4>
          <p className="text-sm text-slate-300 mb-4">
            Based on the skills that are missing from your resume for this role, here are courses you can take to close the gap.
          </p>
          <div className="space-y-3">
            {recommendedCourses.map(({ skill, course }) => (
              <div
                key={skill + course.url}
                className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 bg-slate-800/60 border border-slate-700 rounded-xl px-4 py-3"
              >
                <div>
                  <p className="text-sm text-slate-200">
                    <span className="font-semibold text-sky-300">{skill}</span> is important for this role but not clearly
                    highlighted in your resume.
                  </p>
                  <p className="text-xs text-slate-400">
                    Strengthen this skill with the following Udemy course:
                  </p>
                </div>
                <a
                  href={course.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center px-4 py-2 rounded-full text-xs md:text-sm font-semibold bg-gradient-to-r from-sky-500 to-purple-600 text-white shadow-md hover:shadow-lg hover:opacity-95 transition"
                >
                  {course.label}
                </a>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="bg-gradient-to-br from-purple-500/10 to-blue-500/10 backdrop-blur-sm rounded-2xl p-8 border border-purple-500/30">
        <h4 className="text-2xl font-bold text-white mb-6 flex items-center"><span className="text-3xl mr-3">🤖</span> AI Recommendations</h4>
        <div className="space-y-4">
          {props.analysisResult.suggestions.map(function(suggestion, index) {
            const borderClass = suggestion.priority === 'HIGH' ? 'bg-red-500/10 border-red-500/30' : suggestion.priority === 'MEDIUM' ? 'bg-blue-500/10 border-blue-500/30' : 'bg-yellow-500/10 border-yellow-500/30';
            const badgeClass = suggestion.priority === 'HIGH' ? 'bg-red-500 text-white' : suggestion.priority === 'MEDIUM' ? 'bg-blue-500 text-white' : 'bg-yellow-500 text-black';
            return (
              <div key={index} className={'p-4 rounded-xl border ' + borderClass}>
                <div className="flex items-start justify-between mb-2">
                  <h5 className="text-lg font-semibold text-white">{suggestion.title}</h5>
                  <span className={'px-2 py-1 rounded text-xs font-semibold ' + badgeClass}>{suggestion.priority}</span>
                </div>
                <p className="text-sm text-gray-300 mb-3">{suggestion.message}</p>
                {suggestion.items && suggestion.items.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {suggestion.items.map(function(item, i) {
                      return <span key={i} className="px-3 py-1 bg-white/10 text-white rounded-full text-sm">{item}</span>;
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
        {/* Content Quality section removed as per request */}
      </div>
    </div>
  );
}

function ResumeBuilder(props) {
  const generatePDF = function() {
    try {
      // Validate required fields
      if (!props.resumeData.personalInfo.name || !props.resumeData.personalInfo.email) {
        alert('Please fill in at least your name and email');
        return;
      }
      
      if (!props.resumeData.summary || props.resumeData.skills.length === 0) {
        alert('Please add a professional summary and technical skills');
        return;
      }
      
      if (!props.resumeData.selectedRole) {
        alert('Please select a target job role');
        return;
      }
      
      // Generate and download PDF
      const success = generateResumePDF(props.resumeData);
      
      if (success) {
        alert('✅ Resume generated successfully! Check your downloads folder.');
      }
    } catch (error) {
      console.error('PDF Generation Error:', error);
      alert('❌ Error generating PDF. Please try again.');
    }
  };

  const steps = [
    { number: 1, title: 'Personal Info', icon: '👤' },
    { number: 2, title: 'Skills & Summary', icon: '⭐' },
    { number: 3, title: 'Experience', icon: '💼' },
    { number: 4, title: 'Education & Projects', icon: '🎓' },
    { number: 5, title: 'Select Role & Generate', icon: '🎯' }
  ];

  const updatePersonalInfo = function(field, value) {
    const newData = Object.assign({}, props.resumeData);
    newData.personalInfo[field] = value;
    props.setResumeData(newData);
  };

  const addExperience = function() {
    const newData = Object.assign({}, props.resumeData);
    newData.experience.push({ company: '', role: '', duration: '', description: '' });
    props.setResumeData(newData);
  };

  const addEducation = function() {
    const newData = Object.assign({}, props.resumeData);
    newData.education.push({ degree: '', institution: '', year: '', gpa: '' });
    props.setResumeData(newData);
  };

  const addProject = function() {
    const newData = Object.assign({}, props.resumeData);
    newData.projects.push({ title: '', description: '', technologies: '' });
    props.setResumeData(newData);
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-white mb-4">🛠️ AI Resume Builder</h2>
        <p className="text-xl text-gray-300">Create a professional, ATS-optimized resume tailored to your target role</p>
      </div>

      {/* Progress Steps */}
      <div className="flex justify-between mb-12 overflow-x-auto pb-4">
        {steps.map(function(step, index) {
          const isActive = props.builderStep >= step.number;
          const isCompleted = props.builderStep > step.number;
          return (
            <div key={step.number} className="flex items-center flex-shrink-0">
              <div className={'w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold transition-all ' + 
                (isCompleted ? 'bg-green-500 text-white' : isActive ? 'bg-purple-600 text-white' : 'bg-gray-700 text-gray-400')}>
                {isCompleted ? '✓' : step.icon}
              </div>
              <span className={'ml-2 text-sm hidden md:block ' + (isActive ? 'text-white font-semibold' : 'text-gray-400')}>{step.title}</span>
              {index < steps.length - 1 && (
                <div className={'w-8 md:w-16 h-1 mx-2 ' + (isCompleted ? 'bg-green-500' : 'bg-gray-700')}></div>
              )}
            </div>
          );
        })}
      </div>

      {/* Step 1: Personal Info */}
      {props.builderStep === 1 && (
        <div className="max-w-3xl mx-auto bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
          <h3 className="text-2xl font-bold text-white mb-6">👤 Personal Information</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-gray-300 mb-2">Full Name *</label>
              <input 
                type="text" 
                value={props.resumeData.personalInfo.name}
                onChange={(e) => updatePersonalInfo('name', e.target.value)}
                className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-white focus:outline-none focus:border-purple-500"
                placeholder="John Doe"
              />
            </div>
            <div>
              <label className="block text-gray-300 mb-2">Email *</label>
              <input 
                type="email" 
                value={props.resumeData.personalInfo.email}
                onChange={(e) => updatePersonalInfo('email', e.target.value)}
                className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-white focus:outline-none focus:border-purple-500"
                placeholder="john@example.com"
              />
            </div>
            <div>
              <label className="block text-gray-300 mb-2">Phone *</label>
              <input 
                type="tel" 
                value={props.resumeData.personalInfo.phone}
                onChange={(e) => updatePersonalInfo('phone', e.target.value)}
                className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-white focus:outline-none focus:border-purple-500"
                placeholder="+1 234 567 8900"
              />
            </div>
            <div>
              <label className="block text-gray-300 mb-2">LinkedIn (Optional)</label>
              <input 
                type="text" 
                value={props.resumeData.personalInfo.linkedin}
                onChange={(e) => updatePersonalInfo('linkedin', e.target.value)}
                className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-white focus:outline-none focus:border-purple-500"
                placeholder="linkedin.com/in/johndoe"
              />
            </div>
            <div>
              <label className="block text-gray-300 mb-2">Portfolio Website (Optional)</label>
              <input 
                type="text" 
                value={props.resumeData.personalInfo.portfolio}
                onChange={(e) => updatePersonalInfo('portfolio', e.target.value)}
                className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-white focus:outline-none focus:border-purple-500"
                placeholder="johndoe.com or github.com/johndoe"
              />
            </div>
            <div>
              <label className="block text-gray-300 mb-2">Location</label>
              <input 
                type="text" 
                value={props.resumeData.personalInfo.location}
                onChange={(e) => updatePersonalInfo('location', e.target.value)}
                className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-white focus:outline-none focus:border-purple-500"
                placeholder="City, State"
              />
            </div>
          </div>
          <div className="mt-8 flex justify-end">
            <button 
              onClick={() => props.setBuilderStep(2)}
              disabled={!props.resumeData.personalInfo.name || !props.resumeData.personalInfo.email}
              className="px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg text-white font-semibold hover:opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next: Skills & Summary →
            </button>
          </div>
        </div>
      )}

      {/* Step 2: Skills & Summary */}
      {props.builderStep === 2 && (
        <div className="max-w-3xl mx-auto bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
          <h3 className="text-2xl font-bold text-white mb-6">⭐ Skills & Professional Summary</h3>
          
          {/* Role Selection First */}
          <div className="mb-6 p-4 bg-purple-500/10 border border-purple-500/30 rounded-lg">
            <label className="block text-purple-200 font-semibold mb-3">🎯 Select Your Target Job Role First:</label>
            <select 
              value={props.resumeData.selectedRole ? props.resumeData.selectedRole.id : ''}
              onChange={(e) => {
                const selected = JOB_ROLES_ARRAY.find(r => r.id === e.target.value);
                props.setResumeData(Object.assign({}, props.resumeData, { selectedRole: selected }));
              }}
              className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-purple-500"
            >
              <option value="" style={{color: 'black'}}>-- Choose a Job Role --</option>
              {JOB_ROLES_ARRAY.map(function(role) {
                return <option key={role.id} value={role.id} style={{color: 'black'}}>{role.icon} {role.title}</option>;
              })}
            </select>
          </div>

          {props.resumeData.selectedRole ? (
            <div className="space-y-6">
              {/* Required Skills Display */}
              <div className="p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg">
                <h4 className="text-lg font-semibold text-blue-200 mb-3">📋 Required Skills for {props.resumeData.selectedRole.title}:</h4>
                <div className="flex flex-wrap gap-2">
                  {props.resumeData.selectedRole.requiredSkills.map(function(skill) {
                    return <span key={skill} className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm border border-blue-500/30">{skill}</span>;
                  })}
                </div>
                <p className="text-sm text-blue-200 mt-3">💡 Tip: Only include skills you actually have from this list</p>
              </div>

              <div>
                <label className="block text-gray-300 mb-2">Professional Summary *</label>
                <textarea 
                  value={props.resumeData.summary}
                  onChange={(e) => props.setResumeData(Object.assign({}, props.resumeData, { summary: e.target.value }))}
                  className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-white focus:outline-none focus:border-purple-500 h-32"
                  placeholder="Results-driven professional with X years of experience in..."
                />
                <p className="text-sm text-gray-400 mt-1">Write 3-4 sentences highlighting your key achievements and strengths</p>
              </div>

              <div>
                <label className="block text-gray-300 mb-2">Your Technical Skills (from required list above) *</label>
                <p className="text-sm text-yellow-300 mb-2">⚠️ Only select skills you actually have. Don&apos;t add skills you don&apos;t know!</p>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3 max-h-[300px] overflow-y-auto p-3 bg-white/5 rounded-lg border border-white/20">
                  {props.resumeData.selectedRole.requiredSkills.map(function(skill) {
                    const isSelected = props.resumeData.skills.includes(skill);
                    return (
                      <button
                        key={skill}
                        onClick={() => {
                          const newData = Object.assign({}, props.resumeData);
                          if (isSelected) {
                            newData.skills = newData.skills.filter(s => s !== skill);
                          } else {
                            newData.skills.push(skill);
                          }
                          props.setResumeData(newData);
                        }}
                        className={'px-4 py-2 rounded-lg text-sm transition-all ' + (
                          isSelected 
                            ? 'bg-green-600 text-white font-semibold' 
                            : 'bg-white/10 text-gray-300 hover:bg-white/20'
                        )}
                      >
                        {isSelected ? '✓ ' : ''}{skill}
                      </button>
                    );
                  })}
                </div>
                <p className="text-sm text-gray-400 mt-2">Selected: {props.resumeData.skills.length} skills</p>
              </div>

              <div>
                <label className="block text-gray-300 mb-2">Soft Skills (Optional)</label>
                <p className="text-sm text-gray-400 mb-2">Select soft skills that describe you:</p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 p-3 bg-white/5 rounded-lg border border-white/20">
                  {['Communication', 'Leadership', 'Teamwork', 'Problem Solving', 'Time Management', 'Adaptability', 'Creativity', 'Critical Thinking'].map(function(skill) {
                    const isSelected = props.resumeData.softSkills.includes(skill);
                    return (
                      <button
                        key={skill}
                        onClick={() => {
                          const newData = Object.assign({}, props.resumeData);
                          if (isSelected) {
                            newData.softSkills = newData.softSkills.filter(s => s !== skill);
                          } else {
                            newData.softSkills.push(skill);
                          }
                          props.setResumeData(newData);
                        }}
                        className={'px-3 py-2 rounded-lg text-sm transition-all ' + (
                          isSelected 
                            ? 'bg-purple-600 text-white font-semibold' 
                            : 'bg-white/10 text-gray-300 hover:bg-white/20'
                        )}
                      >
                        {isSelected ? '✓ ' : ''}{skill}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🎯</div>
              <p className="text-xl text-gray-400">Please select a job role to see required skills</p>
            </div>
          )}
          
          <div className="mt-8 flex justify-between">
            <button 
              onClick={() => props.setBuilderStep(1)}
              className="px-6 py-3 bg-gray-700 rounded-lg text-white font-semibold hover:bg-gray-600 transition-all"
            >
              ← Back
            </button>
            <button 
              onClick={() => props.setBuilderStep(3)}
              disabled={!props.resumeData.summary || props.resumeData.skills.length === 0}
              className="px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg text-white font-semibold hover:opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next: Experience →
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Experience */}
      {props.builderStep === 3 && (
        <div className="max-w-3xl mx-auto bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
          <h3 className="text-2xl font-bold text-white mb-6">💼 Work Experience</h3>
          {props.resumeData.experience.length === 0 && (
            <p className="text-gray-400 text-center mb-4">No experience added yet. Click &quot;Add Position&quot; to get started.</p>
          )}
          {props.resumeData.experience.map(function(exp, index) {
            return (
              <div key={index} className="mb-6 p-4 bg-white/5 rounded-lg border border-white/20">
                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-gray-300 mb-2">Company *</label>
                    <input 
                      type="text" 
                      value={exp.company}
                      onChange={(e) => {
                        const newData = Object.assign({}, props.resumeData);
                        newData.experience[index].company = e.target.value;
                        props.setResumeData(newData);
                      }}
                      className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-white focus:outline-none focus:border-purple-500"
                      placeholder="Company Name"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-300 mb-2">Job Title *</label>
                    <input 
                      type="text" 
                      value={exp.role}
                      onChange={(e) => {
                        const newData = Object.assign({}, props.resumeData);
                        newData.experience[index].role = e.target.value;
                        props.setResumeData(newData);
                      }}
                      className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-white focus:outline-none focus:border-purple-500"
                      placeholder="Software Engineer"
                    />
                  </div>
                </div>
                <div className="mb-4">
                  <label className="block text-gray-300 mb-2">Duration</label>
                  <input 
                    type="text" 
                    value={exp.duration}
                    onChange={(e) => {
                      const newData = Object.assign({}, props.resumeData);
                      newData.experience[index].duration = e.target.value;
                      props.setResumeData(newData);
                    }}
                    className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-white focus:outline-none focus:border-purple-500"
                    placeholder="Jan 2023 - Present"
                  />
                </div>
                <div>
                  <label className="block text-gray-300 mb-2">Description & Achievements *</label>
                  <p className="text-sm text-gray-400 mb-2">Use bullet points with quantifiable achievements. Example:</p>
                  <ul className="text-xs text-gray-400 mb-2 list-disc list-inside">
                    <li>Developed feature X that improved performance by 40%</li>
                    <li>Led team of 5 engineers to deliver project ahead of schedule</li>
                  </ul>
                  <textarea 
                    value={exp.description}
                    onChange={(e) => {
                      const newData = Object.assign({}, props.resumeData);
                      newData.experience[index].description = e.target.value;
                      props.setResumeData(newData);
                    }}
                    className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white focus:outline-none focus:border-purple-500 h-40"
                    placeholder="• Developed a REST API using Node.js and Express that reduced response time by 35%\n• Implemented automated testing which decreased bugs by 50%\n• Collaborated with cross-functional teams to deliver features on time"
                  />
                  <p className="text-sm text-yellow-300 mt-2">💡 Tip: Start each bullet point with an action verb and include numbers/metrics where possible</p>
                </div>
              </div>
            );
          })}
          <button 
            onClick={addExperience}
            className="w-full py-3 bg-white/10 border border-white/20 rounded-lg text-white font-semibold hover:bg-white/20 transition-all mb-4"
          >
            + Add Another Position
          </button>
          <div className="mt-8 flex justify-between">
            <button 
              onClick={() => props.setBuilderStep(2)}
              className="px-6 py-3 bg-gray-700 rounded-lg text-white font-semibold hover:bg-gray-600 transition-all"
            >
              ← Back
            </button>
            <button 
              onClick={() => props.setBuilderStep(4)}
              className="px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg text-white font-semibold hover:opacity-90 transition-all"
            >
              Next: Education →
            </button>
          </div>
        </div>
      )}

      {/* Step 4: Education & Projects */}
      {props.builderStep === 4 && (
        <div className="max-w-3xl mx-auto bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
          <h3 className="text-2xl font-bold text-white mb-6">🎓 Education & Projects</h3>
          
          <div className="mb-8">
            <h4 className="text-xl font-semibold text-white mb-4">Education</h4>
            {props.resumeData.education.map(function(edu, index) {
              return (
                <div key={index} className="mb-4 p-4 bg-white/5 rounded-lg border border-white/20">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-gray-300 mb-2">Degree</label>
                      <input 
                        type="text" 
                        value={edu.degree}
                        onChange={(e) => {
                          const newData = Object.assign({}, props.resumeData);
                          newData.education[index].degree = e.target.value;
                          props.setResumeData(newData);
                        }}
                        className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-white focus:outline-none focus:border-purple-500"
                        placeholder="B.Tech in Computer Science"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-300 mb-2">Institution</label>
                      <input 
                        type="text" 
                        value={edu.institution}
                        onChange={(e) => {
                          const newData = Object.assign({}, props.resumeData);
                          newData.education[index].institution = e.target.value;
                          props.setResumeData(newData);
                        }}
                        className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-white focus:outline-none focus:border-purple-500"
                        placeholder="University Name"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-300 mb-2">Year</label>
                      <input 
                        type="text" 
                        value={edu.year}
                        onChange={(e) => {
                          const newData = Object.assign({}, props.resumeData);
                          newData.education[index].year = e.target.value;
                          props.setResumeData(newData);
                        }}
                        className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-white focus:outline-none focus:border-purple-500"
                        placeholder="2024"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-300 mb-2">GPA (Optional)</label>
                      <input 
                        type="text" 
                        value={edu.gpa}
                        onChange={(e) => {
                          const newData = Object.assign({}, props.resumeData);
                          newData.education[index].gpa = e.target.value;
                          props.setResumeData(newData);
                        }}
                        className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-white focus:outline-none focus:border-purple-500"
                        placeholder="3.8/4.0"
                      />
                    </div>
                  </div>
                </div>
              );
            })}
            <button 
              onClick={addEducation}
              className="w-full py-3 bg-white/10 border border-white/20 rounded-lg text-white font-semibold hover:bg-white/20 transition-all"
            >
              + Add Education
            </button>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-white mb-4">Projects</h4>
            {props.resumeData.projects.map(function(project, index) {
              return (
                <div key={index} className="mb-4 p-4 bg-white/5 rounded-lg border border-white/20">
                  <div className="mb-4">
                    <label className="block text-gray-300 mb-2">Project Title</label>
                    <input 
                      type="text" 
                      value={project.title}
                      onChange={(e) => {
                        const newData = Object.assign({}, props.resumeData);
                        newData.projects[index].title = e.target.value;
                        props.setResumeData(newData);
                      }}
                      className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-white focus:outline-none focus:border-purple-500"
                      placeholder="E-commerce Website"
                    />
                  </div>
                  <div className="mb-4">
                    <label className="block text-gray-300 mb-2">Technologies Used</label>
                    <input 
                      type="text" 
                      value={project.technologies}
                      onChange={(e) => {
                        const newData = Object.assign({}, props.resumeData);
                        newData.projects[index].technologies = e.target.value;
                        props.setResumeData(newData);
                      }}
                      className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-white focus:outline-none focus:border-purple-500"
                      placeholder="React, Node.js, MongoDB"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-300 mb-2">Description</label>
                    <textarea 
                      value={project.description}
                      onChange={(e) => {
                        const newData = Object.assign({}, props.resumeData);
                        newData.projects[index].description = e.target.value;
                        props.setResumeData(newData);
                      }}
                      className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-white focus:outline-none focus:border-purple-500 h-24"
                      placeholder="Built a full-stack e-commerce platform with features like..."
                    />
                  </div>
                </div>
              );
            })}
            <button 
              onClick={addProject}
              className="w-full py-3 bg-white/10 border border-white/20 rounded-lg text-white font-semibold hover:bg-white/20 transition-all mb-4"
            >
              + Add Project
            </button>
          </div>

          <div className="mt-8 flex justify-between">
            <button 
              onClick={() => props.setBuilderStep(3)}
              className="px-6 py-3 bg-gray-700 rounded-lg text-white font-semibold hover:bg-gray-600 transition-all"
            >
              ← Back
            </button>
            <button 
              onClick={() => props.setBuilderStep(5)}
              className="px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg text-white font-semibold hover:opacity-90 transition-all"
            >
              Next: Select Role & Generate →
            </button>
          </div>
        </div>
      )}

      {/* Step 5: Select Role & Generate */}
      {props.builderStep === 5 && (
        <div className="max-w-3xl mx-auto bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
          <h3 className="text-2xl font-bold text-white mb-6">🎯 Select Role & Generate Resume</h3>
          
          <div className="mb-6">
            <label className="block text-gray-300 mb-4">Choose Your Target Job Role *</label>
            <div className="grid grid-cols-1 gap-3 max-h-[400px] overflow-y-auto pr-2">
              {JOB_ROLES_ARRAY.map(function(role) {
                const isSelected = props.resumeData.selectedRole && props.resumeData.selectedRole.id === role.id;
                return (
                  <button 
                    key={role.id} 
                    onClick={() => props.setResumeData(Object.assign({}, props.resumeData, { selectedRole: role }))}
                    className={'p-4 rounded-xl text-left transition-all border ' + (isSelected ? 'bg-purple-600 border-purple-400' : 'bg-white/10 border-white/20 hover:bg-white/20')}
                  >
                    <div className="flex items-center space-x-3">
                      <span className="text-2xl">{role.icon}</span>
                      <div>
                        <p className="text-white font-semibold">{role.title}</p>
                        <p className="text-gray-400 text-sm">{role.description}</p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {!props.resumeData.selectedRole && (
            <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4 mb-6">
              <p className="text-yellow-300">⚠️ Please select a job role to generate your tailored resume</p>
            </div>
          )}

          {props.resumeData.selectedRole && (
            <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4 mb-6">
              <p className="text-green-300">✅ Your resume will be optimized for: <strong>{props.resumeData.selectedRole.title}</strong></p>
              <p className="text-gray-300 text-sm mt-2">It will highlight the required skills: {props.resumeData.selectedRole.requiredSkills.slice(0, 5).join(', ')}</p>
            </div>
          )}

          <div className="mt-8 flex justify-between">
            <button 
              onClick={() => props.setBuilderStep(4)}
              className="px-6 py-3 bg-gray-700 rounded-lg text-white font-semibold hover:bg-gray-600 transition-all"
            >
              ← Back
            </button>
            <button 
              onClick={generatePDF}
              disabled={!props.resumeData.selectedRole}
              className="px-8 py-4 bg-gradient-to-r from-green-600 to-emerald-600 rounded-lg text-white font-bold text-lg hover:opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-green-500/50"
            >
              📄 Generate PDF Resume
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { JOB_ROLES, JobRole } from '@/types';
import jsPDF from 'jspdf';

export default function BuilderSection() {
  const [selectedRole, setSelectedRole] = useState<JobRole | null>(null);
  const [personalInfo, setPersonalInfo] = useState({
    name: '',
    email: '',
    phone: '',
    linkedin: '',
    github: ''
  });
  const [summary, setSummary] = useState('');
  const [experience] = useState([{ company: '', role: '', duration: '', description: '' }]);
  const [education] = useState([{ degree: '', institution: '', year: '' }]);
  const [skills, setSkills] = useState<string[]>([]);
  // Note: Project details are not currently used in the generated PDF.

  const generatePDF = () => {
    const doc = new jsPDF();
    
    // Header
    doc.setFontSize(24);
    doc.setTextColor(59, 130, 246);
    doc.text(personalInfo.name || 'Your Name', 20, 20);
    
    // Contact Info
    doc.setFontSize(10);
    doc.setTextColor(100, 116, 139);
    const contactInfo = [personalInfo.email, personalInfo.phone, personalInfo.linkedin].filter(Boolean).join(' | ');
    doc.text(contactInfo, 20, 28);
    
    // Professional Summary
    doc.setFontSize(14);
    doc.setTextColor(59, 130, 246);
    doc.text('Professional Summary', 20, 40);
    doc.setFontSize(11);
    doc.setTextColor(71, 85, 105);
    const summaryLines = doc.splitTextToSize(summary || 'A motivated professional...', 170);
    doc.text(summaryLines, 20, 47);
    
    // Experience Section
    let yPos = 65 + (summaryLines.length * 5);
    experience.forEach((exp) => {
      if (exp.company) {
        doc.setFontSize(14);
        doc.setTextColor(59, 130, 246);
        doc.text(`${exp.role} at ${exp.company}`, 20, yPos);
        doc.setFontSize(10);
        doc.setTextColor(100, 116, 139);
        doc.text(exp.duration, 20, yPos + 6);
        doc.setFontSize(11);
        doc.setTextColor(71, 85, 105);
        const expLines = doc.splitTextToSize(exp.description, 170);
        doc.text(expLines, 20, yPos + 12);
        yPos += 35 + (expLines.length * 5);
      }
    });
    
    // Education Section
    yPos += 10;
    doc.setFontSize(14);
    doc.setTextColor(59, 130, 246);
    doc.text('Education', 20, yPos);
    education.forEach((edu, index) => {
      if (edu.degree) {
        doc.setFontSize(11);
        doc.setTextColor(71, 85, 105);
        doc.text(`${edu.degree} - ${edu.institution} (${edu.year})`, 20, yPos + 8 + (index * 8));
      }
    });
    
    // Skills Section
    yPos += 30 + (education.length * 8);
    doc.setFontSize(14);
    doc.setTextColor(59, 130, 246);
    doc.text('Skills', 20, yPos);
    doc.setFontSize(11);
    doc.setTextColor(71, 85, 105);
    const skillsText = skills.join(', ') || 'List your key skills here';
    const skillsLines = doc.splitTextToSize(skillsText, 170);
    doc.text(skillsLines, 20, yPos + 7);
    
    // Save PDF
    doc.save(`${personalInfo.name || 'resume'}-${selectedRole?.title || 'role'}.pdf`);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="container mx-auto px-4 py-12"
    >
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-white mb-4">Resume Builder</h2>
        <p className="text-xl text-gray-300">Create an optimized resume tailored to your target role</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
        {/* Form Section */}
        <div className="space-y-6">
          {/* Role Selection */}
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
            <h3 className="text-xl font-semibold text-white mb-4">1. Select Target Role</h3>
            <div className="grid grid-cols-2 gap-3">
              {JOB_ROLES.map((role) => (
                <button
                  key={role.id}
                  onClick={() => setSelectedRole(role)}
                  className={`p-3 rounded-lg text-left transition-all border ${
                    selectedRole?.id === role.id
                      ? 'bg-purple-600 border-purple-400'
                      : 'bg-white/10 border-white/20 hover:bg-white/20'
                  }`}
                >
                  <span className="text-2xl block mb-1">{role.icon}</span>
                  <span className="text-white text-sm font-medium">{role.title}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Personal Information */}
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
            <h3 className="text-xl font-semibold text-white mb-4">2. Personal Information</h3>
            <div className="space-y-4">
              <input
                type="text"
                placeholder="Full Name *"
                value={personalInfo.name}
                onChange={(e) => setPersonalInfo({ ...personalInfo, name: e.target.value })}
                className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-purple-500"
              />
              <input
                type="email"
                placeholder="Email Address *"
                value={personalInfo.email}
                onChange={(e) => setPersonalInfo({ ...personalInfo, email: e.target.value })}
                className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-purple-500"
              />
              <input
                type="tel"
                placeholder="Phone Number"
                value={personalInfo.phone}
                onChange={(e) => setPersonalInfo({ ...personalInfo, phone: e.target.value })}
                className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-purple-500"
              />
              <input
                type="url"
                placeholder="LinkedIn Profile"
                value={personalInfo.linkedin}
                onChange={(e) => setPersonalInfo({ ...personalInfo, linkedin: e.target.value })}
                className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-purple-500"
              />
              <input
                type="url"
                placeholder="GitHub Profile"
                value={personalInfo.github}
                onChange={(e) => setPersonalInfo({ ...personalInfo, github: e.target.value })}
                className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-purple-500"
              />
            </div>
          </div>

          {/* Professional Summary */}
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
            <h3 className="text-xl font-semibold text-white mb-4">3. Professional Summary</h3>
            <textarea
              placeholder="Write a compelling summary highlighting your key achievements and career goals..."
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              rows={4}
              className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 resize-none"
            />
            {selectedRole && (
              <div className="mt-3 p-3 bg-purple-500/20 border border-purple-500/30 rounded-lg">
                <p className="text-sm text-purple-200">
                  <strong>💡 Tip for {selectedRole.title}:</strong> Highlight keywords like: {selectedRole.highlightTerms.slice(0, 3).join(', ')}
                </p>
              </div>
            )}
          </div>

          {/* Skills */}
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
            <h3 className="text-xl font-semibold text-white mb-4">4. Add Your Skills</h3>
            {selectedRole && (
              <div className="mb-4">
                <p className="text-sm text-gray-300 mb-2">Recommended skills for {selectedRole.title}:</p>
                <div className="flex flex-wrap gap-2">
                  {selectedRole.requiredSkills.map((skill) => (
                    <button
                      key={skill}
                      onClick={() => !skills.includes(skill) && setSkills([...skills, skill])}
                      className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-xs border border-blue-500/30 hover:bg-blue-500/30 transition-all"
                    >
                      + {skill}
                    </button>
                  ))}
                </div>
              </div>
            )}
            <div className="flex flex-wrap gap-2 mb-3">
              {skills.map((skill, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-green-500/20 text-green-300 rounded-full text-sm border border-green-500/30 flex items-center gap-2"
                >
                  {skill}
                  <button onClick={() => setSkills(skills.filter(s => s !== skill))} className="hover:text-white">×</button>
                </span>
              ))}
            </div>
            <input
              type="text"
              placeholder="Add custom skill and press Enter"
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  const value = (e.target as HTMLInputElement).value.trim();
                  if (value && !skills.includes(value)) {
                    setSkills([...skills, value]);
                    (e.target as HTMLInputElement).value = '';
                  }
                }
              }}
              className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-purple-500"
            />
          </div>

          {/* Generate Button */}
          <button
            onClick={generatePDF}
            disabled={!personalInfo.name || !personalInfo.email}
            className="w-full py-4 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg text-lg font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
          >
            📄 Generate & Download PDF
          </button>
        </div>

        {/* Preview Section */}
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 border border-white/20 sticky top-8 h-fit">
          <h3 className="text-2xl font-bold text-white mb-6">Resume Preview</h3>
          
          <div className="bg-white text-gray-800 p-8 rounded-lg min-h-[600px]">
            {/* Preview Header */}
            <div className="border-b-2 border-blue-600 pb-4 mb-4">
              <h2 className="text-3xl font-bold text-gray-900">{personalInfo.name || 'Your Name'}</h2>
              <p className="text-gray-600 mt-1">
                {[personalInfo.email, personalInfo.phone, personalInfo.linkedin].filter(Boolean).join(' | ') || 'Contact information'}
              </p>
            </div>

            {/* Preview Summary */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Professional Summary</h3>
              <p className="text-gray-600 text-sm">
                {summary || 'Your professional summary will appear here...'}
              </p>
            </div>

            {/* Preview Skills */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Skills</h3>
              <div className="flex flex-wrap gap-2">
                {skills.length > 0 ? (
                  skills.map((skill, index) => (
                    <span key={index} className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs">
                      {skill}
                    </span>
                  ))
                ) : (
                  <p className="text-gray-400 text-sm">Your skills will appear here...</p>
                )}
              </div>
            </div>

            {/* Preview Tips */}
            {selectedRole && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-6">
                <h4 className="font-semibold text-blue-900 mb-2">🎯 Optimized for {selectedRole.title}</h4>
                <p className="text-sm text-blue-700">
                  This resume is tailored with keywords and skills relevant to {selectedRole.title} positions.
                </p>
                <div className="mt-2 flex flex-wrap gap-1">
                  {selectedRole.highlightTerms.slice(0, 5).map((term, index) => (
                    <span key={index} className="text-xs bg-blue-200 text-blue-800 px-2 py-0.5 rounded">
                      {term}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

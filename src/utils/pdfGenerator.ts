import jsPDF from 'jspdf';

export function generateResumePDF(resumeData) {
  const doc = new jsPDF();
  
  // Set font to Times New Roman for professional look
  doc.setFont('times', 'normal');
  
  // Colors
  const primaryColor = [124, 58, 237]; // Purple
  const secondaryColor = [59, 130, 246]; // Blue
  const darkGray = [31, 41, 55];
  const lightGray = [107, 114, 128];
  
  let yPos = 20;
  
  // Header - Name
  doc.setFontSize(26);
  doc.setFont('times', 'bold');
  doc.setTextColor(...darkGray);
  doc.text(resumeData.personalInfo.name || 'Your Name', 105, yPos, { align: 'center' });
  yPos += 12;
  
  // Contact Info
  doc.setFontSize(10);
  doc.setFont('times', 'normal');
  doc.setTextColor(...lightGray);
  
  const contactLines = [];
  if (resumeData.personalInfo.email) contactLines.push(resumeData.personalInfo.email);
  if (resumeData.personalInfo.phone) contactLines.push(resumeData.personalInfo.phone);
  if (resumeData.personalInfo.linkedin) contactLines.push(resumeData.personalInfo.linkedin);
  if (resumeData.personalInfo.portfolio) contactLines.push(resumeData.personalInfo.portfolio);
  if (resumeData.personalInfo.location) contactLines.push(resumeData.personalInfo.location);
  
  doc.text(contactLines.join(' | '), 105, yPos, { align: 'center' });
  yPos += 15;
  
  // Horizontal line
  doc.setDrawColor(...primaryColor);
  doc.setLineWidth(0.5);
  doc.line(20, yPos, 190, yPos);
  yPos += 10;
  
  // Professional Summary
  if (resumeData.summary) {
    doc.setFontSize(14);
    doc.setFont('times', 'bold');
    doc.setTextColor(...primaryColor);
    doc.text('PROFESSIONAL SUMMARY', 20, yPos);
    yPos += 8;
    
    doc.setFontSize(11);
    doc.setFont('times', 'normal');
    doc.setTextColor(...darkGray);
    
    const summaryLines = doc.splitTextToSize(resumeData.summary, 170);
    doc.text(summaryLines, 20, yPos);
    yPos += (summaryLines.length * 5) + 8;
  }
  
  // Skills
  if (resumeData.skills && resumeData.skills.length > 0) {
    doc.setFontSize(14);
    doc.setFont('times', 'bold');
    doc.setTextColor(...primaryColor);
    doc.text('TECHNICAL SKILLS', 20, yPos);
    yPos += 8;
    
    doc.setFontSize(11);
    doc.setFont('times', 'normal');
    doc.setTextColor(...darkGray);
    
    const skillsText = resumeData.skills.join(' • ');
    const skillsLines = doc.splitTextToSize(skillsText, 170);
    doc.text(skillsLines, 20, yPos);
    yPos += (skillsLines.length * 5) + 8;
  }
  
  // Soft Skills
  if (resumeData.softSkills && resumeData.softSkills.length > 0) {
    doc.setFontSize(14);
    doc.setFont('times', 'bold');
    doc.setTextColor(...primaryColor);
    doc.text('SOFT SKILLS', 20, yPos);
    yPos += 8;
    
    doc.setFontSize(11);
    doc.setFont('times', 'normal');
    doc.setTextColor(...darkGray);
    
    const softSkillsText = resumeData.softSkills.join(' • ');
    const softSkillsLines = doc.splitTextToSize(softSkillsText, 170);
    doc.text(softSkillsLines, 20, yPos);
    yPos += (softSkillsLines.length * 5) + 8;
  }
  
  // Experience
  if (resumeData.experience && resumeData.experience.length > 0) {
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...primaryColor);
    doc.text('WORK EXPERIENCE', 20, yPos);
    yPos += 8;
    
    resumeData.experience.forEach((exp) => {
      // Company and Role
      doc.setFontSize(12);
      doc.setFont('times', 'bold');
      doc.setTextColor(...darkGray);
      doc.text(exp.role || 'Position', 20, yPos);
      
      if (exp.company) {
        doc.setFont('times', 'italic');
        doc.setTextColor(...secondaryColor);
        doc.text(' at ' + exp.company, 20 + doc.getTextWidth(exp.role), yPos);
      }
      yPos += 7;
      
      // Duration
      if (exp.duration) {
        doc.setFontSize(10);
        doc.setFont('times', 'italic');
        doc.setTextColor(...lightGray);
        doc.text(exp.duration, 20, yPos);
        yPos += 6;
      }
      
      // Description
      if (exp.description) {
        doc.setFontSize(11);
        doc.setFont('times', 'normal');
        doc.setTextColor(...darkGray);
        
        const descLines = doc.splitTextToSize(exp.description, 170);
        doc.text(descLines, 20, yPos);
        yPos += (descLines.length * 6) + 10; // Increased spacing between entries
      }
    });
  }
  
  // Education
  if (resumeData.education && resumeData.education.length > 0) {
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...primaryColor);
    doc.text('EDUCATION', 20, yPos);
    yPos += 8;
    
    resumeData.education.forEach((edu) => {
      doc.setFontSize(12);
      doc.setFont('times', 'bold');
      doc.setTextColor(...darkGray);
      doc.text(edu.degree || 'Degree', 20, yPos);
      
      if (edu.institution) {
        doc.setFont('times', 'italic');
        doc.setTextColor(...secondaryColor);
        doc.text(' - ' + edu.institution, 20 + doc.getTextWidth(edu.degree), yPos);
      }
      yPos += 7;
      
      const eduDetails = [];
      if (edu.year) eduDetails.push(edu.year);
      if (edu.gpa) eduDetails.push('GPA: ' + edu.gpa);
      
      if (eduDetails.length > 0) {
        doc.setFontSize(10);
        doc.setFont('times', 'normal');
        doc.setTextColor(...lightGray);
        doc.text(eduDetails.join(' | '), 20, yPos);
        yPos += 6;
      }
      yPos += 4;
    });
  }
  
  // Projects
  if (resumeData.projects && resumeData.projects.length > 0) {
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...primaryColor);
    doc.text('PROJECTS', 20, yPos);
    yPos += 8;
    
    resumeData.projects.forEach((project) => {
      // Project Title
      doc.setFontSize(12);
      doc.setFont('times', 'bold');
      doc.setTextColor(...darkGray);
      doc.text(project.title || 'Project', 20, yPos);
      yPos += 7;
      
      // Technologies
      if (project.technologies) {
        doc.setFontSize(10);
        doc.setFont('times', 'italic');
        doc.setTextColor(...secondaryColor);
        doc.text('Technologies: ' + project.technologies, 20, yPos);
        yPos += 6;
      }
      
      // Description
      if (project.description) {
        doc.setFontSize(11);
        doc.setFont('times', 'normal');
        doc.setTextColor(...darkGray);
        
        const projLines = doc.splitTextToSize(project.description, 170);
        doc.text(projLines, 20, yPos);
        yPos += (projLines.length * 6) + 10; // Better spacing
      }
    });
  }
  
  // Target Role (if selected)
  if (resumeData.selectedRole) {
    yPos += 5;
    
    // Add page break if needed
    if (yPos > 250) {
      doc.addPage();
      yPos = 20;
    }
    
    doc.setFontSize(12);
    doc.setFont('times', 'bold');
    doc.setTextColor(...primaryColor);
    doc.text('TARGET ROLE', 20, yPos);
    yPos += 7;
    
    doc.setFontSize(11);
    doc.setFont('times', 'normal');
    doc.setTextColor(...darkGray);
    doc.text(resumeData.selectedRole.title, 20, yPos);
    yPos += 6;
    
    doc.setFont('times', 'italic');
    doc.setTextColor(...lightGray);
    doc.text('Key Skills: ' + resumeData.selectedRole.requiredSkills.slice(0, 5).join(', '), 20, yPos);
  }
  
  // Save the PDF
  const fileName = (resumeData.personalInfo.name || 'Resume') + '_Resume.pdf';
  doc.save(fileName.replace(/\s+/g, '_'));
  
  return true;
}

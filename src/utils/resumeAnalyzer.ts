import { jobRoleRequirements } from './jobRolesDB';

// Smart AI-based Resume Analyzer
export function analyzeResume(resumeText: string, roleId: string) {
  const role = jobRoleRequirements[roleId as keyof typeof jobRoleRequirements];

  if (!role) {
    return {
      matchPercentage: 0,
      matchedSkills: [],
      missingSkills: [],
      strengths: [],
      weaknesses: [],
      recommendations: [],
      score: 0
    };
  }

  // Pre-process text once for efficiency
  const textLower = resumeText.toLowerCase();
  const words = resumeText
    .split(/\s+/)
    .map(w => w.trim())
    .filter(Boolean);
  const wordCount = words.length;

  // Analyze technical skills with optimized matching
  const allSkills = [...role.requiredSkills, ...role.niceToHaveSkills];

  // Single pass through text for all skills
  const matchedSkills = allSkills.filter(skill => {
    const skillLower = skill.toLowerCase();
    const firstWord = skillLower.split(' ')[0];

    // Fast checks first
    if (textLower.includes(skillLower)) return true;
    if (textLower.includes(firstWord) && firstWord.length > 2) return true;

    // Special cases for common abbreviations
    if (skillLower === 'javascript' && textLower.includes('js')) return true;
    if (skillLower === 'react' && textLower.includes('react.js')) return true;
    if (skillLower === 'aws' && textLower.includes('amazon web services')) return true;
    if (skillLower === 'node.js' && textLower.includes('nodejs')) return true;

    return false;
  });

  const missingSkills = allSkills.filter(skill => !matchedSkills.includes(skill));
  const requiredMatches = matchedSkills.filter(skill =>
    role.requiredSkills.map(s => s.toLowerCase()).includes(skill.toLowerCase())
  );

  // Calculate weighted match percentage (optimized)
  const maxScore = (role.requiredSkills.length * 2) + role.niceToHaveSkills.length;
  const actualScore = (requiredMatches.length * 2) + (matchedSkills.length - requiredMatches.length);
  const matchPercentage = Math.round((actualScore / maxScore) * 100);

  // Analyze competencies with cached regex
  const competencyMatches = role.technicalCompetencies.filter(comp =>
    textLower.includes(comp.toLowerCase().split(' ')[0])
  );

  // Check for action verbs and achievements (optimized with Set lookup)
  const actionVerbs = new Set(['developed', 'created', 'implemented', 'led', 'optimized', 'designed', 'built', 'managed', 'launched', 'delivered', 'improved', 'increased', 'reduced', 'enhanced']);
  const hasStrongActionVerbs = Array.from(actionVerbs).some(verb => textLower.includes(verb));

  // Single regex for metrics detection
  const metricsPattern = /\d+%|\$\d+|\d+x|increased|decreased|reduced|improved|enhanced|boosted|saved|generated/i;
  const hasQuantifiableAchievements = metricsPattern.test(textLower);

  // Detect soft skills (optimized with Set)
  const softSkillKeywords = new Set([
    'communication', 'leadership', 'teamwork', 'problem solving', 'time management',
    'adaptability', 'creativity', 'critical thinking', 'collaboration', 'presentation',
    'negotiation', 'mentoring', 'coaching', 'facilitation'
  ]);

  const detectedSoftSkills = Array.from(softSkillKeywords).filter(skill =>
    textLower.includes(skill.toLowerCase())
  );

  // Generate intelligent recommendations (optimized)
  const recommendations = [];

  // Critical gaps (missing required skills) - only if there are actual gaps
  const criticalMissing = role.requiredSkills.filter(skill =>
    !matchedSkills.includes(skill)
  );

  if (criticalMissing.length > 0) {
    recommendations.push({
      priority: 'CRITICAL',
      category: 'Technical Skills',
      title: `Missing Required Skills (${criticalMissing.length})`,
      description: `Your resume lacks these essential skills: ${criticalMissing.slice(0, 3).join(', ')}`,
      action: `Add courses, projects, or experience demonstrating: ${criticalMissing.slice(0, 3).join(', ')}`,
      impact: 'High - These are minimum requirements for the role'
    });
  }

  // Strong skills to highlight - only if there are strong matches
  const strongSkills = matchedSkills.filter(skill =>
    role.requiredSkills.map(s => s.toLowerCase()).includes(skill.toLowerCase())
  );

  if (strongSkills.length > 0 && strongSkills.length >= role.requiredSkills.length * 0.5) {
    recommendations.push({
      priority: 'STRENGTH',
      category: 'Technical Skills',
      title: `Highlight These Strengths`,
      description: `You have ${strongSkills.length} required skills. Make them prominent!`,
      action: `Move these skills to a "Key Skills" section at the top of your resume`,
      impact: 'Medium - Helps you pass ATS screening'
    });
  }

  // Action verbs check
  if (!hasStrongActionVerbs) {
    recommendations.push({
      priority: 'HIGH',
      category: 'Content Quality',
      title: 'Weak Action Verbs',
      description: 'Your bullet points lack strong action verbs',
      action: 'Start each bullet with: Developed, Created, Led, Optimized, Designed, Implemented',
      impact: 'High - Strong verbs make your achievements stand out'
    });
  }

  // Quantifiable achievements
  if (!hasQuantifiableAchievements) {
    recommendations.push({
      priority: 'HIGH',
      category: 'Achievements',
      title: 'Add Quantifiable Metrics',
      description: 'Your resume lacks numbers and measurable outcomes',
      action: 'Add metrics like: "Improved performance by 40%", "Reduced costs by $5K", "Increased efficiency by 25%"',
      impact: 'High - Numbers prove your impact and catch recruiter attention'
    });
  }

  // Responsibilities alignment - optimized check
  const responsibilityKeywords = new Set(
    role.responsibilities.flatMap(r => r.toLowerCase().split(' '))
  );
  const responsibilityMatch = Array.from(responsibilityKeywords).filter(keyword =>
    keyword.length > 3 && textLower.includes(keyword)
  ).length;

  if (responsibilityMatch < 3) {
    recommendations.push({
      priority: 'MEDIUM',
      category: 'Experience Alignment',
      title: 'Align With Role Responsibilities',
      description: 'Your experience doesn\'t clearly match typical responsibilities for this role',
      action: `Review these key responsibilities: ${role.responsibilities.slice(0, 3).join('; ')}. Add relevant experience.`,
      impact: 'Medium - Shows you understand the role'
    });
  }

  // Tools and technologies - only check if tools exist
  if (role.tools && role.tools.length > 0) {
    const toolMatches = role.tools.filter(tool =>
      textLower.includes(tool.toLowerCase())
    );

    if (toolMatches.length < 1) {
      recommendations.push({
        priority: 'MEDIUM',
        category: 'Tools & Technologies',
        title: 'Add Industry Tools',
        description: `Familiarize yourself with standard tools: ${role.tools.join(', ')}`,
        action: 'Add any tools you\'ve used. Consider learning the most common ones through online courses.',
        impact: 'Medium - Shows practical, hands-on experience'
      });
    }
  }

  // Key terms optimization - only if key terms exist
  if (role.keyTerms && role.keyTerms.length > 0) {
    const keyTermMatches = role.keyTerms.filter(term =>
      textLower.includes(term.toLowerCase())
    );

    if (keyTermMatches.length < 1) {
      recommendations.push({
        priority: 'LOW',
        category: 'ATS Optimization',
        title: 'Add Industry Keywords',
        description: `Include these industry terms: ${role.keyTerms.slice(0, 5).join(', ')}`,
        action: 'Naturally incorporate these terms in your summary and experience sections',
        impact: 'Low - Helps with ATS ranking but not critical'
      });
    }
  }

  // Education/Projects tips - always include but make conditional
  if (wordCount < 200) {
    recommendations.push({
      priority: 'TIP',
      category: 'Content Length',
      title: 'Expand Your Content',
      description: 'Your resume is quite brief. Add more details about your experience and achievements.',
      action: 'Include more specific examples, metrics, and detailed project descriptions.',
      impact: 'Tip - More content helps demonstrate your qualifications'
    });
  } else {
    recommendations.push({
      priority: 'TIP',
      category: 'Education & Projects',
      title: role.educationTips,
      description: 'Tailor your education section for this role',
      action: 'Include relevant coursework, projects, and technologies used',
      impact: 'Tip - Makes your education more impactful'
    });
  }

  // Experience formatting tip
  recommendations.push({
    priority: 'TIP',
    category: 'Experience Section',
    title: role.experienceTips,
    description: 'Format your experience for maximum impact',
    action: 'Use the STAR method: Situation, Task, Action, Result',
    impact: 'Tip - Makes your experience more compelling'
  });

  // Calculate overall score (optimized)
  let score = 0;

  // Technical skills: 50 points (weighted by match percentage)
  score += (matchPercentage / 100) * 50;

  // Action verbs: 15 points
  if (hasStrongActionVerbs) score += 15;

  // Quantifiable achievements: 20 points
  if (hasQuantifiableAchievements) score += 20;

  // Competency alignment: 15 points
  const competencyScore = (competencyMatches.length / Math.max(role.technicalCompetencies.length, 1)) * 15;
  score += competencyScore;

  const finalScore = Math.min(100, Math.max(0, Math.round(score)));

  // Map detailed recommendations into simplified suggestions (optimized)
  const suggestions = recommendations
    .filter(rec => rec.priority !== 'TIP') // Only include actionable recommendations
    .slice(0, 5) // Limit to top 5
    .map(rec => ({
      priority: rec.priority === 'CRITICAL' ? 'HIGH' : rec.priority,
      title: rec.title,
      message: `${rec.description} ${rec.action}`.trim(),
      items: []
    }));

  return {
    matchPercentage,
    matchedSkills,
    missingSkills,
    strengths: requiredMatches,
    weaknesses: criticalMissing,
    recommendations: recommendations.sort((a, b) => {
      const priorityOrder: Record<string, number> = { 'CRITICAL': 0, 'HIGH': 1, 'MEDIUM': 2, 'LOW': 3, 'STRENGTH': 4, 'TIP': 5 };
      return priorityOrder[a.priority as keyof typeof priorityOrder] - priorityOrder[b.priority as keyof typeof priorityOrder];
    }),
    score: finalScore,
    overallScore: finalScore,
    suggestions,
    detectedSoftSkills,
    wordCount,
    hasActionVerbs: hasStrongActionVerbs,
    hasNumbers: hasQuantifiableAchievements,
    hasMetrics: hasQuantifiableAchievements,
    competencyMatches
  };
}

// Format suggestions for display
export type Recommendation = {
  priority: string;
  category: string;
  title: string;
  description: string;
  action: string;
  impact: string;
};

export function formatRecommendations(recommendations: Recommendation[]) {
  return recommendations.map(rec => ({
    priority: rec.priority,
    category: rec.category,
    title: rec.title,
    description: rec.description,
    action: rec.action,
    impact: rec.impact
  }));
}

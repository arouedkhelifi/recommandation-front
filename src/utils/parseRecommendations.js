export const parseRecommendations = (recommendationsText) => {
  // Clean up escaped newlines
  const cleanText = recommendationsText.replace(/\\n/g, '\n');
  
  const categories = {
    performance: '',
    efficiency: '',
    greenit: '',
    design: '',
    summary: ''
  };
  
  // Split by emoji headers and process
  const sections = cleanText.split(/(?=🔶\s*\*\*)/);
  
  sections.forEach(section => {
    const lowerSection = section.toLowerCase();
    
    if (lowerSection.includes('performance')) {
      categories.performance = section.trim();
    } else if (lowerSection.includes('efficiency')) {
      categories.efficiency = section.trim();
    } else if (lowerSection.includes('environmental') || lowerSection.includes('green')) {
      categories.greenit = section.trim();
    } else if (lowerSection.includes('software design') || lowerSection.includes('design principles')) {
      categories.design = section.trim();
    }
  });
  
  // Create summary from metrics and overview
  categories.summary = createSummary(categories);
  
  return categories;
};

const createSummary = (categories) => {
  const issueCount = Object.values(categories).reduce((count, text) => {
    return count + (text.match(/⚠️\s*\*\*Issue\*\*/g) || []).length;
  }, 0);
  
  return `## 📊 Analysis Summary\n\nTotal issues found: ${issueCount}\n\n### Categories:\n${
    Object.entries(categories)
      .filter(([key]) => key !== 'summary')
      .map(([key, text]) => {
        const count = (text.match(/⚠️\s*\*\*Issue\*\*/g) || []).length;
        return `- **${key.charAt(0).toUpperCase() + key.slice(1)}**: ${count} issues`;
      })
      .join('\n')
  }`;
};
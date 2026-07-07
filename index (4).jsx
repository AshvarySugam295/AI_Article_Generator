import React from 'react';
import Icon from '../../../components/AppIcon';

const ArticlePreviewSection = ({ topic, configuration, isVisible }) => {
  if (!isVisible || !topic?.trim()) return null;

  const getAudienceLevelText = (level) => {
    const levels = {
      elementary: 'Elementary Level',
      middle: 'Middle School Level', 
      high: 'High School Level',
      college: 'College Level'
    };
    return levels?.[level] || 'General Audience';
  };

  const getLengthText = (length) => {
    const lengths = {
      short: '300-500 words',
      medium: '500-800 words',
      long: '800-1200 words'
    };
    return lengths?.[length] || 'Medium length';
  };

  const mockPreviewContent = `
# ${topic}

## Learning Objectives
By the end of this article, you will understand:
• The fundamental concepts of ${topic?.toLowerCase()}
• Key principles and applications
• Real-world examples and significance

## Introduction
This article provides a comprehensive overview of ${topic?.toLowerCase()}, designed for ${getAudienceLevelText(configuration?.audienceLevel)?.toLowerCase()} students.

## Key Concepts
• **Definition**: Clear explanation of main terms
• **Core Principles**: Essential understanding points
• **Applications**: How this applies in real situations

## Examples and Applications
• Real-world scenario 1
• Practical application 2
• Case study example 3

## Summary
Key takeaways and important points to remember about ${topic?.toLowerCase()}.
  `?.trim();

  return (
    <div className="bg-card rounded-lg border border-border elevation-1">
      <div className="p-6 space-y-4">
        <div className="flex items-center space-x-3">
          <div className="flex items-center justify-center w-10 h-10 bg-success/10 rounded-lg">
            <Icon name="Eye" size={20} className="text-success" />
          </div>
          <div>
            <h2 className="font-heading font-semibold text-xl text-card-foreground">
              Article Preview
            </h2>
            <p className="font-body text-sm text-muted-foreground">
              Preview of your generated article structure
            </p>
          </div>
        </div>

        {/* Configuration Summary */}
        <div className="bg-muted/50 rounded-lg p-4 space-y-2">
          <div className="flex flex-wrap gap-4 text-sm">
            <div className="flex items-center space-x-2">
              <Icon name="Users" size={16} className="text-primary" />
              <span className="font-body text-muted-foreground">
                {getAudienceLevelText(configuration?.audienceLevel)}
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <Icon name="FileText" size={16} className="text-primary" />
              <span className="font-body text-muted-foreground">
                {getLengthText(configuration?.articleLength)}
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <Icon name="Target" size={16} className="text-primary" />
              <span className="font-body text-muted-foreground">
                {configuration?.contentFocus?.length} focus areas
              </span>
            </div>
          </div>
        </div>

        {/* Preview Content */}
        <div className="border border-border rounded-lg p-4 bg-background max-h-96 overflow-y-auto">
          <div className="prose prose-sm max-w-none">
            <pre className="whitespace-pre-wrap font-body text-sm text-foreground leading-relaxed">
              {mockPreviewContent}
            </pre>
          </div>
        </div>

        {/* Selected Focus Areas */}
        {configuration?.contentFocus?.length > 0 && (
          <div className="space-y-2">
            <h3 className="font-body font-medium text-sm text-card-foreground">
              Selected Focus Areas:
            </h3>
            <div className="flex flex-wrap gap-2">
              {configuration?.contentFocus?.map((focus) => (
                <span
                  key={focus}
                  className="px-2 py-1 bg-primary/10 text-primary rounded-md text-xs font-body capitalize"
                >
                  {focus?.replace(/([A-Z])/g, ' $1')?.trim()}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Additional Options Summary */}
        {(configuration?.includeBibliography || configuration?.generateSummary || configuration?.addLearningObjectives) && (
          <div className="space-y-2">
            <h3 className="font-body font-medium text-sm text-card-foreground">
              Additional Features:
            </h3>
            <div className="space-y-1">
              {configuration?.addLearningObjectives && (
                <div className="flex items-center space-x-2 text-xs">
                  <Icon name="Target" size={12} className="text-success" />
                  <span className="font-body text-muted-foreground">Learning objectives included</span>
                </div>
              )}
              {configuration?.generateSummary && (
                <div className="flex items-center space-x-2 text-xs">
                  <Icon name="FileText" size={12} className="text-success" />
                  <span className="font-body text-muted-foreground">Summary section included</span>
                </div>
              )}
              {configuration?.includeBibliography && (
                <div className="flex items-center space-x-2 text-xs">
                  <Icon name="BookOpen" size={12} className="text-success" />
                  <span className="font-body text-muted-foreground">Bibliography included</span>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ArticlePreviewSection;
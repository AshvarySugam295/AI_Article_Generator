import React, { useState } from 'react';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';
import Icon from '../../../components/AppIcon';

const ConfigurationPanel = ({ 
  configuration, 
  onConfigurationChange,
  isExpanded,
  onToggleExpanded 
}) => {
  const audienceLevels = [
    { value: 'elementary', label: 'Elementary (Ages 6-11)', description: 'Simple language, basic concepts' },
    { value: 'middle', label: 'Middle School (Ages 11-14)', description: 'Moderate complexity, detailed explanations' },
    { value: 'high', label: 'High School (Ages 14-18)', description: 'Advanced concepts, analytical thinking' },
    { value: 'college', label: 'College Level (18+)', description: 'Complex topics, academic depth' }
  ];

  const articleLengths = [
    { value: 'short', label: 'Short (300-500 words)', description: 'Quick overview, key points' },
    { value: 'medium', label: 'Medium (500-800 words)', description: 'Balanced detail, comprehensive' },
    { value: 'long', label: 'Long (800-1200 words)', description: 'In-depth analysis, extensive coverage' }
  ];

  const contentFocusOptions = [
    { id: 'definitions', label: 'Key Definitions', description: 'Include important term explanations' },
    { id: 'examples', label: 'Real-world Examples', description: 'Practical applications and cases' },
    { id: 'diagrams', label: 'Visual Descriptions', description: 'Detailed visual element descriptions' },
    { id: 'questions', label: 'Study Questions', description: 'Review questions for learning' },
    { id: 'timeline', label: 'Historical Timeline', description: 'Chronological progression of events' },
    { id: 'comparisons', label: 'Comparisons & Contrasts', description: 'Analyze similarities and differences' }
  ];

  const handleFocusChange = (focusId, checked) => {
    const updatedFocus = checked 
      ? [...configuration?.contentFocus, focusId]
      : configuration?.contentFocus?.filter(id => id !== focusId);
    
    onConfigurationChange({
      ...configuration,
      contentFocus: updatedFocus
    });
  };

  return (
    <div className="bg-card rounded-lg border border-border elevation-1">
      <button
        onClick={onToggleExpanded}
        className="w-full flex items-center justify-between p-6 hover:bg-muted/50 transition-colors duration-200 rounded-lg"
      >
        <div className="flex items-center space-x-3">
          <div className="flex items-center justify-center w-10 h-10 bg-accent/10 rounded-lg">
            <Icon name="Settings" size={20} className="text-accent" />
          </div>
          <div className="text-left">
            <h2 className="font-heading font-semibold text-xl text-card-foreground">
              Article Configuration
            </h2>
            <p className="font-body text-sm text-muted-foreground">
              Customize your article generation settings
            </p>
          </div>
        </div>
        <Icon 
          name={isExpanded ? "ChevronUp" : "ChevronDown"} 
          size={20} 
          className="text-muted-foreground" 
        />
      </button>
      {isExpanded && (
        <div className="px-6 pb-6 space-y-6 border-t border-border">
          {/* Target Audience */}
          <div className="space-y-3">
            <Select
              label="Target Audience Level"
              description="Choose the appropriate educational level for your article"
              options={audienceLevels}
              value={configuration?.audienceLevel}
              onChange={(value) => onConfigurationChange({
                ...configuration,
                audienceLevel: value
              })}
              className="w-full"
            />
          </div>

          {/* Article Length */}
          <div className="space-y-3">
            <Select
              label="Article Length"
              description="Select the desired length and depth of content"
              options={articleLengths}
              value={configuration?.articleLength}
              onChange={(value) => onConfigurationChange({
                ...configuration,
                articleLength: value
              })}
              className="w-full"
            />
          </div>

          {/* Content Focus Areas */}
          <div className="space-y-4">
            <div>
              <h3 className="font-body font-medium text-base text-card-foreground mb-1">
                Content Focus Areas
              </h3>
              <p className="font-body text-sm text-muted-foreground">
                Select elements to include in your article
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {contentFocusOptions?.map((option) => (
                <div key={option?.id} className="space-y-1">
                  <Checkbox
                    label={option?.label}
                    description={option?.description}
                    checked={configuration?.contentFocus?.includes(option?.id)}
                    onChange={(e) => handleFocusChange(option?.id, e?.target?.checked)}
                    size="default"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Advanced Options */}
          <div className="pt-4 border-t border-border space-y-3">
            <h3 className="font-body font-medium text-base text-card-foreground">
              Advanced Options
            </h3>
            
            <div className="space-y-3">
              <Checkbox
                label="Include Bibliography"
                description="Add suggested reading and reference materials"
                checked={configuration?.includeBibliography}
                onChange={(e) => onConfigurationChange({
                  ...configuration,
                  includeBibliography: e?.target?.checked
                })}
              />
              
              <Checkbox
                label="Generate Summary"
                description="Create a brief summary at the end of the article"
                checked={configuration?.generateSummary}
                onChange={(e) => onConfigurationChange({
                  ...configuration,
                  generateSummary: e?.target?.checked
                })}
              />
              
              <Checkbox
                label="Add Learning Objectives"
                description="Include clear learning goals at the beginning"
                checked={configuration?.addLearningObjectives}
                onChange={(e) => onConfigurationChange({
                  ...configuration,
                  addLearningObjectives: e?.target?.checked
                })}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ConfigurationPanel;
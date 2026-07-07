import React from 'react';
import Input from '../../../components/ui/Input';
import Icon from '../../../components/AppIcon';

const TopicInputSection = ({ 
  topic, 
  onTopicChange, 
  characterCount, 
  maxCharacters = 200,
  error 
}) => {
  const exampleTopics = [
    "Photosynthesis in plants",
    "The water cycle and climate",
    "Ancient Egyptian civilization",
    "Basic algebra concepts",
    "Cell structure and function"
  ];

  return (
    <div className="bg-card rounded-lg p-6 border border-border elevation-1">
      <div className="space-y-4">
        <div className="flex items-center space-x-3">
          <div className="flex items-center justify-center w-10 h-10 bg-primary/10 rounded-lg">
            <Icon name="PenTool" size={20} className="text-primary" />
          </div>
          <div>
            <h2 className="font-heading font-semibold text-xl text-card-foreground">
              Article Topic
            </h2>
            <p className="font-body text-sm text-muted-foreground">
              Enter the subject you'd like to create an educational article about
            </p>
          </div>
        </div>

        <div className="space-y-3">
          <Input
            type="text"
            placeholder="e.g., The Solar System and Planets"
            value={topic}
            onChange={(e) => onTopicChange(e?.target?.value)}
            error={error}
            className="text-base"
            maxLength={maxCharacters}
          />
          
          <div className="flex items-center justify-between text-xs">
            <span className={`font-body ${characterCount > maxCharacters * 0.8 ? 'text-warning' : 'text-muted-foreground'}`}>
              {characterCount}/{maxCharacters} characters
            </span>
            {characterCount > maxCharacters * 0.8 && (
              <div className="flex items-center space-x-1 text-warning">
                <Icon name="AlertTriangle" size={12} />
                <span className="font-body">Approaching limit</span>
              </div>
            )}
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="font-body font-medium text-sm text-card-foreground">
            Example Topics:
          </h3>
          <div className="flex flex-wrap gap-2">
            {exampleTopics?.map((example, index) => (
              <button
                key={index}
                onClick={() => onTopicChange(example)}
                className="px-3 py-1.5 bg-muted hover:bg-muted/80 rounded-md text-xs font-body text-muted-foreground hover:text-foreground transition-colors duration-200 border border-border hover:border-primary/20"
              >
                {example}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopicInputSection;
import React from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const GenerationControls = ({ 
  onGenerate, 
  onSaveDraft, 
  onReset,
  isGenerating = false,
  canGenerate = false,
  estimatedTime = null 
}) => {
  return (
    <div className="bg-card rounded-lg border border-border elevation-1 p-6">
      <div className="space-y-4">
        {/* Main Generation Button */}
        <div className="space-y-3">
          <Button
            variant="default"
            size="lg"
            fullWidth
            onClick={onGenerate}
            disabled={!canGenerate || isGenerating}
            loading={isGenerating}
            iconName="Zap"
            iconPosition="left"
            className="h-12"
          >
            {isGenerating ? 'Generating Article...' : 'Generate Article'}
          </Button>
          
          {estimatedTime && isGenerating && (
            <div className="flex items-center justify-center space-x-2 text-sm text-muted-foreground">
              <Icon name="Clock" size={16} />
              <span className="font-body">Estimated time: {estimatedTime}</span>
            </div>
          )}
        </div>

        {/* Secondary Actions */}
        <div className="flex flex-col sm:flex-row gap-3">
          <Button
            variant="outline"
            size="default"
            onClick={onSaveDraft}
            disabled={isGenerating || !canGenerate}
            iconName="Save"
            iconPosition="left"
            className="flex-1"
          >
            Save as Draft
          </Button>
          
          <Button
            variant="ghost"
            size="default"
            onClick={onReset}
            disabled={isGenerating}
            iconName="RotateCcw"
            iconPosition="left"
            className="flex-1"
          >
            Reset Form
          </Button>
        </div>

        {/* Generation Tips */}
        <div className="bg-muted/50 rounded-lg p-4 space-y-2">
          <div className="flex items-center space-x-2">
            <Icon name="Lightbulb" size={16} className="text-accent" />
            <h3 className="font-body font-medium text-sm text-card-foreground">
              Generation Tips
            </h3>
          </div>
          <ul className="space-y-1 text-xs font-body text-muted-foreground">
            <li className="flex items-start space-x-2">
              <span className="text-primary mt-0.5">•</span>
              <span>Be specific with your topic for better results</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-primary mt-0.5">•</span>
              <span>Select appropriate audience level for content complexity</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-primary mt-0.5">•</span>
              <span>Choose focus areas that match your learning objectives</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-primary mt-0.5">•</span>
              <span>Generation typically takes 30-60 seconds</span>
            </li>
          </ul>
        </div>

        {/* Quick Actions */}
        <div className="pt-4 border-t border-border">
          <div className="flex items-center justify-between">
            <span className="font-body text-sm text-muted-foreground">
              Quick Actions:
            </span>
            <div className="flex space-x-2">
              <button
                onClick={() => window.history?.back()}
                className="flex items-center space-x-1 px-3 py-1.5 text-xs font-body text-muted-foreground hover:text-foreground transition-colors duration-200"
                disabled={isGenerating}
              >
                <Icon name="ArrowLeft" size={12} />
                <span>Back</span>
              </button>
              <button
                onClick={() => window.location?.reload()}
                className="flex items-center space-x-1 px-3 py-1.5 text-xs font-body text-muted-foreground hover:text-foreground transition-colors duration-200"
                disabled={isGenerating}
              >
                <Icon name="RefreshCw" size={12} />
                <span>Refresh</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GenerationControls;
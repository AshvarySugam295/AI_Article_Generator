import React from 'react';
import Icon from '../AppIcon';

const LoadingStateOverlay = ({ 
  isVisible = false, 
  message = 'Processing...', 
  progress = null,
  estimatedTime = null,
  className = '' 
}) => {
  if (!isVisible) return null;

  return (
    <div className={`fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center ${className}`}>
      <div className="bg-card rounded-lg p-8 max-w-sm w-full mx-4 elevation-3 animate-scale-in">
        <div className="flex flex-col items-center space-y-4">
          {/* Loading Spinner */}
          <div className="relative">
            <div className="w-12 h-12 border-4 border-muted rounded-full animate-spin border-t-primary"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <Icon name="Zap" size={20} className="text-primary animate-pulse" />
            </div>
          </div>

          {/* Message */}
          <div className="text-center space-y-2">
            <h3 className="font-heading font-medium text-lg text-card-foreground">
              {message}
            </h3>
            
            {estimatedTime && (
              <p className="font-body text-sm text-muted-foreground">
                Estimated time: {estimatedTime}
              </p>
            )}
          </div>

          {/* Progress Bar */}
          {progress !== null && (
            <div className="w-full space-y-2">
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>Progress</span>
                <span>{Math.round(progress)}%</span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div 
                  className="bg-primary h-2 rounded-full transition-all duration-300 ease-out-smooth"
                  style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
                />
              </div>
            </div>
          )}

          {/* AI Generation Steps */}
          <div className="w-full space-y-2">
            <div className="flex items-center space-x-2 text-sm">
              <Icon name="Brain" size={16} className="text-primary" />
              <span className="font-body text-muted-foreground">
                AI is analyzing your requirements...
              </span>
            </div>
            <div className="flex items-center space-x-2 text-sm">
              <Icon name="FileText" size={16} className="text-muted-foreground" />
              <span className="font-body text-muted-foreground">
                Generating educational content...
              </span>
            </div>
            <div className="flex items-center space-x-2 text-sm">
              <Icon name="CheckCircle" size={16} className="text-muted-foreground" />
              <span className="font-body text-muted-foreground">
                Finalizing article structure...
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoadingStateOverlay;
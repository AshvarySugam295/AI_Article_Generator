import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const WelcomeBanner = ({ userName, onGetStarted, onViewTutorial }) => {
  const currentHour = new Date()?.getHours();
  const getGreeting = () => {
    if (currentHour < 12) return 'Good morning';
    if (currentHour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div className="bg-gradient-to-r from-primary/10 via-primary/5 to-accent/10 rounded-xl border border-border p-6 lg:p-8 mb-8">
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between space-y-4 lg:space-y-0">
        <div className="flex-1">
          <div className="flex items-center space-x-3 mb-3">
            <div className="flex items-center justify-center w-12 h-12 bg-primary rounded-full">
              <Icon name="BookOpen" size={24} color="white" strokeWidth={2.5} />
            </div>
            <div>
              <h1 className="font-heading font-semibold text-xl lg:text-2xl text-card-foreground">
                {getGreeting()}, {userName}!
              </h1>
              <p className="font-body text-sm text-muted-foreground">
                Ready to create amazing educational content?
              </p>
            </div>
          </div>
          
          <p className="font-body text-base text-muted-foreground max-w-2xl leading-relaxed">
            Transform any topic into comprehensive educational articles with AI-powered content generation. 
            Perfect for educators, students, and content creators who need structured learning materials.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-2 sm:space-y-0 sm:space-x-3 w-full lg:w-auto">
          <Button
            variant="default"
            size="default"
            iconName="Sparkles"
            iconPosition="left"
            onClick={onGetStarted}
            className="w-full sm:w-auto"
          >
            Get Started
          </Button>
          <Button
            variant="outline"
            size="default"
            iconName="Play"
            iconPosition="left"
            onClick={onViewTutorial}
            className="w-full sm:w-auto"
          >
            Watch Tutorial
          </Button>
        </div>
      </div>

      {/* Feature Highlights */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6 pt-6 border-t border-border/50">
        <div className="flex items-center space-x-3">
          <div className="flex items-center justify-center w-8 h-8 bg-success/10 rounded-lg">
            <Icon name="Zap" size={16} className="text-success" />
          </div>
          <div>
            <p className="font-body font-medium text-sm text-card-foreground">AI-Powered</p>
            <p className="font-body text-xs text-muted-foreground">Intelligent content generation</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-3">
          <div className="flex items-center justify-center w-8 h-8 bg-primary/10 rounded-lg">
            <Icon name="Users" size={16} className="text-primary" />
          </div>
          <div>
            <p className="font-body font-medium text-sm text-card-foreground">Multi-Level</p>
            <p className="font-body text-xs text-muted-foreground">Beginner to expert content</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-3">
          <div className="flex items-center justify-center w-8 h-8 bg-accent/10 rounded-lg">
            <Icon name="Share2" size={16} className="text-accent" />
          </div>
          <div>
            <p className="font-body font-medium text-sm text-card-foreground">Easy Sharing</p>
            <p className="font-body text-xs text-muted-foreground">Share with one click</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WelcomeBanner;
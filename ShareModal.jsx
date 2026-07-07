import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import LoadingStateOverlay from '../../components/ui/LoadingStateOverlay';
import ContextualActionToolbar from '../../components/ui/ContextualActionToolbar';
import TopicInputSection from './components/TopicInputSection';
import ConfigurationPanel from './components/ConfigurationPanel';
import ArticlePreviewSection from './components/ArticlePreviewSection';
import GenerationControls from './components/GenerationControls';
import Icon from '../../components/AppIcon';

const ArticleGenerationInterface = () => {
  const navigate = useNavigate();
  
  // Form state
  const [topic, setTopic] = useState('');
  const [configuration, setConfiguration] = useState({
    audienceLevel: 'middle',
    articleLength: 'medium',
    contentFocus: ['definitions', 'examples'],
    includeBibliography: false,
    generateSummary: true,
    addLearningObjectives: true
  });
  
  // UI state
  const [isConfigExpanded, setIsConfigExpanded] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationProgress, setGenerationProgress] = useState(0);
  const [estimatedTime, setEstimatedTime] = useState(null);
  const [errors, setErrors] = useState({});

  // Character count for topic input
  const characterCount = topic?.length;
  const maxCharacters = 200;

  // Check if form is valid for generation
  const canGenerate = topic?.trim()?.length >= 10 && topic?.trim()?.length <= maxCharacters;

  // Show preview when topic is entered and config is set
  useEffect(() => {
    setShowPreview(topic?.trim()?.length > 0);
  }, [topic]);

  // Validate topic input
  useEffect(() => {
    if (topic?.trim()?.length > 0 && topic?.trim()?.length < 10) {
      setErrors({ topic: 'Topic must be at least 10 characters long' });
    } else if (topic?.length > maxCharacters) {
      setErrors({ topic: 'Topic exceeds maximum character limit' });
    } else {
      setErrors({});
    }
  }, [topic, maxCharacters]);

  // Handle topic change
  const handleTopicChange = (newTopic) => {
    setTopic(newTopic);
  };

  // Handle configuration change
  const handleConfigurationChange = (newConfig) => {
    setConfiguration(newConfig);
  };

  // Toggle configuration panel
  const handleToggleConfig = () => {
    setIsConfigExpanded(!isConfigExpanded);
  };

  // Simulate article generation
  const handleGenerate = async () => {
    if (!canGenerate) return;

    setIsGenerating(true);
    setGenerationProgress(0);
    setEstimatedTime('45-60 seconds');

    try {
      // Simulate API call with progress updates
      const progressInterval = setInterval(() => {
        setGenerationProgress(prev => {
          if (prev >= 95) {
            clearInterval(progressInterval);
            return 95;
          }
          return prev + Math.random() * 15;
        });
      }, 500);

      // Simulate generation time
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      clearInterval(progressInterval);
      setGenerationProgress(100);
      
      // Navigate to generated article display
      setTimeout(() => {
        navigate('/generated-article-display', {
          state: {
            topic,
            configuration,
            generatedAt: new Date()?.toISOString()
          }
        });
      }, 1000);

    } catch (error) {
      console.error('Generation failed:', error);
      setErrors({ generation: 'Failed to generate article. Please try again.' });
    } finally {
      setTimeout(() => {
        setIsGenerating(false);
        setGenerationProgress(0);
        setEstimatedTime(null);
      }, 1500);
    }
  };

  // Handle save as draft
  const handleSaveDraft = () => {
    const draft = {
      id: Date.now(),
      topic,
      configuration,
      savedAt: new Date()?.toISOString(),
      status: 'draft'
    };
    
    // Save to localStorage
    const existingDrafts = JSON.parse(localStorage.getItem('articleDrafts') || '[]');
    existingDrafts?.push(draft);
    localStorage.setItem('articleDrafts', JSON.stringify(existingDrafts));
    
    // Show success message (could be replaced with toast notification)
    alert('Draft saved successfully!');
  };

  // Handle form reset
  const handleReset = () => {
    setTopic('');
    setConfiguration({
      audienceLevel: 'middle',
      articleLength: 'medium',
      contentFocus: ['definitions', 'examples'],
      includeBibliography: false,
      generateSummary: true,
      addLearningObjectives: true
    });
    setIsConfigExpanded(false);
    setShowPreview(false);
    setErrors({});
  };

  // Contextual actions
  const contextualActions = [
    {
      id: 'preview-toggle',
      label: showPreview ? 'Hide Preview' : 'Show Preview',
      icon: showPreview ? 'EyeOff' : 'Eye',
      variant: 'outline',
      disabled: !topic?.trim(),
      onClick: () => setShowPreview(!showPreview)
    },
    {
      id: 'help',
      label: 'Help',
      icon: 'HelpCircle',
      variant: 'ghost',
      onClick: () => navigate('/user-settings-preferences')
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Page Header */}
        <div className="mb-8">
          <div className="flex items-center space-x-3 mb-4">
            <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg">
              <Icon name="PenTool" size={24} className="text-primary" />
            </div>
            <div>
              <h1 className="font-heading font-bold text-3xl text-foreground">
                Create Educational Article
              </h1>
              <p className="font-body text-base text-muted-foreground">
                Generate comprehensive educational content with AI assistance
              </p>
            </div>
          </div>
          
          {/* Progress Indicator */}
          <div className="flex items-center space-x-4 text-sm">
            <div className="flex items-center space-x-2">
              <div className={`w-2 h-2 rounded-full ${topic?.trim() ? 'bg-success' : 'bg-muted'}`} />
              <span className={`font-body ${topic?.trim() ? 'text-success' : 'text-muted-foreground'}`}>
                Topic Entered
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <div className={`w-2 h-2 rounded-full ${canGenerate ? 'bg-success' : 'bg-muted'}`} />
              <span className={`font-body ${canGenerate ? 'text-success' : 'text-muted-foreground'}`}>
                Ready to Generate
              </span>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="space-y-6">
          {/* Topic Input Section */}
          <TopicInputSection
            topic={topic}
            onTopicChange={handleTopicChange}
            characterCount={characterCount}
            maxCharacters={maxCharacters}
            error={errors?.topic}
          />

          {/* Configuration Panel */}
          <ConfigurationPanel
            configuration={configuration}
            onConfigurationChange={handleConfigurationChange}
            isExpanded={isConfigExpanded}
            onToggleExpanded={handleToggleConfig}
          />

          {/* Article Preview Section */}
          <ArticlePreviewSection
            topic={topic}
            configuration={configuration}
            isVisible={showPreview}
          />

          {/* Generation Controls */}
          <GenerationControls
            onGenerate={handleGenerate}
            onSaveDraft={handleSaveDraft}
            onReset={handleReset}
            isGenerating={isGenerating}
            canGenerate={canGenerate}
            estimatedTime={estimatedTime}
          />

          {/* Error Display */}
          {errors?.generation && (
            <div className="bg-error/10 border border-error/20 rounded-lg p-4">
              <div className="flex items-center space-x-2">
                <Icon name="AlertCircle" size={20} className="text-error" />
                <span className="font-body text-sm text-error">
                  {errors?.generation}
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Quick Navigation */}
        <div className="mt-12 pt-8 border-t border-border">
          <div className="flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => navigate('/article-generator-dashboard')}
                className="flex items-center space-x-2 px-4 py-2 text-sm font-body text-muted-foreground hover:text-foreground transition-colors duration-200"
              >
                <Icon name="ArrowLeft" size={16} />
                <span>Back to Dashboard</span>
              </button>
            </div>
            
            <div className="flex items-center space-x-4 text-sm font-body text-muted-foreground">
              <div className="flex items-center space-x-2">
                <Icon name="Clock" size={16} />
                <span>Last updated: {new Date()?.toLocaleTimeString()}</span>
              </div>
            </div>
          </div>
        </div>
      </main>
      {/* Loading Overlay */}
      <LoadingStateOverlay
        isVisible={isGenerating}
        message="Generating your educational article..."
        progress={generationProgress}
        estimatedTime={estimatedTime}
      />
      {/* Contextual Actions */}
      <ContextualActionToolbar
        actions={contextualActions}
        position="floating"
        onAction={(action) => action?.onClick && action?.onClick()}
      />
    </div>
  );
};

export default ArticleGenerationInterface;
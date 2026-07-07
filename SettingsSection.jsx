import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const TopicInputForm = ({ onGenerate, isLoading }) => {
  const [topic, setTopic] = useState('');
  const [audienceLevel, setAudienceLevel] = useState('intermediate');
  const [articleLength, setArticleLength] = useState('medium');
  const [errors, setErrors] = useState({});

  const audienceLevelOptions = [
    { value: 'beginner', label: 'Beginner', description: 'Simple explanations with basic concepts' },
    { value: 'intermediate', label: 'Intermediate', description: 'Moderate complexity with detailed examples' },
    { value: 'advanced', label: 'Advanced', description: 'In-depth analysis with technical details' },
    { value: 'expert', label: 'Expert', description: 'Comprehensive coverage for specialists' }
  ];

  const articleLengthOptions = [
    { value: 'short', label: 'Short (500-800 words)', description: 'Quick overview and key points' },
    { value: 'medium', label: 'Medium (800-1500 words)', description: 'Detailed explanation with examples' },
    { value: 'long', label: 'Long (1500-2500 words)', description: 'Comprehensive guide with case studies' },
    { value: 'extensive', label: 'Extensive (2500+ words)', description: 'Complete resource with multiple sections' }
  ];

  const validateForm = () => {
    const newErrors = {};
    
    if (!topic?.trim()) {
      newErrors.topic = 'Please enter a topic for your article';
    } else if (topic?.trim()?.length < 3) {
      newErrors.topic = 'Topic must be at least 3 characters long';
    } else if (topic?.trim()?.length > 200) {
      newErrors.topic = 'Topic must be less than 200 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (validateForm()) {
      onGenerate({
        topic: topic?.trim(),
        audienceLevel,
        articleLength
      });
    }
  };

  const handleTopicChange = (e) => {
    setTopic(e?.target?.value);
    if (errors?.topic) {
      setErrors(prev => ({ ...prev, topic: '' }));
    }
  };

  const exampleTopics = [
    "Introduction to Machine Learning",
    "The Water Cycle Explained",
    "Understanding Photosynthesis",
    "Basics of Financial Planning",
    "History of the Renaissance Period"
  ];

  return (
    <div className="bg-card rounded-xl border border-border p-6 lg:p-8 elevation-2">
      <div className="text-center mb-8">
        <div className="flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mx-auto mb-4">
          <Icon name="PenTool" size={32} className="text-primary" strokeWidth={2} />
        </div>
        <h1 className="font-heading font-semibold text-2xl lg:text-3xl text-card-foreground mb-2">
          Generate Educational Article
        </h1>
        <p className="font-body text-muted-foreground text-base lg:text-lg max-w-2xl mx-auto">
          Create comprehensive educational content with AI-powered generation. Simply enter your topic and customize the parameters.
        </p>
      </div>
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Topic Input */}
        <div>
          <Input
            label="Article Topic"
            type="text"
            placeholder="Enter the topic you want to create an article about..."
            value={topic}
            onChange={handleTopicChange}
            error={errors?.topic}
            required
            description="Be specific about the subject you want to cover"
            className="text-base"
          />
          
          {/* Example Topics */}
          <div className="mt-3">
            <p className="font-body text-sm text-muted-foreground mb-2">Example topics:</p>
            <div className="flex flex-wrap gap-2">
              {exampleTopics?.map((example, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => setTopic(example)}
                  className="inline-flex items-center px-3 py-1 rounded-full text-xs font-body bg-muted hover:bg-muted/80 text-muted-foreground hover:text-foreground transition-colors duration-200"
                >
                  {example}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Parameters Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Audience Level */}
          <Select
            label="Target Audience Level"
            description="Choose the complexity level for your audience"
            options={audienceLevelOptions}
            value={audienceLevel}
            onChange={setAudienceLevel}
            required
          />

          {/* Article Length */}
          <Select
            label="Article Length"
            description="Select the desired length of your article"
            options={articleLengthOptions}
            value={articleLength}
            onChange={setArticleLength}
            required
          />
        </div>

        {/* Generate Button */}
        <div className="pt-4">
          <Button
            type="submit"
            variant="default"
            size="lg"
            fullWidth
            loading={isLoading}
            iconName="Sparkles"
            iconPosition="left"
            disabled={!topic?.trim() || isLoading}
            className="h-14 text-base font-medium"
          >
            {isLoading ? 'Generating Article...' : 'Generate Educational Article'}
          </Button>
        </div>

        {/* AI Info */}
        <div className="flex items-center justify-center space-x-2 pt-2">
          <Icon name="Brain" size={16} className="text-primary" />
          <span className="font-body text-sm text-muted-foreground">
            Powered by advanced AI for educational content creation
          </span>
        </div>
      </form>
    </div>
  );
};

export default TopicInputForm;
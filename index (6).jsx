import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import LoadingStateOverlay from '../../components/ui/LoadingStateOverlay';
import ContextualActionToolbar from '../../components/ui/ContextualActionToolbar';
import TopicInputForm from './components/TopicInputForm';
import RecentArticlesGrid from './components/RecentArticlesGrid';
import QuickStatsCards from './components/QuickStatsCards';
import FloatingActionButton from './components/FloatingActionButton';
import WelcomeBanner from './components/WelcomeBanner';

const ArticleGeneratorDashboard = () => {
  const navigate = useNavigate();
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationProgress, setGenerationProgress] = useState(0);
  const [showActionToolbar, setShowActionToolbar] = useState(false);
  const [copiedArticle, setCopiedArticle] = useState(null);

  // Mock user data
  const userName = "Sarah Johnson";

  // Mock statistics data
  const [stats] = useState({
    totalArticles: 24,
    thisWeek: 5,
    totalWords: 18750,
    avgReadTime: 8,
    totalChange: 12,
    weeklyChange: 25,
    wordsChange: 8,
    readTimeChange: -5
  });

  // Mock recent articles data
  const [recentArticles] = useState([
    {
      id: 1,
      title: "Introduction to Machine Learning Algorithms",
      preview: "Machine learning is a subset of artificial intelligence that enables computers to learn and make decisions from data without being explicitly programmed. This comprehensive guide covers the fundamental algorithms including supervised learning, unsupervised learning, and reinforcement learning techniques.",
      createdAt: new Date(2025, 7, 14, 10, 30),
      status: "completed",
      audienceLevel: "intermediate",
      wordCount: 1250,
      readTime: 6,
      content: `# Introduction to Machine Learning Algorithms\n\nMachine learning represents one of the most transformative technologies of our time...`
    },
    {
      id: 2,
      title: "The Water Cycle: A Complete Educational Guide",
      preview: "Understanding the water cycle is fundamental to comprehending Earth's climate system. This article explores evaporation, condensation, precipitation, and collection processes that continuously move water through our planet's atmosphere, land, and oceans.",
      createdAt: new Date(2025, 7, 13, 14, 15),
      status: "completed",
      audienceLevel: "beginner",
      wordCount: 980,
      readTime: 5,
      content: `# The Water Cycle: A Complete Educational Guide\n\nThe water cycle is nature's way of recycling water...`
    },
    {
      id: 3,
      title: "Understanding Photosynthesis in Plants",
      preview: "Photosynthesis is the biological process by which plants convert light energy into chemical energy. This detailed explanation covers the light-dependent and light-independent reactions that occur in chloroplasts.",
      createdAt: new Date(2025, 7, 12, 16, 45),
      status: "completed",
      audienceLevel: "intermediate",
      wordCount: 1420,
      readTime: 7,
      content: `# Understanding Photosynthesis in Plants\n\nPhotosynthesis is arguably one of the most important biological processes...`
    },
    {
      id: 4,
      title: "Financial Planning Basics for Students",
      preview: "Learning financial planning early in life sets the foundation for long-term financial success. This guide covers budgeting, saving strategies, understanding credit, and making informed financial decisions.",
      createdAt: new Date(2025, 7, 11, 9, 20),
      status: "generating",
      audienceLevel: "beginner",
      wordCount: 0,
      readTime: 0,
      content: ""
    },
    {
      id: 5,
      title: "Renaissance Art and Cultural Impact",
      preview: "The Renaissance period marked a revolutionary change in art, culture, and intellectual thought. This comprehensive study examines key artists, artistic techniques, and the lasting cultural impact of this transformative era.",
      createdAt: new Date(2025, 7, 10, 11, 10),
      status: "completed",
      audienceLevel: "advanced",
      wordCount: 1890,
      readTime: 9,
      content: `# Renaissance Art and Cultural Impact\n\nThe Renaissance, spanning roughly from the 14th to the 17th century...`
    },
    {
      id: 6,
      title: "Climate Change and Environmental Science",
      preview: "Climate change represents one of the most pressing challenges of our time. This article explores the scientific evidence, causes, effects, and potential solutions to global climate change.",
      createdAt: new Date(2025, 7, 9, 13, 30),
      status: "failed",
      audienceLevel: "intermediate",
      wordCount: 0,
      readTime: 0,
      content: ""
    }
  ]);

  // Simulate article generation process
  const handleGenerateArticle = async (formData) => {
    setIsGenerating(true);
    setGenerationProgress(0);

    try {
      // Simulate AI generation progress
      const progressSteps = [10, 25, 45, 65, 80, 95, 100];
      
      for (let i = 0; i < progressSteps?.length; i++) {
        await new Promise(resolve => setTimeout(resolve, 800));
        setGenerationProgress(progressSteps?.[i]);
      }

      // Simulate successful generation
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Navigate to generation interface with parameters
      navigate('/article-generation-interface', {
        state: {
          topic: formData?.topic,
          audienceLevel: formData?.audienceLevel,
          articleLength: formData?.articleLength,
          generated: true
        }
      });
    } catch (error) {
      console.error('Generation failed:', error);
      setIsGenerating(false);
      setGenerationProgress(0);
    }
  };

  const handleViewArticle = (article) => {
    navigate('/generated-article-display', {
      state: { articleId: article?.id, article }
    });
  };

  const handleShareArticle = async (article) => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: article?.title,
          text: article?.preview,
          url: `${window.location?.origin}/article/${article?.id}`
        });
      } catch (error) {
        console.log('Share cancelled or failed');
      }
    } else {
      // Fallback to clipboard
      const shareUrl = `${window.location?.origin}/article/${article?.id}`;
      await navigator.clipboard?.writeText(shareUrl);
      setShowActionToolbar(true);
      setTimeout(() => setShowActionToolbar(false), 3000);
    }
  };

  const handleCopyArticle = async (article) => {
    try {
      await navigator.clipboard?.writeText(article?.content);
      setCopiedArticle(article?.id);
      setTimeout(() => setCopiedArticle(null), 2000);
    } catch (error) {
      console.error('Copy failed:', error);
    }
  };

  const handleGetStarted = () => {
    document.getElementById('topic-form')?.scrollIntoView({ 
      behavior: 'smooth',
      block: 'center'
    });
  };

  const handleViewTutorial = () => {
    // Mock tutorial action
    console.log('Opening tutorial...');
  };

  const handleFloatingAction = () => {
    handleGetStarted();
  };

  const actionToolbarActions = [
    {
      id: 'share-copied',
      label: 'Link Copied!',
      icon: 'Check',
      variant: 'default',
      type: 'info'
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-8 space-y-8">
        {/* Welcome Banner */}
        <WelcomeBanner
          userName={userName}
          onGetStarted={handleGetStarted}
          onViewTutorial={handleViewTutorial}
        />

        {/* Quick Stats */}
        <QuickStatsCards stats={stats} />

        {/* Topic Input Form */}
        <div id="topic-form">
          <TopicInputForm
            onGenerate={handleGenerateArticle}
            isLoading={isGenerating}
          />
        </div>

        {/* Recent Articles */}
        <RecentArticlesGrid
          articles={recentArticles}
          onViewArticle={handleViewArticle}
          onShareArticle={handleShareArticle}
          onCopyArticle={handleCopyArticle}
        />
      </main>

      {/* Floating Action Button */}
      <FloatingActionButton
        onClick={handleFloatingAction}
        isVisible={!isGenerating}
      />

      {/* Loading Overlay */}
      <LoadingStateOverlay
        isVisible={isGenerating}
        message="Generating Educational Article"
        progress={generationProgress}
        estimatedTime="30-45 seconds"
      />

      {/* Action Toolbar */}
      <ContextualActionToolbar
        actions={showActionToolbar ? actionToolbarActions : []}
        position="floating"
      />
    </div>
  );
};

export default ArticleGeneratorDashboard;
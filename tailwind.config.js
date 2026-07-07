import React from 'react';
import Icon from '../../../components/AppIcon';

const ArticleHeader = ({ article, onBack }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date?.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="bg-card border-b border-border">
      <div className="max-w-4xl mx-auto px-4 py-6">
        {/* Breadcrumb Navigation */}
        <div className="flex items-center space-x-2 text-sm text-muted-foreground mb-4">
          <button
            onClick={onBack}
            className="flex items-center space-x-1 hover:text-primary transition-colors duration-200"
          >
            <Icon name="ArrowLeft" size={16} />
            <span>Back to Dashboard</span>
          </button>
          <Icon name="ChevronRight" size={14} />
          <span>Generated Article</span>
        </div>

        {/* Article Title */}
        <h1 className="font-heading font-semibold text-3xl lg:text-4xl text-foreground mb-4 leading-tight">
          {article?.title}
        </h1>

        {/* Article Metadata */}
        <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center space-x-2">
            <Icon name="Calendar" size={16} />
            <span>Generated on {formatDate(article?.generatedAt)}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Icon name="Clock" size={16} />
            <span>{article?.readingTime} min read</span>
          </div>
          <div className="flex items-center space-x-2">
            <Icon name="BookOpen" size={16} />
            <span>{article?.wordCount} words</span>
          </div>
        </div>

        {/* Topic Tags */}
        <div className="flex flex-wrap gap-2 mt-4">
          {article?.tags?.map((tag, index) => (
            <span
              key={index}
              className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20"
            >
              <Icon name="Tag" size={12} className="mr-1" />
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ArticleHeader;
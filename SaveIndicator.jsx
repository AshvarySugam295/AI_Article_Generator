import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const RecentArticlesGrid = ({ articles, onViewArticle, onShareArticle, onCopyArticle }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'text-success bg-success/10';
      case 'generating':
        return 'text-warning bg-warning/10';
      case 'failed':
        return 'text-error bg-error/10';
      default:
        return 'text-muted-foreground bg-muted';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return 'CheckCircle';
      case 'generating':
        return 'Clock';
      case 'failed':
        return 'AlertCircle';
      default:
        return 'FileText';
    }
  };

  const formatDate = (date) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })?.format(date);
  };

  const truncateText = (text, maxLength = 120) => {
    if (text?.length <= maxLength) return text;
    return text?.substring(0, maxLength) + '...';
  };

  if (!articles?.length) {
    return (
      <div className="text-center py-12">
        <div className="flex items-center justify-center w-16 h-16 bg-muted rounded-full mx-auto mb-4">
          <Icon name="FileText" size={32} className="text-muted-foreground" />
        </div>
        <h3 className="font-heading font-medium text-lg text-card-foreground mb-2">
          No Articles Yet
        </h3>
        <p className="font-body text-muted-foreground max-w-sm mx-auto">
          Start creating your first educational article by entering a topic above.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="font-heading font-semibold text-xl text-card-foreground">
          Recent Articles
        </h2>
        <Button
          variant="outline"
          size="sm"
          iconName="History"
          iconPosition="left"
          onClick={() => window.location.href = '/generated-article-display'}
        >
          View All
        </Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {articles?.map((article) => (
          <div
            key={article?.id}
            className="bg-card rounded-lg border border-border p-6 hover:elevation-2 transition-all duration-200 group"
          >
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1 min-w-0">
                <h3 className="font-heading font-medium text-lg text-card-foreground mb-1 line-clamp-2 group-hover:text-primary transition-colors duration-200">
                  {article?.title}
                </h3>
                <p className="font-body text-sm text-muted-foreground">
                  {formatDate(article?.createdAt)}
                </p>
              </div>
              <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(article?.status)}`}>
                <Icon name={getStatusIcon(article?.status)} size={12} className="mr-1" />
                {article?.status}
              </div>
            </div>

            {/* Preview */}
            <div className="mb-4">
              <p className="font-body text-sm text-muted-foreground leading-relaxed">
                {truncateText(article?.preview)}
              </p>
            </div>

            {/* Metadata */}
            <div className="flex items-center space-x-4 mb-4 text-xs text-muted-foreground">
              <div className="flex items-center space-x-1">
                <Icon name="Users" size={12} />
                <span className="capitalize">{article?.audienceLevel}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Icon name="BookOpen" size={12} />
                <span>{article?.wordCount} words</span>
              </div>
              <div className="flex items-center space-x-1">
                <Icon name="Clock" size={12} />
                <span>{article?.readTime} min read</span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                iconName="Eye"
                iconPosition="left"
                onClick={() => onViewArticle(article)}
                disabled={article?.status !== 'completed'}
                className="flex-1"
              >
                View
              </Button>
              <Button
                variant="ghost"
                size="sm"
                iconName="Share2"
                onClick={() => onShareArticle(article)}
                disabled={article?.status !== 'completed'}
                className="px-3"
                title="Share Article"
              />
              <Button
                variant="ghost"
                size="sm"
                iconName="Copy"
                onClick={() => onCopyArticle(article)}
                disabled={article?.status !== 'completed'}
                className="px-3"
                title="Copy Content"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentArticlesGrid;
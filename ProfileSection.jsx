import React from 'react';
import Icon from '../../../components/AppIcon';

const QuickStatsCards = ({ stats }) => {
  const statCards = [
    {
      id: 'total',
      title: 'Total Articles',
      value: stats?.totalArticles,
      icon: 'FileText',
      color: 'text-primary bg-primary/10',
      change: stats?.totalChange,
      changeType: stats?.totalChange >= 0 ? 'positive' : 'negative'
    },
    {
      id: 'thisWeek',
      title: 'This Week',
      value: stats?.thisWeek,
      icon: 'Calendar',
      color: 'text-success bg-success/10',
      change: stats?.weeklyChange,
      changeType: stats?.weeklyChange >= 0 ? 'positive' : 'negative'
    },
    {
      id: 'totalWords',
      title: 'Total Words',
      value: stats?.totalWords?.toLocaleString(),
      icon: 'BookOpen',
      color: 'text-accent bg-accent/10',
      change: stats?.wordsChange,
      changeType: stats?.wordsChange >= 0 ? 'positive' : 'negative'
    },
    {
      id: 'avgReadTime',
      title: 'Avg. Read Time',
      value: `${stats?.avgReadTime} min`,
      icon: 'Clock',
      color: 'text-secondary bg-secondary/10',
      change: stats?.readTimeChange,
      changeType: stats?.readTimeChange >= 0 ? 'positive' : 'negative'
    }
  ];

  const getChangeIcon = (changeType) => {
    return changeType === 'positive' ? 'TrendingUp' : 'TrendingDown';
  };

  const getChangeColor = (changeType) => {
    return changeType === 'positive' ? 'text-success' : 'text-error';
  };

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
      {statCards?.map((card) => (
        <div
          key={card?.id}
          className="bg-card rounded-lg border border-border p-4 lg:p-6 hover:elevation-1 transition-all duration-200"
        >
          <div className="flex items-center justify-between mb-3">
            <div className={`flex items-center justify-center w-10 h-10 lg:w-12 lg:h-12 rounded-lg ${card?.color}`}>
              <Icon name={card?.icon} size={20} strokeWidth={2} />
            </div>
            {card?.change !== 0 && (
              <div className={`flex items-center space-x-1 ${getChangeColor(card?.changeType)}`}>
                <Icon name={getChangeIcon(card?.changeType)} size={14} strokeWidth={2} />
                <span className="font-body text-xs font-medium">
                  {Math.abs(card?.change)}%
                </span>
              </div>
            )}
          </div>
          
          <div className="space-y-1">
            <p className="font-heading font-semibold text-xl lg:text-2xl text-card-foreground">
              {card?.value}
            </p>
            <p className="font-body text-sm text-muted-foreground">
              {card?.title}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default QuickStatsCards;
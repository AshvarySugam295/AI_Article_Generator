import React, { useState } from 'react';

import Button from './Button';

const ContextualActionToolbar = ({ 
  actions = [], 
  position = 'floating', 
  className = '',
  onAction = () => {} 
}) => {
  const [copiedAction, setCopiedAction] = useState(null);

  const handleAction = async (action) => {
    try {
      if (action?.type === 'copy') {
        await navigator.clipboard?.writeText(action?.data || '');
        setCopiedAction(action?.id);
        setTimeout(() => setCopiedAction(null), 2000);
      }
      onAction(action);
    } catch (error) {
      console.error('Action failed:', error);
      onAction({ ...action, error: true });
    }
  };

  const getActionIcon = (action) => {
    if (action?.type === 'copy' && copiedAction === action?.id) {
      return 'Check';
    }
    return action?.icon;
  };

  const getActionLabel = (action) => {
    if (action?.type === 'copy' && copiedAction === action?.id) {
      return 'Copied!';
    }
    return action?.label;
  };

  if (!actions?.length) return null;

  const baseClasses = `
    flex items-center gap-2 bg-card border border-border rounded-lg p-2 elevation-2
    ${position === 'floating' ? 'fixed top-20 right-4 z-40' : ''}
    ${position === 'inline' ? 'relative' : ''}
    ${position === 'bottom' ? 'fixed bottom-4 left-1/2 transform -translate-x-1/2 z-40' : ''}
  `;

  return (
    <div className={`${baseClasses} ${className}`}>
      {actions?.map((action) => (
        <Button
          key={action?.id}
          variant={action?.variant || 'outline'}
          size={action?.size || 'sm'}
          onClick={() => handleAction(action)}
          disabled={action?.disabled || action?.loading}
          loading={action?.loading}
          iconName={getActionIcon(action)}
          iconPosition="left"
          className={`
            transition-all duration-200 hover:scale-105
            ${copiedAction === action?.id ? 'bg-success text-success-foreground' : ''}
          `}
          title={action?.tooltip}
        >
          {getActionLabel(action)}
        </Button>
      ))}
    </div>
  );
};

export default ContextualActionToolbar;
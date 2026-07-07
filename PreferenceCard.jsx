import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const FloatingActionButton = ({ onClick, isVisible = true }) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.pageYOffset || document.documentElement?.scrollTop;
      setIsScrolled(scrollTop > 200);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <div className={`fixed bottom-6 right-6 z-40 transition-all duration-300 ${
      isScrolled ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
    }`}>
      <Button
        variant="default"
        size="icon"
        onClick={onClick}
        className="w-14 h-14 rounded-full elevation-3 hover:elevation-2 transition-all duration-200 hover:scale-105"
        title="Create New Article"
      >
        <Icon name="Plus" size={24} strokeWidth={2.5} />
      </Button>
    </div>
  );
};

export default FloatingActionButton;
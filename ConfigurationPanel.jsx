import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navigationItems = [
    {
      label: 'Dashboard',
      path: '/article-generator-dashboard',
      icon: 'LayoutDashboard',
      tooltip: 'Article Generator Dashboard'
    },
    {
      label: 'Generate',
      path: '/article-generation-interface',
      icon: 'PenTool',
      tooltip: 'Create New Article'
    },
    {
      label: 'My Articles',
      path: '/generated-article-display',
      icon: 'FileText',
      tooltip: 'View Generated Articles'
    },
    {
      label: 'Settings',
      path: '/user-settings-preferences',
      icon: 'Settings',
      tooltip: 'User Preferences'
    }
  ];

  const isActivePath = (path) => {
    return location?.pathname === path;
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-background border-b border-border elevation-1">
        <div className="flex items-center justify-between h-16 px-4 lg:px-6">
          {/* Logo */}
          <Link 
            to="/article-generator-dashboard" 
            className="flex items-center space-x-3 hover:opacity-80 transition-opacity duration-200"
            onClick={closeMobileMenu}
          >
            <div className="flex items-center justify-center w-8 h-8 bg-primary rounded-lg">
              <Icon name="BookOpen" size={20} color="white" strokeWidth={2.5} />
            </div>
            <div className="flex flex-col">
              <span className="font-heading font-semibold text-lg text-foreground leading-none">
                EduArticle
              </span>
              <span className="font-caption text-xs text-muted-foreground leading-none">
                Generator
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {navigationItems?.map((item) => (
              <Link
                key={item?.path}
                to={item?.path}
                className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-body font-medium transition-all duration-200 hover:bg-muted ${
                  isActivePath(item?.path)
                    ? 'bg-primary text-primary-foreground shadow-sm'
                    : 'text-foreground hover:text-primary'
                }`}
                title={item?.tooltip}
              >
                <Icon 
                  name={item?.icon} 
                  size={16} 
                  strokeWidth={2} 
                  className={isActivePath(item?.path) ? 'text-primary-foreground' : 'text-muted-foreground'} 
                />
                <span>{item?.label}</span>
              </Link>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={toggleMobileMenu}
            aria-label="Toggle navigation menu"
          >
            <Icon name={isMobileMenuOpen ? 'X' : 'Menu'} size={20} />
          </Button>
        </div>

        {/* Mobile Navigation Drawer */}
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <div 
              className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
              onClick={closeMobileMenu}
            />
            
            {/* Mobile Menu */}
            <div className="fixed top-16 left-0 right-0 bg-background border-b border-border z-50 md:hidden animate-slide-in">
              <nav className="px-4 py-4 space-y-2">
                {navigationItems?.map((item) => (
                  <Link
                    key={item?.path}
                    to={item?.path}
                    onClick={closeMobileMenu}
                    className={`flex items-center space-x-3 px-4 py-3 rounded-lg text-base font-body font-medium transition-all duration-200 ${
                      isActivePath(item?.path)
                        ? 'bg-primary text-primary-foreground'
                        : 'text-foreground hover:bg-muted hover:text-primary'
                    }`}
                  >
                    <Icon 
                      name={item?.icon} 
                      size={20} 
                      strokeWidth={2}
                      className={isActivePath(item?.path) ? 'text-primary-foreground' : 'text-muted-foreground'} 
                    />
                    <span>{item?.label}</span>
                  </Link>
                ))}
              </nav>
            </div>
          </>
        )}
      </header>
      {/* Header Spacer */}
      <div className="h-16" />
    </>
  );
};

export default Header;
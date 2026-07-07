import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import GeneratedArticleDisplay from './pages/generated-article-display';
import ArticleGeneratorDashboard from './pages/article-generator-dashboard';
import ArticleGenerationInterface from './pages/article-generation-interface';
import UserSettingsPreferences from './pages/user-settings-preferences';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<ArticleGenerationInterface />} />
        <Route path="/generated-article-display" element={<GeneratedArticleDisplay />} />
        <Route path="/article-generator-dashboard" element={<ArticleGeneratorDashboard />} />
        <Route path="/article-generation-interface" element={<ArticleGenerationInterface />} />
        <Route path="/user-settings-preferences" element={<UserSettingsPreferences />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;

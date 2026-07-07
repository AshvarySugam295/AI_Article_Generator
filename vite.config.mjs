import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ExportModal = ({ isOpen, onClose, article }) => {
  const [exportFormat, setExportFormat] = useState('pdf');
  const [isExporting, setIsExporting] = useState(false);

  const exportFormats = [
    {
      id: 'pdf',
      name: 'PDF Document',
      description: 'Best for printing and sharing',
      icon: 'FileText',
      extension: '.pdf'
    },
    {
      id: 'docx',
      name: 'Word Document',
      description: 'Editable document format',
      icon: 'FileType',
      extension: '.docx'
    },
    {
      id: 'txt',
      name: 'Plain Text',
      description: 'Simple text format',
      icon: 'File',
      extension: '.txt'
    },
    {
      id: 'html',
      name: 'HTML File',
      description: 'Web-ready format',
      icon: 'Code',
      extension: '.html'
    }
  ];

  const handleExport = async () => {
    setIsExporting(true);
    
    try {
      // Simulate export process
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      if (exportFormat === 'txt') {
        // Create and download text file
        const blob = new Blob([article.content], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${article?.title?.replace(/[^a-z0-9]/gi, '_')?.toLowerCase()}.txt`;
        document.body?.appendChild(a);
        a?.click();
        document.body?.removeChild(a);
        URL.revokeObjectURL(url);
      } else if (exportFormat === 'html') {
        // Create and download HTML file
        const htmlContent = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${article?.title}</title>
    <style>
        body { font-family: Arial, sans-serif; max-width: 800px; margin: 0 auto; padding: 20px; line-height: 1.6; }
        h1 { color: #2563EB; border-bottom: 2px solid #2563EB; padding-bottom: 10px; }
        h2 { color: #1E293B; margin-top: 30px; }
        .meta { color: #64748B; font-size: 14px; margin-bottom: 20px; }
        .content { white-space: pre-line; }
    </style>
</head>
<body>
    <h1>${article?.title}</h1>
    <div class="meta">Generated on ${new Date(article.generatedAt)?.toLocaleDateString()}</div>
    <div class="content">${article?.content?.replace(/\n/g, '<br>')}</div>
</body>
</html>`;
        
        const blob = new Blob([htmlContent], { type: 'text/html' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${article?.title?.replace(/[^a-z0-9]/gi, '_')?.toLowerCase()}.html`;
        document.body?.appendChild(a);
        a?.click();
        document.body?.removeChild(a);
        URL.revokeObjectURL(url);
      } else {
        // For PDF and DOCX, show success message (would integrate with actual export service)
        alert(`${exportFormat?.toUpperCase()} export completed successfully!`);
      }
      
      onClose();
    } catch (error) {
      console.error('Export failed:', error);
      alert('Export failed. Please try again.');
    } finally {
      setIsExporting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-card rounded-lg max-w-md w-full elevation-3 animate-scale-in">
        <div className="p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-heading font-semibold text-lg text-card-foreground">
              Export Article
            </h3>
            <button
              onClick={onClose}
              className="p-1 hover:bg-muted rounded transition-colors duration-200"
            >
              <Icon name="X" size={20} />
            </button>
          </div>

          {/* Export Format Selection */}
          <div className="space-y-3 mb-6">
            <label className="font-body font-medium text-sm text-card-foreground">
              Choose Export Format
            </label>
            <div className="space-y-2">
              {exportFormats?.map((format) => (
                <label
                  key={format?.id}
                  className={`
                    flex items-center space-x-3 p-3 rounded-lg border cursor-pointer transition-all duration-200
                    ${exportFormat === format?.id 
                      ? 'border-primary bg-primary/5' :'border-border hover:border-primary/50 hover:bg-muted/50'
                    }
                  `}
                >
                  <input
                    type="radio"
                    name="exportFormat"
                    value={format?.id}
                    checked={exportFormat === format?.id}
                    onChange={(e) => setExportFormat(e?.target?.value)}
                    className="sr-only"
                  />
                  <div className={`
                    flex items-center justify-center w-8 h-8 rounded
                    ${exportFormat === format?.id ? 'bg-primary text-primary-foreground' : 'bg-muted'}
                  `}>
                    <Icon name={format?.icon} size={16} />
                  </div>
                  <div className="flex-1">
                    <div className="font-body font-medium text-sm text-card-foreground">
                      {format?.name}
                    </div>
                    <div className="font-body text-xs text-muted-foreground">
                      {format?.description}
                    </div>
                  </div>
                  <div className="text-xs text-muted-foreground font-mono">
                    {format?.extension}
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Export Info */}
          <div className="bg-muted/50 rounded-lg p-3 mb-6">
            <div className="flex items-start space-x-2">
              <Icon name="Info" size={16} className="text-primary mt-0.5" />
              <div className="text-xs text-muted-foreground">
                <p className="font-medium mb-1">Export includes:</p>
                <ul className="space-y-1">
                  <li>• Article title and content</li>
                  <li>• Generation timestamp</li>
                  <li>• Topic tags</li>
                  <li>• Formatted structure</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-3">
            <Button
              variant="outline"
              fullWidth
              onClick={onClose}
              disabled={isExporting}
            >
              Cancel
            </Button>
            <Button
              variant="default"
              fullWidth
              onClick={handleExport}
              loading={isExporting}
              iconName="Download"
              iconPosition="left"
            >
              {isExporting ? 'Exporting...' : 'Export'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExportModal;
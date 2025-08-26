import React, { useState } from 'react';

const OutputColumn = ({ haiku, loading, error }) => {
  const [expanded, setExpanded] = useState(true);

  const downloadHaiku = () => {
    if (!haiku) return;
    
    const blob = new Blob([haiku], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'haiku.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-gray-800 dark:text-white">
          Step 3: Your Haiku
        </h2>
        {haiku && (
          <button
            onClick={() => setExpanded(!expanded)}
            className="text-primary-600 hover:text-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 rounded"
            aria-label={expanded ? 'Collapse haiku section' : 'Expand haiku section'}
          >
            {expanded ? 'â' : '+'}
          </button>
        )}
      </div>
      
      <div className="min-h-[200px] max-h-[400px] overflow-y-auto">
        {loading && (
          <div className="flex items-center justify-center h-32">
            <div className="flex flex-col items-center space-y-4">
              <div className="w-8 h-8 border-4 border-primary-600 border-t-transparent rounded-full animate-spin"></div>
              <p className="text-gray-600 dark:text-gray-300">Creating your haiku...</p>
            </div>
          </div>
        )}
        
        {error && (
          <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
            <div className="flex items-center space-x-2">
              <span className="text-red-500">â ï¸</span>
              <p className="text-red-700 dark:text-red-300">{error}</p>
            </div>
          </div>
        )}
        
        {haiku && expanded && (
          <div className="space-y-4">
            <div className="bg-gradient-to-br from-primary-50 to-blue-50 dark:from-gray-700 dark:to-gray-600 border border-primary-200 dark:border-gray-600 rounded-xl p-6">
              <div 
                className="text-lg leading-relaxed text-gray-800 dark:text-white font-medium whitespace-pre-line text-center italic"
                aria-describedby="haiku-description"
              >
                {haiku}
              </div>
            </div>
            
            <div id="haiku-description" className="sr-only">
              Generated haiku poem
            </div>
            
            <button
              onClick={downloadHaiku}
              className="w-full px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
              aria-label="Download haiku as text file"
            >
              ð Download Haiku
            </button>
          </div>
        )}
        
        {!haiku && !loading && !error && (
          <div className="flex items-center justify-center h-32 text-gray-500 dark:text-gray-400">
            <div className="text-center">
              <div className="text-4xl mb-2">ð¸</div>
              <p>Your haiku will appear here</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default OutputColumn;

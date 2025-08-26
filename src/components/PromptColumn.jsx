import React from 'react';

const PromptColumn = ({ customPrompt, setCustomPrompt, onGenerate, loading }) => {
  const characterCount = customPrompt.length;
  const maxChars = 500;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 space-y-4">
      <h2 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">
        Step 2: Customize Instructions
      </h2>
      
      <div className="space-y-4">
        <div>
          <label htmlFor="prompt-textarea" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Haiku Generation Prompt
          </label>
          <textarea
            id="prompt-textarea"
            value={customPrompt}
            onChange={(e) => setCustomPrompt(e.target.value)}
            placeholder="Enter instructions for haiku generation..."
            rows={6}
            maxLength={maxChars}
            className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 resize-none"
            disabled={loading}
            aria-describedby="char-count"
          />
          <div id="char-count" className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            {characterCount}/{maxChars} characters
          </div>
        </div>
        
        <button
          onClick={onGenerate}
          disabled={loading}
          className="w-full px-6 py-3 bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white rounded-lg font-medium transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 disabled:cursor-not-allowed"
          aria-label="Generate haiku with current settings"
        >
          {loading ? (
            <div className="flex items-center justify-center space-x-2">
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              <span>Generating...</span>
            </div>
          ) : (
            'Generate Haiku'
          )}
        </button>
      </div>
    </div>
  );
};

export default PromptColumn;

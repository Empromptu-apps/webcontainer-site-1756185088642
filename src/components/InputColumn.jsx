import React from 'react';

const InputColumn = ({ inputWord, setInputWord, onGenerate, loading }) => {
  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !loading) {
      onGenerate();
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 space-y-4">
      <h2 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">
        Step 1: Enter Your Word
      </h2>
      
      <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-xl p-8 text-center hover:border-primary-400 dark:hover:border-primary-500 transition-colors duration-200">
        <div className="space-y-4">
          <div className="text-4xl">ð</div>
          <p className="text-gray-600 dark:text-gray-300">
            Enter a word to start your haiku
          </p>
          
          <input
            type="text"
            value={inputWord}
            onChange={(e) => setInputWord(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type your starting word..."
            className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
            disabled={loading}
            aria-label="Enter starting word for haiku"
          />
          
          {loading && (
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
              <div className="bg-primary-600 h-2 rounded-full animate-pulse" style={{width: '60%'}}></div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default InputColumn;

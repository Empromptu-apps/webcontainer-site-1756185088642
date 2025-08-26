import React, { useState } from 'react';

const DebugPanel = ({ apiCalls }) => {
  const [expandedCall, setExpandedCall] = useState(null);

  const toggleCall = (index) => {
    setExpandedCall(expandedCall === index ? null : index);
  };

  return (
    <div className="bg-gray-100 dark:bg-gray-800 rounded-2xl shadow-lg p-6">
      <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
        API Debug Information
      </h3>
      
      {apiCalls.length === 0 ? (
        <p className="text-gray-600 dark:text-gray-300">No API calls yet</p>
      ) : (
        <div className="space-y-3">
          {apiCalls.map((call, index) => (
            <div key={index} className="border border-gray-300 dark:border-gray-600 rounded-lg">
              <button
                onClick={() => toggleCall(index)}
                className={`w-full px-4 py-3 text-left flex items-center justify-between ${
                  call.success 
                    ? 'bg-green-50 dark:bg-green-900/20 hover:bg-green-100 dark:hover:bg-green-900/30' 
                    : 'bg-red-50 dark:bg-red-900/20 hover:bg-red-100 dark:hover:bg-red-900/30'
                } rounded-lg transition-colors duration-200`}
              >
                <div className="flex items-center space-x-3">
                  <span className={`w-2 h-2 rounded-full ${call.success ? 'bg-green-500' : 'bg-red-500'}`}></span>
                  <span className="font-mono text-sm font-medium text-gray-800 dark:text-white">
                    {call.method} {call.endpoint}
                  </span>
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    {new Date(call.timestamp).toLocaleTimeString()}
                  </span>
                </div>
                <span className="text-gray-400 dark:text-gray-500">
                  {expandedCall === index ? 'â' : '+'}
                </span>
              </button>
              
              {expandedCall === index && (
                <div className="px-4 pb-4 space-y-3">
                  {call.requestData && (
                    <div>
                      <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Request:</h4>
                      <pre className="bg-gray-800 text-green-400 p-3 rounded text-xs overflow-x-auto">
                        {JSON.stringify(call.requestData, null, 2)}
                      </pre>
                    </div>
                  )}
                  
                  <div>
                    <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Response:</h4>
                    <pre className={`p-3 rounded text-xs overflow-x-auto ${
                      call.success 
                        ? 'bg-gray-800 text-blue-400' 
                        : 'bg-red-900 text-red-200'
                    }`}>
                      {JSON.stringify(call.responseData, null, 2)}
                    </pre>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default DebugPanel;

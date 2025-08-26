import React, { useState } from 'react';
import InputColumn from './InputColumn';
import PromptColumn from './PromptColumn';
import OutputColumn from './OutputColumn';
import DebugPanel from './DebugPanel';

const HaikuGenerator = () => {
  const [inputWord, setInputWord] = useState('');
  const [customPrompt, setCustomPrompt] = useState('Create a beautiful haiku that starts with the word "{user_word}". Follow the traditional 5-7-5 syllable pattern. Make it evocative and nature-inspired if possible. Return only the haiku, formatted with line breaks.');
  const [haiku, setHaiku] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [apiCalls, setApiCalls] = useState([]);
  const [createdObjects, setCreatedObjects] = useState([]);
  const [showDebug, setShowDebug] = useState(false);

  const API_BASE = 'https://staging.empromptu.ai/api_tools';
  const API_HEADERS = {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer 4e31d5e989125dc49a09d234c59e85bc',
    'X-Generated-App-ID': '7b02c288-4579-4fa8-8e6d-78bb2bf02f40',
    'X-Usage-Key': 'ccfbd5ba750c00f60be606165b14983f'
  };

  const logApiCall = (method, endpoint, requestData, responseData, success) => {
    const call = {
      timestamp: new Date().toISOString(),
      method,
      endpoint,
      requestData,
      responseData,
      success
    };
    setApiCalls(prev => [...prev, call]);
  };

  const generateHaiku = async () => {
    if (!inputWord.trim()) {
      setError('Please enter a word to start your haiku');
      return;
    }

    setLoading(true);
    setError('');
    setHaiku('');
    setApiCalls([]);

    try {
      // Step 1: Store the input word
      const inputData = {
        created_object_name: 'user_word',
        data_type: 'strings',
        input_data: [inputWord.trim()]
      };

      const inputResponse = await fetch(`${API_BASE}/input_data`, {
        method: 'POST',
        headers: API_HEADERS,
        body: JSON.stringify(inputData)
      });

      const inputResult = await inputResponse.json();
      logApiCall('POST', '/input_data', inputData, inputResult, inputResponse.ok);

      if (!inputResponse.ok) {
        throw new Error(inputResult.error || 'Failed to process input word');
      }

      setCreatedObjects(prev => [...prev, 'user_word']);

      // Step 2: Generate haiku using the word
      const promptData = {
        created_object_names: ['generated_haiku'],
        prompt_string: customPrompt,
        inputs: [{
          input_object_name: 'user_word',
          mode: 'use_individually'
        }]
      };

      const haikuResponse = await fetch(`${API_BASE}/apply_prompt`, {
        method: 'POST',
        headers: API_HEADERS,
        body: JSON.stringify(promptData)
      });

      const haikuResult = await haikuResponse.json();
      logApiCall('POST', '/apply_prompt', promptData, haikuResult, haikuResponse.ok);

      if (!haikuResponse.ok) {
        throw new Error(haikuResult.error || 'Failed to generate haiku');
      }

      setCreatedObjects(prev => [...prev, 'generated_haiku']);

      // Step 3: Retrieve the generated haiku
      const retrieveData = {
        object_name: 'generated_haiku',
        return_type: 'pretty_text'
      };

      const retrieveResponse = await fetch(`${API_BASE}/return_data`, {
        method: 'POST',
        headers: API_HEADERS,
        body: JSON.stringify(retrieveData)
      });

      const retrieveResult = await retrieveResponse.json();
      logApiCall('POST', '/return_data', retrieveData, retrieveResult, retrieveResponse.ok);

      if (!retrieveResponse.ok) {
        throw new Error(retrieveResult.error || 'Failed to retrieve haiku');
      }

      setHaiku(retrieveResult.value);

    } catch (err) {
      setError(err.message || 'Something went wrong generating your haiku');
      logApiCall('ERROR', 'N/A', null, { error: err.message }, false);
    } finally {
      setLoading(false);
    }
  };

  const deleteObjects = async () => {
    for (const objectName of createdObjects) {
      try {
        const response = await fetch(`${API_BASE}/objects/${objectName}`, {
          method: 'DELETE',
          headers: API_HEADERS
        });
        const result = await response.json();
        logApiCall('DELETE', `/objects/${objectName}`, null, result, response.ok);
      } catch (err) {
        logApiCall('DELETE', `/objects/${objectName}`, null, { error: err.message }, false);
      }
    }
    setCreatedObjects([]);
    setHaiku('');
  };

  return (
    <div className="space-y-6">
      {/* Desktop: Three columns, Mobile: Single column */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <InputColumn 
          inputWord={inputWord}
          setInputWord={setInputWord}
          onGenerate={generateHaiku}
          loading={loading}
        />
        
        <PromptColumn 
          customPrompt={customPrompt}
          setCustomPrompt={setCustomPrompt}
          onGenerate={generateHaiku}
          loading={loading}
        />
        
        <OutputColumn 
          haiku={haiku}
          loading={loading}
          error={error}
        />
      </div>

      {/* Control Buttons */}
      <div className="flex flex-wrap gap-4 justify-center">
        <button
          onClick={() => setShowDebug(!showDebug)}
          className="px-6 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
          aria-label="Toggle API debug information"
        >
          {showDebug ? 'Hide' : 'Show'} API Debug
        </button>
        
        {createdObjects.length > 0 && (
          <button
            onClick={deleteObjects}
            className="px-6 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
            aria-label="Delete all created objects"
          >
            Delete Objects ({createdObjects.length})
          </button>
        )}
      </div>

      {/* Debug Panel */}
      {showDebug && <DebugPanel apiCalls={apiCalls} />}
    </div>
  );
};

export default HaikuGenerator;

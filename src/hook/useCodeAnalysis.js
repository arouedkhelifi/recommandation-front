import { useCallback, useState, useEffect } from 'react';
import ragService from '../services/ragService';

/**
 * Custom hook for analyzing code using the RAG API
 * 
 * @returns {Object} Hook methods and state
 */
const useCodeAnalysis = () => {
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  // History state
  const [history, setHistory] = useState([]);
  const [historyLoading, setHistoryLoading] = useState(false);
  const [currentSessionId, setCurrentSessionId] = useState(null);

  /**
   * Load history from server
   */
  const loadHistory = useCallback(async () => {
    setHistoryLoading(true);
    
    try {
      console.log('Loading history');
      const response = await ragService.getHistory();
      
      // Make sure we're getting an array of history items
      const historyItems = response.history || [];
      console.log('History loaded:', historyItems);
      
      // Sort history by timestamp (newest first)
      const sortedHistory = [...historyItems].sort((a, b) => {
        return new Date(b.timestamp) - new Date(a.timestamp);
      });
      
      setHistory(sortedHistory);
    } catch (err) {
      console.error('Failed to load history:', err);
      setHistory([]); // Set empty array on error
    } finally {
      setHistoryLoading(false);
    }
  }, []);

  /**
   * Clear current results and errors
   */
  const clearResults = useCallback(() => {
    console.log('Clearing results');
    setResults(null);
    setError(null);
    setCurrentSessionId(null);
  }, []);

  /**
   * Analyze code via text input
   */
  const analyzeCode = useCallback(async (code, filename, language = 'English') => {
    setLoading(true);
    setError(null);
    
    try {
      console.log(`Analyzing code: ${filename}, language: ${language}`);
      const data = await ragService.analyzeCode(code, filename, language);
      console.log('Analysis results:', data);
      setResults(data);
      
      // Refresh history after analysis to include the new item
      // Add a small delay to ensure the backend has time to save the history item
      setTimeout(() => {
        loadHistory();
      }, 500);
      
      return data;
    } catch (err) {
      console.error('Error analyzing code:', err);
      const errorMessage = err.response?.data?.detail || err.message || 'Failed to analyze code';
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [loadHistory]);

  /**
   * Analyze code via file upload
   */
  const analyzeFile = useCallback(async (file, language = 'English') => {
    setLoading(true);
    setError(null);
    
    try {
      console.log(`Analyzing file: ${file.name}, language: ${language}`);
      const data = await ragService.uploadFile(file, language);
      console.log('File analysis results:', data);
      setResults(data);
      
      // Refresh history after analysis to include the new item
      // Add a small delay to ensure the backend has time to save the history item
      setTimeout(() => {
        loadHistory();
      }, 500);
      
      return data;
    } catch (err) {
      console.error('Error analyzing file:', err);
      const errorMessage = err.response?.data?.detail || err.message || 'Failed to analyze file';
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [loadHistory]);

  /**
   * Load specific history item
   */
  const loadHistoryItem = useCallback(async (sessionId) => {
    console.log(`Loading history item: ${sessionId}`);
    setLoading(true);
    setError(null);
    
    try {
      const data = await ragService.getHistoryItem(sessionId);
      console.log('History item loaded:', data);
      
      // Set the current session ID
      setCurrentSessionId(sessionId);
      
      // Update results with the loaded data
      setResults({
        recommendations: data.recommendations,
        language: data.language || 'unknown',
        metrics: data.metrics || {},
        dependencies: data.dependencies || {},
        filename: data.filename || 'Unknown file'
      });
      
      return data;
    } catch (err) {
      console.error('Error loading history item:', err);
      const errorMessage = err.response?.data?.detail || err.message || 'Failed to load history item';
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Delete history item
   */
  const deleteHistoryItem = useCallback(async (sessionId) => {
    console.log(`Deleting history item: ${sessionId}`);
    try {
      await ragService.deleteHistoryItem(sessionId);
      console.log('History item deleted');
      
      // If the deleted item is currently displayed, clear the results
      if (sessionId === currentSessionId) {
        clearResults();
      }
      
      // Refresh history after deletion
      await loadHistory();
    } catch (err) {
      console.error('Failed to delete history item:', err);
      throw err;
    }
  }, [loadHistory, currentSessionId, clearResults]);

  /**
   * Clear all history
   */
  const clearHistory = useCallback(async () => {
    console.log('Clearing all history');
    try {
      await ragService.clearHistory();
      setHistory([]);
      
      // Clear results if we're viewing a history item
      if (currentSessionId) {
        clearResults();
      }
    } catch (err) {
      console.error('Failed to clear history:', err);
      throw err;
    }
  }, [currentSessionId, clearResults]);

  // Load history on initial mount
  useEffect(() => {
    loadHistory();
    
    // Set up a refresh interval for history
    const intervalId = setInterval(() => {
      loadHistory();
    }, 30000); // Refresh every 30 seconds
    
    return () => clearInterval(intervalId);
  }, [loadHistory]);

  return {
    // Analysis state
    results,
    loading,
    error,
    currentSessionId,
    
    // History state
    history,
    historyLoading,
    
    // Analysis methods
    analyzeCode,
    analyzeFile,
    clearResults,
    
    // History methods
    loadHistory,
    loadHistoryItem,
    deleteHistoryItem,
    clearHistory
  };
}

export default useCodeAnalysis;

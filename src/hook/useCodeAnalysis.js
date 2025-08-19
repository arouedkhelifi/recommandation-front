import { useCallback, useState } from 'react';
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
  /**
   * Analyze code via text input
   */
  const analyzeCode = useCallback(async (code, filename, language = 'English') => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await ragService.analyzeCode(code, filename, language);
      setResults(data);
      return data;
    } catch (err) {
      const errorMessage = err.response?.data?.detail || err.message || 'Failed to analyze code';
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Analyze code via file upload
   */
  const analyzeFile = useCallback(async (file, language = 'English') => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await ragService.uploadFile(file, language);
      setResults(data);
      return data;
    } catch (err) {
      const errorMessage = err.response?.data?.detail || err.message || 'Failed to analyze file';
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Clear current results and errors
   */
  const clearResults = useCallback(() => {
    setResults(null);
    setError(null);
  }, []);

  
  /**
   * Load history from server
   */
  const loadHistory = useCallback(async () => {
    setHistoryLoading(true);
    
    try {
      const response = await ragService.getHistory();
      setHistory(response.history || []);
    } catch (err) {
      console.error('Failed to load history:', err);
      setHistory([]); // Set empty array on error
    } finally {
      setHistoryLoading(false);
    }
  }, []);

  /**
   * Load specific history item
   */
  const loadHistoryItem = useCallback(async (sessionId) => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await ragService.getHistoryItem(sessionId);
      setResults({
        recommendations: data.recommendations,
        language: 'javascript', // You might want to store this in history
        metrics: {}, // Add if stored in history
        dependencies: {} // Add if stored in history
      });
      return data;
    } catch (err) {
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
    try {
      await ragService.deleteHistoryItem(sessionId);
      // Refresh history after deletion
      await loadHistory();
    } catch (err) {
      console.error('Failed to delete history item:', err);
      throw err;
    }
  }, [loadHistory]);

  /**
   * Clear all history
   */
  const clearHistory = useCallback(async () => {
    try {
      await ragService.clearHistory();
      setHistory([]);
    } catch (err) {
      console.error('Failed to clear history:', err);
      throw err;
    }
  }, []);

  return {
    // Analysis state
    results,
    loading,
    error,
    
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

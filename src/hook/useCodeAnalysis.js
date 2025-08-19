import { useState, useCallback } from 'react';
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

  return {
    results,
    loading,
    error,
    analyzeCode,
    analyzeFile,
    clearResults
  };
};

export default useCodeAnalysis;

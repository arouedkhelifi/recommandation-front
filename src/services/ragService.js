import httpClient from "../utils/HttpClient";

/**
 * Service for interacting with the RAG API endpoints
 */
class RagService {
  constructor() {
    this.client = httpClient.getAxiosInstance();
    this.endpoints = {
      analyze: '/analyze',
      upload: '/upload',
      health: '/health',
      history: '/history'
    };
  }

  /**
   * Check the health of the RAG API
   * @returns {Promise<Object>} Health status information
   */
  async checkHealth() {
    try {
      const response = await this.client.get(this.endpoints.health);
      return response.data;
    } catch (error) {
      console.error('Health check failed:', error);
      throw error;
    }
  }

  /**
   * Analyze code via direct text input
   * 
   * @param {string} code - The code to analyze
   * @param {string} filename - Optional filename for the code
   * @param {string} targetLanguage - Language for recommendations (default: English)
   * @returns {Promise<Object>} Analysis results with recommendations
   */
  async analyzeCode(code, filename = 'code_snippet.txt', targetLanguage = 'English') {
    try {
      const response = await this.client.post(this.endpoints.analyze, {
        code,
        filename,
        target_language: targetLanguage
      });
      return response.data;
    } catch (error) {
      console.error('Code analysis failed:', error);
      throw error;
    }
  }

  /**
   * Analyze code via file upload
   * 
   * @param {File} file - The file object to upload
   * @param {string} targetLanguage - Language for recommendations (default: English)
   * @returns {Promise<Object>} Analysis results with recommendations
   */
  async uploadFile(file, targetLanguage = 'English') {
    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('target_language', targetLanguage);
      
      const response = await this.client.post(this.endpoints.upload, formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      return response.data;
    } catch (error) {
      console.error('File upload failed:', error);
      throw error;
    }
  }

  async getHistory() {
    const response = await this.client.get(this.endpoints.history);
    return await response.data;
  }

  // Get specific history item
  async getHistoryItem(sessionId) {
    const response = await this.client.get(`${this.endpoints.history}/${sessionId}`);
    return await response.data;
  }

  // Delete history item
  async deleteHistoryItem(sessionId) {
    const response = await this.client.delete(`${this.endpoints.history}/${sessionId}`);
    return await response.data;
  }

  // Clear all history
  async clearHistory(){
    const response = await this.client.delete(this.endpoints.history);
    return await response.data;
  }
}


// Create and export the singleton instance
const ragService = new RagService();
export default ragService;

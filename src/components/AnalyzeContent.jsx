import { useRef, useState } from "react";
import RecommendationTabs from "./RecommendationTabs";
import useCodeAnalysis from "../hook/useCodeAnalysis";
  
export default function AnalyzeContent() {
  const fileInput = useRef();
const { results, error, analyzeCode, analyzeFile, clearResults } = useCodeAnalysis();

  // State variables for form inputs
  const [codeText, setCodeText] = useState('');
  const [selectedFile, setSelectedFile] = useState(null);
  const [language, setLanguage] = useState('English');

  // State for loading and response data
  const [loading, setLoading] = useState(false);
  const [responseData, setResponseData] = useState(null);

  const [activeTab, setActiveTab] = useState("performance");

  // Handle file input change
  const handleFileChange = (e) => {
    setSelectedFile(e.target.files[0]);
  };

  // Handle code textarea change
  const handleCodeChange = (e) => {
    setCodeText(e.target.value);
  };

  // Handle language change
  const handleLanguageChange = (e) => {
    setLanguage(e.target.value);
  };

  // Handle analyze button click
  const handleAnalyze = async () => {
    console.log("selectedFile",selectedFile)
    if (!selectedFile && !codeText) {
      alert("Please upload a file or paste your code.");
      return;
    }

    setLoading(true);

    try {
console.log("codeText",typeof codeText);

      const data = await analyzeCode(codeText,selectedFile,language)
      setResponseData(data);
    } catch (error) {
      alert("Failed to analyze code: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="row">
      {/* Left: Upload & Code Input */}
      <div className="col-md-3">
        <div className="card mb-3">
          <div className="card-body">
            {/* File Upload */}
            <div className="mb-2">
              <label className="form-label fw-bold">Upload your code file</label>
              <input
                type="file"
                className="form-control"
                ref={fileInput}
                accept=".zip,.py,.js,.java,.cpp"
                onChange={handleFileChange}
              />
            </div>
            {/* Or Paste Code */}
            <div className="mb-2">
              <label className="form-label fw-bold">Or paste your code</label>
              <textarea
                className="form-control"
                rows={6}
                placeholder="Paste your code here..."
                value={codeText}
                onChange={handleCodeChange}
              />
            </div>
            {/* Language Selector */}
            <div className="mb-2">
              <label className="form-label">Recommendation Language</label>
              <select
                className="form-select"
                value={language}
                onChange={handleLanguageChange}
              >
                <option>English</option>
                <option>Français</option>
                {/* Add more languages if needed */}
              </select>
            </div>
            {/* Buttons */}
            <div className="d-flex gap-2 mt-3">
              <button
                className="btn btn-primary flex-grow-1"
                onClick={handleAnalyze}
                disabled={loading}
              >
                {loading ? "Analyzing..." : "🔍 Analyze Code"}
              </button>
              <button
                className="btn btn-outline-secondary flex-grow-1"
                onClick={() => {
                  setCodeText('');
                  setSelectedFile(null);
                  if (fileInput.current) fileInput.current.value = null;
                  setResponseData(null);
                }}
              >
                <span role="img" aria-label="clear">✏️</span> Clear All
              </button>
            </div>
          </div>
        </div>
      </div>
      {/* Right: Recommendations & Results */}
      <div className="col-md-9">
        <div className="card">
          <div className="card-body">
            <RecommendationTabs activeTab={activeTab} setActiveTab={setActiveTab} />
            <div className="mt-3">
              {/* Show results if available */}
              {responseData ? (
                <div>
                  <h4>Recommendations</h4>
                  <pre style={{ whiteSpace: 'pre-wrap' }}>
                    {JSON.stringify(responseData.recommendations, null, 2)}
                  </pre>
                  <h4>Metrics</h4>
                  <pre style={{ whiteSpace: 'pre-wrap' }}>
                    {JSON.stringify(responseData.metrics, null, 2)}
                  </pre>
                  <h4>Download PDF</h4>
                  <a
                    href={responseData.pdf_url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Download Recommendations PDF
                  </a>
                </div>
              ) : (
                <div className="alert alert-info">
                  {loading ? "Analyzing your code..." : "Please analyze your code to see recommendations."}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

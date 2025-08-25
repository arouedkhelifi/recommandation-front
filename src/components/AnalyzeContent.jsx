import { useRef, useState, useEffect } from "react";
import ReactMarkdown from "react-markdown";
import { parseRecommendations } from "../utils/parseRecommendations";
import LoadingOverlay from "./LoadingOverlay";
import PDFDownloadButton from "./PDFDownloadButton";
import RecommendationTabs from "./RecommendationTabs";
import SummarySection from "./SummarySection";

export default function AnalyzeContent({
  results,
  loading,
  error,
  analyzeCode,
  analyzeFile,
}) {
  const fileInput = useRef();

  // State variables for form inputs
  const [codeText, setCodeText] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [language, setLanguage] = useState("English");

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
    if (!selectedFile && !codeText) {
      alert("Please upload a file or paste your code.");
      return;
    }

    try {
      if (selectedFile) {
        await analyzeFile(selectedFile, language);
      } else if (codeText && codeText.trim()) {
        await analyzeCode(codeText, "pasted code", language);
      }
      
      // No need to set responseData - the results will be updated via props
    } catch (error) {
      console.error("Analysis error:", error);
      alert("Failed to analyze code: " + error.message);
    }
  };

  // Add a clear function
  const handleClear = () => {
    setCodeText("");
    setSelectedFile(null);
    if (fileInput.current) fileInput.current.value = null;
  };

  // Log when results prop changes
  useEffect(() => {
    console.log("AnalyzeContent - results prop changed:", results);
  }, [results]);

  return (
    <div className="row">
      <LoadingOverlay loading={loading} message="Analyzing your code..." />
      {/* Left: Upload & Code Input */}
      <div className="col-md-3">
        <div className="card mb-3">
          <div className="card-body">
            {/* File Upload */}
            <div className="mb-2">
              <label className="form-label fw-bold">
                Upload your code file
              </label>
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
                onClick={handleClear}
              >
                <span role="img" aria-label="clear">
                  ✏️
                </span>{" "}
                Clear All
              </button>
            </div>
          </div>
        </div>
      </div>
      {/* Right: Recommendations & Results */}
      <div className="col-md-9">
        <div className="card">
          <div className="card-body">
            <RecommendationTabs
              activeTab={activeTab}
              setActiveTab={setActiveTab}
            />
            <div className="mt-3">
              {results ? (
                <div id="analysis-content">
                  {/* Conditional rendering based on active tab */}
                  {activeTab === "summary" && (
                    <SummarySection responseData={results} />
                  )}

                  {activeTab !== "summary" && (
                    <div
                      style={{
                        whiteSpace: "pre-wrap",
                        fontFamily: "system-ui",
                        backgroundColor: "#f8f9fa",
                        padding: "1rem",
                        borderRadius: "0.375rem",
                        border: "1px solid #dee2e6",
                      }}
                    >
                      <ReactMarkdown
                        components={{
                          strong: ({ children }) => (
                            <strong className="fw-bold text-warning">
                              {children}
                            </strong>
                          ),
                          p: ({ children }) => (
                            <p className="mb-2">{children}</p>
                          ),
                          code: ({ children }) => (
                            <code className="bg-light px-1 rounded">
                              {children}
                            </code>
                          ),
                        }}
                      >
                        {(() => {
                          const categorized = parseRecommendations(
                            results.recommendations
                          );
                          const content = {
                            performance: categorized.performance,
                            efficiency: categorized.efficiency,
                            greenit: categorized.greenit,
                            design: categorized.design,
                          }[activeTab];

                          return (
                            content || `No ${activeTab} recommendations found.`
                          );
                        })()}
                      </ReactMarkdown>
                    </div>
                  )}
                </div>
              ) : (
                <div className="alert alert-info">
                  {loading
                    ? "Analyzing your code..."
                    : "Please analyze your code to see recommendations."}
                </div>
              )}
              <PDFDownloadButton
                responseData={results}
                type="detailed"
                filename={`analysis-${Date.now()}.pdf`}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

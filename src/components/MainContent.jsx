import { useState } from "react";
import AnalyzeContent from "./AnalyzeContent";
import FeedbackForm from "./FeedbackForm";

export default function MainContent({ results, loading, error, analyzeCode, analyzeFile }) {
  const [activeTab, setActiveTab] = useState("analyze");

  return (
    <div>
      <h2 className="mb-1">🚀 Code Recommendation Checker</h2>
      <p className="mb-3" style={{fontSize: "0.95rem"}}>
        Upload or paste your code to get AI-powered recommendations to improve performance, efficiency, and environmental impact.
      </p>
      <ul className="nav nav-tabs mb-3">
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === "analyze" ? "active" : ""}`}
            onClick={() => setActiveTab("analyze")}
          >
            🔍 Analyze
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === "feedback" ? "active" : ""}`}
            onClick={() => setActiveTab("feedback")}
          >
            💬 Give Feedback
          </button>
        </li>
      </ul>
      
      {activeTab === "analyze" ? (
        <AnalyzeContent 
          results={results}
          loading={loading}
          error={error}
          analyzeCode={analyzeCode}
          analyzeFile={analyzeFile}
        />
      ) : (
        <FeedbackForm />
      )}
    </div>
  );
}
// src/MainContent.js
import { useState } from "react";
import AnalyzeContent from "./AnalyzeContent";
import FeedbackForm from "./FeedbackForm";

export default function MainContent() {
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
            <span className="oi oi-magnifying-glass"></span> Analyze
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === "feedback" ? "active" : ""}`}
            onClick={() => setActiveTab("feedback")}
          >
            <span className="oi oi-comment-square"></span> Give Feedback
          </button>
        </li>
      </ul>
      {activeTab === "analyze" ? <AnalyzeContent /> : <FeedbackForm />}
    </div>
  );
}

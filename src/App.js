import { useEffect, useState } from 'react';
import MainContent from "./components/MainContent";
import Navbar from "./components/NavBar";
import Sidebar from "./components/Sidebar";
import useCodeAnalysis from './hook/useCodeAnalysis';

function App() {
  const [mode, setMode] = useState("dark");
  const [darkMode, setDarkMode] = useState(true);
  
  // Use the updated hook
  const {
    results,
    loading,
    error,
    history,
    historyLoading,
    analyzeCode,
    analyzeFile,
    loadHistory,
    loadHistoryItem,
    deleteHistoryItem,
    clearHistory,
    clearResults
  } = useCodeAnalysis();

  // Load history on app start
  useEffect(() => {
    loadHistory();
  }, [loadHistory]);

  const handleHistoryItemClick = async (sessionId) => {
    try {
      await loadHistoryItem(sessionId);
    } catch (error) {
      console.error('Failed to load history item:', error);
      alert('Failed to load history item: ' + error.message);
    }
  };

  const handleDeleteHistoryItem = async (sessionId) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      try {
        await deleteHistoryItem(sessionId);
      } catch (error) {
        console.error('Failed to delete history item:', error);
        alert('Failed to delete history item: ' + error.message);
      }
    }
  };

  const handleNewAnalysis = () => {
    clearResults();
  };

  const handleClearAllHistory = async () => {
    if (window.confirm('Are you sure you want to clear all history?')) {
      try {
        await clearHistory();
      } catch (error) {
        console.error('Failed to clear history:', error);
        alert('Failed to clear history: ' + error.message);
      }
    }
  };

  useEffect(() => {
    if (mode === "auto") {
      const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      setDarkMode(isDark);
    } else {
      setDarkMode(mode === "dark");
    }
    document.body.classList.toggle("boosted-dark", darkMode);
  }, [mode, darkMode]);

  return (
    <>
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} mode={mode} setMode={setMode} />
      <div>
        <div className="row flex-nowrap">
          <Sidebar 
            history={history}
            historyLoading={historyLoading}
            onHistoryItemClick={handleHistoryItemClick}
            onDeleteHistoryItem={handleDeleteHistoryItem}
            onNewAnalysis={handleNewAnalysis}
            onClearAllHistory={handleClearAllHistory}
          />
          <div className="col py-3">
            <MainContent 
              results={results}
              loading={loading}
              error={error}
              analyzeCode={analyzeCode}
              analyzeFile={analyzeFile}
            />
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
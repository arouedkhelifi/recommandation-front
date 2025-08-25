export default function Sidebar({ 
  history, 
  historyLoading, 
  onHistoryItemClick, 
  onDeleteHistoryItem, 
  onNewAnalysis,
  onClearAllHistory 
}) {
  const formatTimestamp = (timestamp) => {
    if (!timestamp) return 'Unknown time';
    try {
      return new Date(timestamp).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch {
      return 'Invalid date';
    }
  };

  const truncateFilename = (filename, maxLength = 18) => {
    if (!filename || filename.length <= maxLength) return filename || 'Unknown';
    return filename.substring(0, maxLength - 3) + '...';
  };

  // Add a debug handler to check if the function is being called
  const handleNewAnalysisClick = (e) => {
    e.preventDefault(); // Prevent default button behavior
    console.log("New Analysis button clicked");
    console.log("onNewAnalysis type:", typeof onNewAnalysis);
    
    if (typeof onNewAnalysis === 'function') {
      try {
        onNewAnalysis();
        console.log("onNewAnalysis function called successfully");
      } catch (error) {
        console.error("Error calling onNewAnalysis:", error);
      }
    } else {
      console.error("onNewAnalysis is not a function:", onNewAnalysis);
    }
  };

  return (
    <div className="col-auto bg-dark text-white d-flex flex-column align-items-start px-3" style={{minHeight: "100vh", width: "250px"}}>
      <h5 className="mt-3 mb-4">💬 History</h5>
      
      {/* New Analysis button with debug handler */}
      <button 
        type="button" // Explicitly set button type
        className="w-100 mb-2 text-center py-2"
        onClick={handleNewAnalysisClick}
        style={{
          backgroundColor: '#FF6600', 
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer'
        }}
      >
         New Analysis
      </button>

      <div className="flex-grow-1 w-100 overflow-auto">
        {historyLoading && (
          <div className="text-center py-4">
            <div className="spinner-border spinner-border-sm text-light" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <div className="small mt-2">Loading history...</div>
          </div>
        )}

        {!historyLoading && (!history || history.length === 0) && (
          <div className="text-muted small text-center py-4">
            No analysis history yet
          </div>
        )}

        {!historyLoading && history && history.length > 0 && (
          <div>
            {history.map((item, index) => (
              <div 
                key={item.id || index}
                className="w-100 mb-2 position-relative"
                style={{ cursor: 'pointer' }}
              >
                <div 
                  className="d-flex justify-content-between align-items-center py-2 px-3"
                  onClick={() => {
                    console.log("History item clicked:", item.id);
                    if (typeof onHistoryItemClick === 'function') {
                      onHistoryItemClick(item.id);
                    }
                  }}
                  style={{
                    backgroundColor: '#444',
                    borderRadius: '4px',
                    width: '100%'
                  }}
                >
                  <div className="text-truncate" title={item.filename}>
                    {truncateFilename(item.filename)}
                  </div>
                  <button
                    type="button"
                    className="btn btn-sm text-light"
                    style={{ 
                      padding: '0 4px',
                      background: 'transparent',
                      border: 'none'
                    }}
                    onClick={(e) => {
                      e.stopPropagation(); // Prevent triggering item click
                      console.log("Delete button clicked for item:", item.id);
                      if (typeof onDeleteHistoryItem === 'function') {
                        onDeleteHistoryItem(item.id);
                      }
                    }}
                    title="Delete this item"
                  >
                    🗑️
                  </button>
                </div>
              </div>
            ))}
            
            {/* Clear All button at the bottom */}
            {history && history.length > 1 && (
              <button 
                type="button"
                className="w-100 mb-3 text-center py-2 mt-2"
                onClick={(e) => {
                  e.preventDefault();
                  console.log("Clear All button clicked");
                  if (typeof onClearAllHistory === 'function') {
                    onClearAllHistory();
                  }
                }}
                style={{
                  backgroundColor: 'white',
                  color: 'black',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}
              >
                Clear All
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

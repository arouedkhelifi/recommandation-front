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

  return (
    <div className="col-auto bg-dark text-white d-flex flex-column align-items-start px-3" style={{minHeight: "100vh", width: "250px"}}>
      <h5 className="mt-3 mb-4">💬 History</h5>
      
      <button 
        className="btn btn-primary w-100 mb-3"
        onClick={onNewAnalysis}
      >
        <span className="oi oi-plus"></span> New Analysis
      </button>

      {/* Clear all button */}
      {history && history.length > 0 && (
        <button 
          className="btn btn-outline-danger btn-sm w-100 mb-3"
          onClick={onClearAllHistory}
        >
          🗑️ Clear All
        </button>
      )}

      <div className="flex-grow-1 w-100 overflow-auto">
        {historyLoading && (
          <div className="text-center">
            <div className="spinner-border spinner-border-sm text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <div className="small mt-1">Loading history...</div>
          </div>
        )}

        {!historyLoading && (!history || history.length === 0) && (
          <div className="text-muted small text-center">
            No analysis history yet
          </div>
        )}

        {!historyLoading && history && history.length > 0 && (
          <div>
            {history.map((item, index) => (
              <div 
                key={item.id || index}
                className="card bg-secondary mb-2 position-relative"
                style={{ cursor: 'pointer' }}
              >
                <div 
                  className="card-body p-2"
                  onClick={() => onHistoryItemClick(item.id)}
                >
                  <div className="d-flex justify-content-between align-items-start">
                    <div className="flex-grow-1">
                      <div className="fw-bold small text-truncate" title={item.filename}>
                        📄 {truncateFilename(item.filename)}
                      </div>
                      <div className="text-muted" style={{ fontSize: '0.75rem' }}>
                        {formatTimestamp(item.timestamp)}
                      </div>
                      {item.code_preview && (
                        <div className="text-muted" style={{ fontSize: '0.7rem' }}>
                          {item.code_preview.substring(0, 30)}...
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                
                {/* Delete button */}
                <button
                  className="btn btn-sm btn-outline-danger position-absolute top-0 end-0 m-1"
                  style={{ fontSize: '0.7rem', padding: '2px 6px' }}
                  onClick={(e) => {
                    e.stopPropagation(); // Prevent triggering item click
                    onDeleteHistoryItem(item.id);
                  }}
                  title="Delete this item"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
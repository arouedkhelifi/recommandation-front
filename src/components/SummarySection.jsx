import { parseRecommendations } from '../utils/parseRecommendations';
import SummaryCharts from './SummaryCharts';

export default function SummarySection({ responseData }) {
    
  if (!responseData) {
    return (
      <div className="alert alert-info text-center">
        <h5>📊 Analysis Summary</h5>
        <p>Complete your code analysis to see detailed charts and metrics.</p>
      </div>
    );
  }

  const categorizedRecs = parseRecommendations(responseData.recommendations);
  
  // Calculate summary statistics
  const totalIssues = Object.values(categorizedRecs).reduce((total, categoryText) => {
    const issueMatches = categoryText.match(/⚠️\s*\*\*Issue\*\*/g) || [];
    return total + issueMatches.length;
  }, 0);

  const totalRecommendations = Object.values(categorizedRecs).reduce((total, categoryText) => {
    const recMatches = categoryText.match(/✅\s*\*\*Recommendation\*\*/g) || [];
    return total + recMatches.length;
  }, 0);

  const categoryBreakdown = Object.entries(categorizedRecs).map(([category, text]) => {
    const issueCount = (text.match(/⚠️\s*\*\*Issue\*\*/g) || []).length;
    const recCount = (text.match(/✅\s*\*\*Recommendation\*\*/g) || []).length;
    return {
      category: category.charAt(0).toUpperCase() + category.slice(1),
      issues: issueCount,
      recommendations: recCount
    };
  });

  return (
    <div className="summary-section">
      {/* Header */}
      <div className="row mb-4">
        <div className="col-12">
          <div className="card bg-primary text-white">
            <div className="card-body text-center">
              <h3 className="card-title mb-3">📊 Code Analysis Summary</h3>
              <div className="row">
                <div className="col-md-4">
                  <div className="border-end border-light">
                    <div className="h2">{totalIssues}</div>
                    <div>Issues Found</div>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="border-end border-light">
                    <div className="h2">{totalRecommendations}</div>
                    <div>Recommendations</div>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="h2">{responseData.language}</div>
                  <div>Language Detected</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Charts */}
      <SummaryCharts 
        recommendations={categorizedRecs} 
        metrics={responseData.metrics} 
      />

      {/* Category Breakdown Table */}
      <div className="row mt-4">
        <div className="col-12">
          <div className="card">
            <div className="card-header">
              <h5 className="card-title mb-0">📋 Category Breakdown</h5>
            </div>
            <div className="card-body">
              <div className="table-responsive">
                <table className="table table-striped">
                  <thead>
                    <tr>
                      <th>Category</th>
                      <th>Issues</th>
                      <th>Recommendations</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {categoryBreakdown.map((item, index) => (
                      <tr key={index}>
                        <td>
                          <strong>{item.category}</strong>
                        </td>
                        <td>
                          <span className={`badge ${item.issues > 0 ? 'bg-danger' : 'bg-success'}`}>
                            {item.issues}
                          </span>
                        </td>
                        <td>
                          <span className="badge bg-info">
                            {item.recommendations}
                          </span>
                        </td>
                        <td>
                          {item.issues === 0 ? (
                            <span className="text-success">✅ Good</span>
                          ) : item.issues <= 2 ? (
                            <span className="text-warning">⚠️ Needs Attention</span>
                          ) : (
                            <span className="text-danger">❌ Critical</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Code Metrics Details */}
      {responseData.metrics && (
        <div className="row mt-4">
          <div className="col-12">
            <div className="card">
              <div className="card-header">
                <h5 className="card-title mb-0">📈 Detailed Metrics</h5>
              </div>
              <div className="card-body">
                <div className="row">
                  {Object.entries(responseData.metrics).map(([key, value]) => (
                    <div key={key} className="col-md-3 mb-3">
                      <div className="text-center p-3 border rounded">
                        <div className="h4 text-primary">{value}</div>
                        <div className="small text-muted">
                          {key.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
import {
    ArcElement,
    BarElement,
    CategoryScale,
    Chart as ChartJS,
    Legend,
    LinearScale,
    LineElement,
    PointElement,
    Title,
    Tooltip,
} from 'chart.js';
import { Bar, Doughnut, Line } from 'react-chartjs-2';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement
);

export default function SummaryCharts({ recommendations, metrics }) {
  // Parse issues from recommendations
  const parseIssuesFromRecommendations = (recs) => {
    const categories = ['performance', 'efficiency', 'greenit', 'design'];
    const issueCounts = {};
    
    categories.forEach(category => {
      const categoryText = recs[category] || '';
      const issueMatches = categoryText.match(/⚠️\s*\*\*Issue\*\*/g) || [];
      issueCounts[category] = issueMatches.length;
    });
    
    return issueCounts;
  };

  const issueData = parseIssuesFromRecommendations(recommendations);
  
  // Chart 1: Issues by Category (Bar Chart)
  const issuesChartData = {
    labels: ['Performance', 'Efficiency', 'Green IT', 'Design'],
    datasets: [
      {
        label: 'Number of Issues',
        data: [
          issueData.performance,
          issueData.efficiency, 
          issueData.greenit,
          issueData.design
        ],
        backgroundColor: [
          'rgba(255, 99, 132, 0.8)',   // Red for Performance
          'rgba(54, 162, 235, 0.8)',   // Blue for Efficiency  
          'rgba(75, 192, 192, 0.8)',   // Green for Green IT
          'rgba(153, 102, 255, 0.8)',  // Purple for Design
        ],
        borderColor: [
          'rgba(255, 99, 132, 1)',
          'rgba(54, 162, 235, 1)',
          'rgba(75, 192, 192, 1)',
          'rgba(153, 102, 255, 1)',
        ],
        borderWidth: 1,
      },
    ],
  };

  const issuesChartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: 'Issues Found by Category',
        font: { size: 16 }
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          stepSize: 1,
        },
      },
    },
  };

  // Chart 2: Code Metrics (Doughnut Chart)
  const totalIssues = Object.values(issueData).reduce((sum, count) => sum + count, 0);
  const healthScore = Math.max(0, 100 - (totalIssues * 15)); // Rough health calculation

  const healthChartData = {
    labels: ['Healthy Code', 'Issues Found'],
    datasets: [
      {
        data: [healthScore, 100 - healthScore],
        backgroundColor: [
          'rgba(75, 192, 192, 0.8)',
          'rgba(255, 99, 132, 0.8)',
        ],
        borderColor: [
          'rgba(75, 192, 192, 1)',
          'rgba(255, 99, 132, 1)',
        ],
        borderWidth: 2,
      },
    ],
  };

  const healthChartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'bottom',
      },
      title: {
        display: true,
        text: 'Code Health Score',
        font: { size: 16 }
      },
    },
    cutout: '60%',
  };

  // Chart 3: Code Metrics Line Chart
  const metricsData = metrics && typeof metrics === 'object' ? metrics : {};
  const metricsChartData = {
    labels: ['Lines', 'Complexity', 'Comment Ratio', 'Dependencies'],
    datasets: [
      {
        label: 'Code Metrics',
        data: [
          metricsData.line_count || 0,
          metricsData.complexity_estimate || 0,
          (metricsData.comment_ratio || 0) * 100, // Convert to percentage
          metricsData.dependencies?.count || 0,
        ],
        borderColor: 'rgba(255, 121, 0, 1)', // Orange theme
        backgroundColor: 'rgba(255, 121, 0, 0.2)',
        fill: true,
        tension: 0.4,
      },
    ],
  };

  const metricsChartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: 'Code Metrics Overview',
        font: { size: 16 }
      },
    },
    scales: {
      y: {
        beginAtZero: true,
      },
    },
  };

  return (
    <div className="summary-charts">
      {/* Summary Cards Row */}
      <div className="row mb-4">
        <div className="col-md-3">
          <div className="card text-center h-100">
            <div className="card-body">
              <div className="display-4 text-primary">{totalIssues}</div>
              <h6 className="card-title">Total Issues</h6>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card text-center h-100">
            <div className="card-body">
              <div className="display-4 text-success">{Math.round(healthScore)}%</div>
              <h6 className="card-title">Health Score</h6>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card text-center h-100">
            <div className="card-body">
              <div className="display-4 text-info">{metricsData.line_count || 0}</div>
              <h6 className="card-title">Lines of Code</h6>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card text-center h-100">
            <div className="card-body">
              <div className="display-4 text-warning">{metricsData.complexity_estimate || 0}</div>
              <h6 className="card-title">Complexity</h6>
            </div>
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="row">
        <div className="col-md-6 mb-4">
          <div className="card">
            <div className="card-body">
              <Bar data={issuesChartData} options={issuesChartOptions} />
            </div>
          </div>
        </div>
        <div className="col-md-6 mb-4">
          <div className="card">
            <div className="card-body">
              <Doughnut data={healthChartData} options={healthChartOptions} />
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-12">
          <div className="card">
            <div className="card-body">
              <Line data={metricsChartData} options={metricsChartOptions} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
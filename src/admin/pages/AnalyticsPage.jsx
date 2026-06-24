import ChartCanvas from '../components/ChartCanvas';
import { useAdminTheme } from '../utils/useAdminTheme';
import revenueData from '../data/revenueData';

function AnalyticsPage() {
  const { dark } = useAdminTheme();
  const gridColor = dark ? 'rgba(255,255,255,.06)' : 'rgba(0,0,0,.05)';
  const textColor = dark ? '#94A3B8' : '#64748B';

  const data = {
    labels: revenueData.map((d) => d.m),
    datasets: [
      {
        label: 'Revenue',
        data: revenueData.map((d) => d.rev / 100000),
        backgroundColor: 'rgba(249,115,22,.8)',
        borderRadius: 4,
      },
      {
        label: 'Target',
        data: revenueData.map((d) => d.target / 100000),
        backgroundColor: 'rgba(59,130,246,.4)',
        borderRadius: 4,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      x: { grid: { color: gridColor }, ticks: { color: textColor } },
      y: { grid: { color: gridColor }, ticks: { color: textColor, callback: (v) => `₹${v}L` } },
    },
  };

  return (
    <>
      <div className="page-header">
        <div>
          <h1>Analytics</h1>
          <p>Insights and performance metrics.</p>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <span className="card-title">Revenue vs Target</span>
        </div>
        <div className="card-body">
          <div className="chart-container" style={{ height: 300 }}>
            <ChartCanvas type="bar" data={data} options={options} />
          </div>
        </div>
      </div>
    </>
  );
}

export default AnalyticsPage;

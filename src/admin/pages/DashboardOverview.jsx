import { Link } from 'react-router-dom';
import KpiCard from '../components/KpiCard';
import StatusBadge from '../components/StatusBadge';
import ChartCanvas from '../components/ChartCanvas';
import { TrendUpIcon, PlusIcon } from '../components/icons';
import { useAdminTheme } from '../utils/useAdminTheme';
import revenueData from '../data/revenueData';
import recentOrders from '../data/recentOrders';

const KPIS = [
  { title: 'Total Revenue', value: '₹42.1L', change: '+18.4%', icon: '💰', color: 'var(--primary)' },
  { title: 'Total Orders', value: '18,502', change: '+12.7%', icon: '📦', color: 'var(--blue)' },
  { title: 'Active Customers', value: '9,284', change: '+8.2%', icon: '👥', color: 'var(--green)' },
  { title: 'Avg Rating', value: '4.79 ★', change: '+0.8%', icon: '⭐', color: 'var(--amber)' },
];

const ORDER_MIX = [
  { label: 'Regular', value: 38, color: '#F97316' },
  { label: 'Tiffin', value: 24, color: '#3B82F6' },
  { label: 'Catering', value: 18, color: '#10B981' },
  { label: 'Group', value: 12, color: '#8B5CF6' },
  { label: 'Health', value: 8, color: '#F43F5E' },
];

function DashboardOverview() {
  const { dark } = useAdminTheme();
  const gridColor = dark ? 'rgba(255,255,255,.06)' : 'rgba(0,0,0,.05)';
  const textColor = dark ? '#94A3B8' : '#64748B';

  const revenueChartData = {
    labels: revenueData.map((d) => d.m),
    datasets: [
      {
        label: 'Revenue (L)',
        data: revenueData.map((d) => d.rev / 100000),
        borderColor: '#F97316',
        backgroundColor: 'rgba(249,115,22,.1)',
        fill: true,
        tension: 0.4,
        pointRadius: 3,
        borderWidth: 2,
      },
    ],
  };

  const revenueChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      x: { grid: { color: gridColor }, ticks: { color: textColor, font: { size: 11 } } },
      y: {
        grid: { color: gridColor },
        ticks: { color: textColor, font: { size: 11 }, callback: (v) => `₹${v}L` },
      },
    },
  };

  const pieChartData = {
    labels: ORDER_MIX.map((i) => i.label),
    datasets: [{ data: ORDER_MIX.map((i) => i.value), backgroundColor: ORDER_MIX.map((i) => i.color), borderWidth: 0 }],
  };

  const pieChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '70%',
    plugins: { legend: { display: false } },
  };

  return (
    <>
      <div className="page-header">
        <div>
          <h1>Dashboard Overview</h1>
          <p>Welcome back, Spice Garden — here's what's happening today.</p>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button className="btn btn-outline btn-sm">
            <TrendUpIcon />
            Export
          </button>
          <button className="btn btn-primary btn-sm">
            <PlusIcon />
            New Product
          </button>
        </div>
      </div>

      <div className="grid-4" style={{ marginBottom: 16 }}>
        {KPIS.map((kpi) => (
          <KpiCard key={kpi.title} {...kpi} />
        ))}
      </div>

      <div className="grid-col-2-1" style={{ marginBottom: 16 }}>
        <div className="card">
          <div className="card-header">
            <span className="card-title">Revenue Trend</span>
          </div>
          <div className="card-body">
            <div className="chart-container" style={{ height: 220 }}>
              <ChartCanvas type="line" data={revenueChartData} options={revenueChartOptions} />
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <span className="card-title">Order Mix</span>
          </div>
          <div className="card-body">
            <div className="chart-container" style={{ height: 160, marginBottom: 12 }}>
              <ChartCanvas type="doughnut" data={pieChartData} options={pieChartOptions} />
            </div>
            {ORDER_MIX.map((item) => (
              <div className="stat-row" style={{ marginBottom: 6 }} key={item.label}>
                <span className="stat-row-label" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span style={{ width: 8, height: 8, background: item.color, borderRadius: '50%', display: 'inline-block' }}></span>
                  {item.label}
                </span>
                <div className="stat-row-bar">
                  <div className="progress">
                    <div className="progress-bar" style={{ width: `${item.value}%`, background: item.color }}></div>
                  </div>
                </div>
                <span className="stat-row-val">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <span className="card-title">Recent Orders</span>
          <Link style={{ fontSize: 12, color: 'var(--primary)' }} to="/admin/orders">
            View all →
          </Link>
        </div>
        <div className="card-body" style={{ padding: 0 }}>
          <div className="tbl-wrap">
            <table>
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Items</th>
                  <th>Status</th>
                  <th>Amount</th>
                  <th>Time</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order) => (
                  <tr key={order.id}>
                    <td style={{ fontWeight: 600, color: 'var(--primary)' }}>{order.id}</td>
                    <td>{order.customer}</td>
                    <td style={{ color: 'var(--muted-fg)' }}>{order.items}</td>
                    <td>
                      <StatusBadge status={order.status} />
                    </td>
                    <td style={{ fontWeight: 600 }}>{order.amount}</td>
                    <td style={{ color: 'var(--muted-fg)' }}>{order.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}

export default DashboardOverview;

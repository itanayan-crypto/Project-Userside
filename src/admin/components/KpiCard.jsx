import { TrendUpIcon } from './icons';

function KpiCard({ title, value, change, icon, color }) {
  return (
    <div className="card kpi">
      <div className="kpi-top">
        <div>
          <div className="kpi-label">{title}</div>
          <div className="kpi-val">{value}</div>
        </div>
        <div className="kpi-icon" style={{ background: `${color}20`, color, fontSize: 18 }}>
          {icon}
        </div>
      </div>
      <div className="kpi-change up">
        <TrendUpIcon />
        {change} vs last month
      </div>
    </div>
  );
}

export default KpiCard;

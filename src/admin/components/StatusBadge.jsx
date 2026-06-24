const STATUS_CLASS_MAP = {
  Delivered: 'badge-green',
  'In Transit': 'badge-blue',
  Preparing: 'badge-orange',
  Confirmed: 'badge-blue',
  Cancelled: 'badge-red',
  Active: 'badge-green',
  'Low Stock': 'badge-amber',
  'Out of Stock': 'badge-red',
  Settled: 'badge-green',
  Expired: 'badge-red',
  Expiring: 'badge-amber',
  'In Progress': 'badge-orange',
  Inactive: 'badge-gray',
  VIP: 'badge-purple',
  Regular: 'badge-blue',
  New: 'badge-green',
};

function StatusBadge({ status }) {
  const className = STATUS_CLASS_MAP[status] || 'badge-gray';
  return <span className={`badge ${className}`}>{status}</span>;
}

export default StatusBadge;

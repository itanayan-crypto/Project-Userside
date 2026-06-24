import StatusBadge from '../components/StatusBadge';
import recentOrders from '../data/recentOrders';

const SUMMARY = [
  { icon: '📬', label: 'Pending', value: '3' },
  { icon: '🔥', label: 'Preparing', value: '8' },
  { icon: '🛵', label: 'In Transit', value: '12' },
  { icon: '✅', label: 'Delivered', value: '284' },
];

function OrdersPage() {
  return (
    <>
      <div className="page-header">
        <div>
          <h1>Live Orders</h1>
          <p>Monitor and manage incoming orders in real time.</p>
        </div>
      </div>

      <div className="grid-4" style={{ marginBottom: 16 }}>
        {SUMMARY.map((item) => (
          <div className="card" style={{ padding: '16px 20px', display: 'flex', alignItems: 'center', gap: 14 }} key={item.label}>
            <span style={{ fontSize: 28 }}>{item.icon}</span>
            <div>
              <div style={{ fontSize: 11, color: 'var(--muted-fg)', fontWeight: 600, textTransform: 'uppercase' }}>{item.label}</div>
              <div style={{ fontSize: 24, fontWeight: 700 }}>{item.value}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="card">
        <div className="tbl-wrap">
          <table>
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Items</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Time</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((order) => (
                <tr key={order.id}>
                  <td style={{ fontWeight: 600, color: 'var(--primary)' }}>{order.id}</td>
                  <td>{order.customer}</td>
                  <td>{order.items}</td>
                  <td>{order.amount}</td>
                  <td>
                    <StatusBadge status={order.status} />
                  </td>
                  <td>{order.time}</td>
                  <td>
                    <button className="btn btn-outline btn-sm">View</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

export default OrdersPage;

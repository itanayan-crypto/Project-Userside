import StatusBadge from '../components/StatusBadge';
import groupOrders from '../data/groupOrders';

function GroupOrdersPage() {
  return (
    <>
      <div className="page-header">
        <div>
          <h1>Group Orders</h1>
          <p>Bulk corporate and social group orders.</p>
        </div>
      </div>

      <div className="card">
        <div className="tbl-wrap">
          <table>
            <thead>
              <tr>
                <th>Organisation</th>
                <th>Items</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Delivery</th>
              </tr>
            </thead>
            <tbody>
              {groupOrders.map((g) => (
                <tr key={g.org}>
                  <td>
                    <strong>{g.org}</strong>
                  </td>
                  <td>{g.items} items</td>
                  <td style={{ color: 'var(--primary)', fontWeight: 700 }}>{g.amount}</td>
                  <td>
                    <StatusBadge status={g.status} />
                  </td>
                  <td>{g.delivery}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

export default GroupOrdersPage;

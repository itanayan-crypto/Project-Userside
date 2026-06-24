import StatusBadge from '../components/StatusBadge';
import subscriptions from '../data/subscriptions';

function SubscriptionsPage() {
  return (
    <>
      <div className="page-header">
        <div>
          <h1>Subscriptions</h1>
          <p>Recurring meal plan management.</p>
        </div>
      </div>

      <div className="card">
        <div className="tbl-wrap">
          <table>
            <thead>
              <tr>
                <th>Plan</th>
                <th>Customer</th>
                <th>Since</th>
                <th>Price</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {subscriptions.map((s) => (
                <tr key={s.plan + s.customer}>
                  <td>
                    <strong>{s.plan}</strong>
                  </td>
                  <td>{s.customer}</td>
                  <td>{s.since}</td>
                  <td>{s.price}</td>
                  <td>
                    <StatusBadge status={s.status} />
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

export default SubscriptionsPage;

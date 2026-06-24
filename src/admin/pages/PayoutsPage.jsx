import StatusBadge from '../components/StatusBadge';
import payoutHistory from '../data/payoutHistory';

function PayoutsPage() {
  return (
    <>
      <div style={{ background: 'var(--primary)', padding: 24, borderRadius: 12, color: '#fff', marginBottom: 16 }}>
        <small>Balance</small>
        <h2>₹1,24,600</h2>
        <button className="btn" style={{ background: 'rgba(255,255,255,.2)', marginTop: 10, color: '#fff' }}>
          Withdraw
        </button>
      </div>

      <div className="card">
        <div className="tbl-wrap">
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>ID</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {payoutHistory.map((p) => (
                <tr key={p.id}>
                  <td>{p.date}</td>
                  <td>{p.id}</td>
                  <td>{p.amount}</td>
                  <td>
                    <StatusBadge status={p.status} />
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

export default PayoutsPage;

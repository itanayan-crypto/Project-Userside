import revenueData from '../data/revenueData';

function ReportsPage() {
  return (
    <>
      <div className="page-header">
        <div>
          <h1>Reports</h1>
        </div>
      </div>

      <div className="card">
        <div className="tbl-wrap">
          <table>
            <thead>
              <tr>
                <th>Month</th>
                <th>Revenue</th>
                <th>Orders</th>
                <th>Achievement</th>
              </tr>
            </thead>
            <tbody>
              {revenueData.map((d) => (
                <tr key={d.m}>
                  <td>{d.m}</td>
                  <td>₹{(d.rev / 100000).toFixed(1)}L</td>
                  <td>{d.orders}</td>
                  <td>{Math.round((d.rev / d.target) * 100)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

export default ReportsPage;

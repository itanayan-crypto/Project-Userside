import StatusBadge from '../components/StatusBadge';

const EVENTS = [
  { event: 'Wedding Reception', client: 'Sharma Family', pax: 250, date: '22 Jun', status: 'Confirmed' },
  { event: 'Corporate Seminar', client: 'TCS', pax: 120, date: '25 Jun', status: 'In Progress' },
];

function CateringPage() {
  return (
    <>
      <div className="page-header">
        <div>
          <h1>Catering</h1>
          <p>Event bookings and large scale orders.</p>
        </div>
      </div>

      <div className="card">
        <div className="tbl-wrap">
          <table>
            <thead>
              <tr>
                <th>Event</th>
                <th>Client</th>
                <th>Pax</th>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {EVENTS.map((row) => (
                <tr key={row.event}>
                  <td>{row.event}</td>
                  <td>{row.client}</td>
                  <td>{row.pax}</td>
                  <td>{row.date}</td>
                  <td>
                    <StatusBadge status={row.status} />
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

export default CateringPage;

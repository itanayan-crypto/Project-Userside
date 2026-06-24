const ZONES = ['Zone A (2km)', 'Zone B (5km)', 'Zone C (10km)', 'Riders Active'];

function HyperlocalPage() {
  return (
    <>
      <div className="page-header">
        <div>
          <h1>Hyperlocal Delivery</h1>
          <p>Managing ultra-fast delivery zones.</p>
        </div>
      </div>

      <div
        className="card"
        style={{ background: '#e0f2fe', height: 200, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16 }}
      >
        <strong>Interactive Map Placeholder</strong>
      </div>

      <div className="grid-4">
        {ZONES.map((zone) => (
          <div className="card" style={{ padding: 15, textAlign: 'center' }} key={zone}>
            <strong>{zone}</strong>
            <div style={{ fontSize: 20, fontWeight: 700 }}>18</div>
          </div>
        ))}
      </div>
    </>
  );
}

export default HyperlocalPage;

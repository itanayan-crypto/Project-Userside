function AiRecommendationsPage() {
  return (
    <>
      <div className="page-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <h1>AI Recommendations</h1>
          <span className="sb-badge new-badge">New</span>
        </div>
      </div>

      <div className="grid-2">
        <div className="card" style={{ background: 'linear-gradient(135deg, var(--primary-light), #fff)' }}>
          <div className="card-body">
            <div style={{ fontSize: 24, marginBottom: 10 }}>🤖</div>
            <h3 style={{ marginBottom: 8 }}>Butter Chicken Combo</h3>
            <p style={{ color: 'var(--muted-fg)', marginBottom: 16 }}>
              Trending in your area — AI predicts a 2.4x sales increase if offered as a lunch special tomorrow.
            </p>
            <div className="badge badge-green">94% Confidence</div>
          </div>
        </div>

        <div className="card">
          <div className="card-body">
            <div style={{ fontSize: 24, marginBottom: 10 }}>☀️</div>
            <h3 style={{ marginBottom: 8 }}>Weather Alert: Heatwave</h3>
            <p style={{ color: 'var(--muted-fg)', marginBottom: 16 }}>
              Temperatures rising to 42°C. AI suggests promoting "Mango Lassi" and "Cold Salads" via push notifications.
            </p>
            <button className="btn btn-primary btn-sm">Auto-Schedule</button>
          </div>
        </div>
      </div>
    </>
  );
}

export default AiRecommendationsPage;

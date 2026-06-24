import Stars from '../components/Stars';

const PROVIDERS = ["Amma's Kitchen", 'Healthy Bites', 'Ghar Ka Khana'];

function TiffinPage() {
  return (
    <>
      <div className="page-header">
        <div>
          <h1>Tiffin & Homemade</h1>
          <p>Manage home-kitchen provider subscriptions.</p>
        </div>
      </div>

      <div className="grid-3">
        {PROVIDERS.map((provider) => (
          <div className="card" key={provider}>
            <div className="card-body">
              <h3>{provider}</h3>
              <p style={{ color: 'var(--muted-fg)', margin: '8px 0' }}>84 Active Subscribers</p>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Stars rating={5} />
                <button className="btn btn-outline btn-sm">Manage</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export default TiffinPage;

import StatusBadge from '../components/StatusBadge';

const HEALTH_ITEMS = [
  { n: 'Quinoa Salad Bowl', c: 320, p: '18g', b: 'Low Cal' },
  { n: 'Millet Thali', c: 450, p: '22g', b: 'Balanced' },
];

function HealthFilterPage() {
  return (
    <>
      <div className="page-header">
        <div>
          <h1>Health Filter</h1>
          <p>Items with nutritional transparency.</p>
        </div>
      </div>

      <div className="section-gap">
        {HEALTH_ITEMS.map((item) => (
          <div className="card" key={item.n}>
            <div className="card-body" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <strong>{item.n}</strong>
                <div style={{ fontSize: 12, color: 'var(--muted-fg)' }}>
                  {item.c} cal • {item.p} Protein
                </div>
              </div>
              <StatusBadge status={item.b} />
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export default HealthFilterPage;

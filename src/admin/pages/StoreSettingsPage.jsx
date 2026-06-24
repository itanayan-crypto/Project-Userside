import { useState } from 'react';

function StoreSettingsPage() {
  const [storeName, setStoreName] = useState('Spice Garden');

  return (
    <>
      <h1>Store Settings</h1>
      <div className="card">
        <div className="card-body">
          <div className="form-group">
            <label>Store Name</label>
            <input className="form-control" value={storeName} onChange={(event) => setStoreName(event.target.value)} />
          </div>
          <button className="btn btn-primary" style={{ marginTop: 16 }}>
            Save Changes
          </button>
        </div>
      </div>
    </>
  );
}

export default StoreSettingsPage;

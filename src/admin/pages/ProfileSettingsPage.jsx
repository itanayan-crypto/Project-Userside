import { useState } from 'react';

function ProfileSettingsPage() {
  const [name, setName] = useState('Rajesh Kumar');

  return (
    <>
      <h1>Profile Settings</h1>
      <div className="card">
        <div className="card-body">
          <div className="form-group">
            <label>Name</label>
            <input className="form-control" value={name} onChange={(event) => setName(event.target.value)} />
          </div>
          <button className="btn btn-primary" style={{ marginTop: 16 }}>
            Update Profile
          </button>
        </div>
      </div>
    </>
  );
}

export default ProfileSettingsPage;

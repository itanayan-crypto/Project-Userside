const NOTIFICATIONS = [
  { icon: '📦', title: 'New order', desc: '#ORD-8821 Priya Sharma', time: '2m ago' },
  { icon: '⭐', title: 'New review', desc: 'Aditya Kumar - 5 Stars', time: '1h ago' },
];

function NotificationsPage() {
  return (
    <>
      <div className="page-header">
        <div>
          <h1>Notifications</h1>
        </div>
      </div>

      <div className="section-gap">
        {NOTIFICATIONS.map((notification, index) => (
          <div className="card" style={{ padding: 15, display: 'flex', gap: 15 }} key={index}>
            <span>{notification.icon}</span>
            <div>
              <strong>{notification.title}</strong>
              <p style={{ color: 'var(--muted-fg)' }}>{notification.desc}</p>
            </div>
            <small style={{ marginLeft: 'auto' }}>{notification.time}</small>
          </div>
        ))}
      </div>
    </>
  );
}

export default NotificationsPage;

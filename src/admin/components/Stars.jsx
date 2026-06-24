function Stars({ rating }) {
  return (
    <div className="stars">
      {Array.from({ length: 5 }, (_, i) => i + 1).map((value) => (
        <span key={value} className={`star${value > rating ? ' empty' : ''}`}>
          {value <= rating ? '★' : '☆'}
        </span>
      ))}
    </div>
  );
}

export default Stars;

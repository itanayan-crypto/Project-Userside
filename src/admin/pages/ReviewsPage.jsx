import Stars from '../components/Stars';
import reviews from '../data/reviews';

function ReviewsPage() {
  return (
    <>
      <div className="page-header">
        <div>
          <h1>Reviews</h1>
        </div>
      </div>

      <div className="section-gap">
        {reviews.map((review, index) => (
          <div className="card" style={{ padding: 15 }} key={index}>
            <strong>{review.name}</strong> <Stars rating={review.rating} />
            <p>{review.text}</p>
          </div>
        ))}
      </div>
    </>
  );
}

export default ReviewsPage;

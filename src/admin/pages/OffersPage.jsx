import StatusBadge from '../components/StatusBadge';
import coupons from '../data/coupons';

function OffersPage() {
  return (
    <>
      <div className="page-header">
        <div>
          <h1>Offers</h1>
        </div>
      </div>

      <div className="section-gap">
        {coupons.map((coupon) => (
          <div className="coupon" key={coupon.code}>
            <div className="coupon-code">{coupon.code}</div>
            <div className="coupon-info">
              <p>
                {coupon.type} - {coupon.desc}
              </p>
            </div>
            <StatusBadge status={coupon.status} />
          </div>
        ))}
      </div>
    </>
  );
}

export default OffersPage;

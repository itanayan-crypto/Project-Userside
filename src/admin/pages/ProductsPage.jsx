import StatusBadge from '../components/StatusBadge';
import products from '../data/products';

function ProductsPage() {
  return (
    <>
      <div className="page-header">
        <div>
          <h1>Products</h1>
        </div>
      </div>

      <div className="card">
        <div className="tbl-wrap">
          <table>
            <thead>
              <tr>
                <th>Product</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.name}>
                  <td>
                    {p.emoji} {p.name}
                  </td>
                  <td>{p.price}</td>
                  <td>{p.stock}</td>
                  <td>
                    <StatusBadge status={p.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

export default ProductsPage;

import categories from '../data/categories';

function CategoriesPage() {
  return (
    <>
      <div className="page-header">
        <div>
          <h1>Categories</h1>
        </div>
      </div>

      <div className="grid-4">
        {categories.map((category) => (
          <div className="card" style={{ padding: 20, textAlign: 'center' }} key={category.name}>
            <div style={{ fontSize: 32 }}>{category.emoji}</div>
            <strong>{category.name}</strong>
            <p>{category.count} items</p>
          </div>
        ))}
      </div>
    </>
  );
}

export default CategoriesPage;

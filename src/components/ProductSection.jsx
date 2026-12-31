import ProductCard from "./ProductCard";

function ProductSection({ products }) {
    return (
        <section className="product-section" aria-labelledby="product-section-title">
            <div className="section-heading">
                <div>
                    <p className="eyebrow">The collection</p>
                    <h2 id="product-section-title">Our products</h2>
                </div>
                <p className="product-count">
                    {products.length} {products.length === 1 ? "product" : "products"}
                </p>
            </div>

            {products.length === 0 ? (
                <div className="empty-state" role="status">
                    <span className="empty-state-mark" aria-hidden="true">P</span>
                    <h3>No products yet</h3>
                    <p>Products will appear here when they are added to the collection.</p>
                </div>
            ) : (
                <div className="products-grid">
                    {products.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            )}
        </section>
    );
}

export default ProductSection;
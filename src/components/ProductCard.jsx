
function ProductCard({ product }) {
    return (
        <article className="product-card">
            <div className="product-image-wrap">
                {product.onSale && (
                    <span className="product-badge sale-badge">Sale</span>
                )}
                {!product.inStock && (
                    <span className="product-badge stock-badge">Out of stock</span>
                )}
                <img
                    className="product-image"
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                />
            </div>

            <div className="product-details">
                <div className="product-heading">
                    <h3>{product.name}</h3>
                    <p className="product-price">
                        <span>{product.price}</span> <span className="currency">DH</span>
                    </p>
                </div>

                <p className={`availability ${product.inStock ? "available" : "unavailable"}`}>
                    <span className="availability-dot" aria-hidden="true" />
                    {product.inStock ? "Available" : "Currently unavailable"}
                </p>
            </div>
        </article>
    );
}

export default ProductCard;

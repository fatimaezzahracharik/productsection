import "./App.css";
import products from "./data/product";
import ProductSection from "./components/ProductSection";

function App() {
    return (
        <main className="page-shell">
            <header className="page-header">
                <div className="brand-mark" aria-hidden="true">P</div>
                <div className="header-copy">
                    <p className="eyebrow">Thoughtfully selected</p>
                    <h1>Products for your everyday</h1>
                    <p className="header-description">
                        Explore useful technology and accessories, all in one place.
                    </p>
                </div>
            </header>

            <ProductSection products={products} />

            <footer className="page-footer">
                <span>Product collection</span>
                <span>{products.length} products</span>
            </footer>
        </main>
    );
}

export default App;

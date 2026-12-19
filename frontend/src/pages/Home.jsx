import { Link } from 'react-router-dom';
import { SlidersHorizontal } from 'lucide-react';

export default function Home({ categories, selectedCategoryId, handleCategoryClick, products, addToCart, maxPrice, setMaxPrice }) {
  
  const scrollToProducts = () => {
    const element = document.getElementById('products-section');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <section className="hero-section">
        <div className="hero-content">
          <h2 className="hero-title">LEVEL UP YOUR <span className="text-gradient">GAMING</span></h2>
          <p className="hero-subtitle">Get the best gear for your ultimate gaming experience.</p>
          <button className="hero-btn" onClick={scrollToProducts}>Shop Now</button>
        </div>
        <div className="hero-image-container">
          <img src="/hero-gaming.jpg" alt="Hero" className="hero-img" />
        </div>
      </section>

      <section className="categories-section">
        <div className="category-list">
          <button 
            className={`cat-btn ${selectedCategoryId === null ? 'active' : ''}`} 
            onClick={() => handleCategoryClick(null)}
          >
            All
          </button>
          {categories.map(cat => (
            <button 
              key={cat.id} 
              className={`cat-btn ${selectedCategoryId === cat.id ? 'active' : ''}`} 
              onClick={() => handleCategoryClick(cat.id)}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </section>

      <div id="products-section">
        <h2 className="section-title">Featured Gear ({products.length})</h2>
        
        <div className="product-grid">
          {products.length > 0 ? (
            products.map(product => (
              <Link to={`/product/${product.id}`} key={product.id} className="product-link">
                <div className="product-card">
                  <div className="image-container">
                    <img src={product.image || 'https://via.placeholder.com/300x200/1e1e1e/00d4ff?text=No+Image'} alt={product.name} />
                  </div>
                  <div className="card-content">
                    <h3 className="product-name">{product.name}</h3>
                    <p className="product-desc">{product.description}</p>
                    <div className="card-footer">
                      <span className="product-price">${product.price}</span>
                      <button 
                        className="add-to-cart-btn" 
                        onClick={(e) => { 
                          e.preventDefault(); 
                          addToCart(product); 
                        }}
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              </Link>
            ))
          ) : (
            <p className="no-products">No products match your criteria.</p>
          )}
        </div>
      </div>

      <section className="bottom-price-filter-section">
        <div className="price-filter-box centered-filter">
          <label>
            <SlidersHorizontal size={18} /> Filter by Maximum Price: <span className="price-value">${maxPrice}</span>
          </label>
          <input 
            type="range" 
            min="10" 
            max="1000" 
            step="10" 
            value={maxPrice} 
            onChange={(e) => setMaxPrice(Number(e.target.value))} 
            className="price-slider wide-slider"
          />
        </div>
      </section>
    </>
  );
}






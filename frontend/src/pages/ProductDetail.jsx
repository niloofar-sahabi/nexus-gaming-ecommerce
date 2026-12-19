import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Star, ShieldCheck } from 'lucide-react';

export default function ProductDetail({ products, addToCart }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find(p => p.id === parseInt(id));

  if (!product) {
    return (
      <div className="container" style={{textAlign: 'center', paddingTop: '100px'}}>
        <h2>Product not found!</h2>
        <button onClick={() => navigate('/')} className="auth-btn">Go Back</button>
      </div>
    );
  }

  return (
    <div className="container product-detail-page">
      <button className="back-btn" onClick={() => navigate(-1)}>
        <ArrowLeft size={20} /> Back to Products
      </button>

      <div className="detail-grid">
        <div className="detail-image-section">
          <img src={product.image || 'https://via.placeholder.com/500x500/1e1e1e/00d4ff?text=No+Image'} alt={product.name} />
        </div>

        <div className="detail-info-section">
          <h1 className="detail-title">{product.name}</h1>
          <div className="rating-row">
            <div className="stars">
              {[...Array(5)].map((_, i) => (<Star key={i} size={18} fill="#ffcc00" color="#ffcc00" />))}
            </div>
            <span className="rating-text">(4.8/5 from 124 reviews)</span>
          </div>
          
          <p className="detail-price">${product.price}</p>
          <p className="detail-description">{product.description}</p>

          <div className="features-list">
            <div className="feature-item"><ShieldCheck size={18} /> Official Warranty</div>
            <div className="feature-item"><ShieldCheck size={18} /> Secure Payment</div>
          </div>

          <button className="checkout-btn detail-add-btn" onClick={() => addToCart(product)}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

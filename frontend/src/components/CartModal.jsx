import { X, Trash2, Plus, Minus } from 'lucide-react';

export default function CartModal({ isOpen, onClose, cart, updateQuantity, removeItem, cartTotal, handleCheckout }) {
  if (!isOpen) return null;

  return (
    <div className="cart-modal-overlay" onClick={onClose}>
      <div className="cart-modal" onClick={e => e.stopPropagation()}>
        <div className="cart-modal-header">
          <h2>Your Cart</h2>
          <button className="close-btn" onClick={onClose}><X size={24} /></button>
        </div>
        <div className="cart-items-list">
          {cart.length > 0 ? cart.map(item => (
            <div key={item.id} className="cart-item">
              <img src={item.image || 'https://via.placeholder.com/60x60/1e1e1e/00d4ff?text=No'} alt={item.name} />
              <div className="cart-item-info">
                <h4>{item.name}</h4>
                <p>${item.price}</p>
                <div className="quantity-controls">
                  <button onClick={() => updateQuantity(item.id, -1)}><Minus size={14} /></button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, 1)}><Plus size={14} /></button>
                </div>
              </div>
              <button className="remove-item-btn" onClick={() => removeItem(item.id)}><Trash2 size={18} /></button>
            </div>
          )) : <p className="empty-cart">Your cart is empty!</p>}
        </div>
        {cart.length > 0 && (
          <div className="cart-modal-footer">
            <div className="total-price">Total: <span>${cartTotal.toFixed(2)}</span></div>
            <button className="checkout-btn" onClick={handleCheckout}>Checkout</button>
          </div>
        )}
      </div>
    </div>
  );
}

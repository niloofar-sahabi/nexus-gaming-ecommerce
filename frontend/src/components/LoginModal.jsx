import { X } from 'lucide-react';

export default function LoginModal({ isOpen, onClose, onSubmit, username, setUsername, password, setPassword, error }) {
  if (!isOpen) return null;

  return (
    <div className="cart-modal-overlay" onClick={onClose}>
      <div className="cart-modal login-modal" onClick={e => e.stopPropagation()}>
        <div className="cart-modal-header">
          <h2>Login 🎮</h2>
          <button className="close-btn" onClick={onClose}><X size={24} /></button>
        </div>
        <form className="login-form-modal" onSubmit={onSubmit}>
          {error && <p className="error-msg">{error}</p>}
          <div className="input-group"><label>Username</label><input type="text" value={username} onChange={e => setUsername(e.target.value)} required /></div>
          <div className="input-group"><label>Password</label><input type="password" value={password} onChange={e => setPassword(e.target.value)} required /></div>
          <button type="submit" className="checkout-btn">Login</button>
        </form>
      </div>
    </div>
  );
}

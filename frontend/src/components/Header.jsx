import { Link } from 'react-router-dom';
import { ShoppingCart, LogIn, LogOut, Search } from 'lucide-react';

export default function Header({ searchQuery, setSearchQuery, cartCount, token, setIsCartOpen, setIsLoginOpen, handleLogout }) {
  return (
    <header className="header">
      <Link to="/" className="logo">NEXUS <span className="highlight">GAMING</span></Link>
      
      <div className="search-bar-wrapper">
        <Search size={18} className="search-icon" />
        <input 
          type="text" 
          placeholder="Search gaming gear..." 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="search-input"
        />
      </div>

      <div className="header-actions">
        <div className="cart-icon-wrapper" onClick={() => setIsCartOpen(true)}>
          <ShoppingCart size={26} className="cart-icon-style" />
          {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
        </div>
        {token ? (
          <button className="auth-btn logout" onClick={handleLogout}><LogOut size={18} /> Logout</button>
        ) : (
          <button className="auth-btn" onClick={() => setIsLoginOpen(true)}><LogIn size={18} /> Login</button>
        )}
      </div>
    </header>
  );
}

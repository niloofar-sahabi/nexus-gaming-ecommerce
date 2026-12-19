import { useEffect, useState } from 'react';
import axios from 'axios';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Header from './components/Header';
import LoginModal from './components/LoginModal';
import CartModal from './components/CartModal';
import Footer from './components/Footer';
import Home from './pages/Home';
import ProductDetail from './pages/ProductDetail';

import './App.css';

function App() {
  const [token, setToken] = useState(() => localStorage.getItem('access_token') || null);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategoryId, setSelectedCategoryId] = useState(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [maxPrice, setMaxPrice] = useState(1000);

  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('nexus_cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  useEffect(() => {
    localStorage.setItem('nexus_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    fetchProducts();
    axios.get('http://127.0.0.1:8000/api/categories/')
      .then(res => setCategories(res.data))
      .catch(err => console.error("Categories Error:", err));
  }, []);

  const fetchProducts = (categoryId = null) => {
    const url = categoryId 
      ? `http://127.0.0.1:8000/api/products/?category=${categoryId}`
      : 'http://127.0.0.1:8000/api/products/';
    
    axios.get(url)
      .then(res => setProducts(res.data))
      .catch(err => console.error("Products Error:", err));
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    setLoginError('');
    axios.post('http://127.0.0.1:8000/api/auth/login/', { username, password })
      .then(res => {
        const accessToken = res.data.access;
        setToken(accessToken);
        localStorage.setItem('access_token', accessToken);
        setIsLoginOpen(false);
      })
      .catch(() => setLoginError('Invalid username or password.'));
  };

  const handleLogout = () => {
    setToken(null);
    localStorage.removeItem('access_token');
  };

  const addToCart = (product) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        return prevCart.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (productId, delta) => {
    setCart(prevCart => prevCart.map(item => item.id === productId ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item));
  };
  const removeItem = (productId) => setCart(prevCart => prevCart.filter(item => item.id !== productId));
  const cartTotal = cart.reduce((sum, item) => sum + (Number(item.price) * item.quantity), 0);

  const handleCheckout = () => {
    const headers = token ? { Authorization: `Bearer ${token}` } : {};
    axios.post('http://127.0.0.1:8000/api/orders/', { items: cart.map(i => ({id: i.id, quantity: i.quantity, price: i.price})) }, { headers })
      .then(() => { alert("Order placed successfully!"); setCart([]); setIsCartOpen(false); })
      .catch(() => alert("Checkout failed. Login required!"));
  };

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          product.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesPrice = Number(product.price) <= maxPrice;
    return matchesSearch && matchesPrice;
  });

  return (
    <Router>
      <div className="container">
        <Header 
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          cartCount={cart.reduce((a, b) => a + b.quantity, 0)}
          token={token}
          setIsCartOpen={setIsCartOpen}
          setIsLoginOpen={setIsLoginOpen}
          handleLogout={handleLogout}
        />

        <LoginModal 
          isOpen={isLoginOpen}
          onClose={() => setIsLoginOpen(false)}
          onSubmit={handleLoginSubmit}
          username={username}
          setUsername={setUsername}
          password={password}
          setPassword={setPassword}
          error={loginError}
        />

        <CartModal 
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
          cart={cart}
          updateQuantity={updateQuantity}
          removeItem={removeItem}
          cartTotal={cartTotal}
          handleCheckout={handleCheckout}
        />

        <Routes>
          <Route path="/" element={
            <Home 
              categories={categories}
              selectedCategoryId={selectedCategoryId}
              handleCategoryClick={(id) => { setSelectedCategoryId(id); fetchProducts(id); }}
              products={filteredProducts}
              addToCart={addToCart}
              maxPrice={maxPrice}
              setMaxPrice={setMaxPrice}
            />
          } />
          <Route path="/product/:id" element={<ProductDetail products={products} addToCart={addToCart} />} />
        </Routes>

        <Footer />
      </div>
    </Router>
  );
}

export default App; 

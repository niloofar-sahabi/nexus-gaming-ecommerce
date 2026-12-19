import { ShieldCheck, Headphones, Truck, RefreshCw } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="nexus-footer">
      <div className="footer-features">
        <div className="footer-feature-item"><Truck size={24} /> <span>Fast Worldwide Shipping</span></div>
        <div className="footer-feature-item"><ShieldCheck size={24} /> <span>100% Genuine Gear</span></div>
        <div className="footer-feature-item"><Headphones size={24} /> <span>24/7 Gamer Support</span></div>
        <div className="footer-feature-item"><RefreshCw size={24} /> <span>Easy Returns</span></div>
      </div>
      <div className="footer-bottom">
        <p>© 2026 <span>NEXUS GAMING</span>. Built with Passion & React.</p>
      </div>
    </footer>
  );
}

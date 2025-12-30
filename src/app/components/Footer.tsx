import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-secondary text-white" role="contentinfo">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <span className="font-heading font-bold text-white text-xl" aria-hidden="true">FM</span>
              </div>
              <span className="font-heading font-bold text-white text-2xl">FitMeals</span>
            </div>
            <p className="text-white/70 text-sm">
              Fuel your fitness journey with macro-balanced meals designed for your goals.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <nav aria-label="Footer navigation">
              <ul className="space-y-2">
                <li><Link to="/" className="text-white/70 hover:text-primary transition-colors text-sm">Home</Link></li>
                <li><Link to="/plans" className="text-white/70 hover:text-primary transition-colors text-sm">Plans</Link></li>
                <li><Link to="/menu" className="text-white/70 hover:text-primary transition-colors text-sm">Menu</Link></li>
                <li><Link to="/nutrition" className="text-white/70 hover:text-primary transition-colors text-sm">Nutrition</Link></li>
              </ul>
            </nav>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Support</h3>
            <nav aria-label="Support navigation">
              <ul className="space-y-2">
                <li><Link to="/faq" className="text-white/70 hover:text-primary transition-colors text-sm">FAQ</Link></li>
                <li><Link to="/results" className="text-white/70 hover:text-primary transition-colors text-sm">Results</Link></li>
                <li><a href="mailto:support@fitmeals.com" className="text-white/70 hover:text-primary transition-colors text-sm">Contact Us</a></li>
                <li><a href="#" className="text-white/70 hover:text-primary transition-colors text-sm">Privacy Policy</a></li>
              </ul>
            </nav>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Follow Us</h3>
            <div className="flex gap-4">
              <a 
                href="#" 
                className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-primary transition-colors"
                aria-label="Follow us on Facebook"
              >
                <Facebook size={20} />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-primary transition-colors"
                aria-label="Follow us on Instagram"
              >
                <Instagram size={20} />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-primary transition-colors"
                aria-label="Follow us on Twitter"
              >
                <Twitter size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 text-center text-sm text-white/70">
          <p>&copy; {new Date().getFullYear()} FitMeals. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

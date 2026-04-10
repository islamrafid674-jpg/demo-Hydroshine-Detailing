import { Link } from 'react-router-dom';
import { Instagram, Facebook, MapPin, Phone, Mail } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-background border-t border-white/5 pt-24 pb-12 relative z-20">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="inline-block mb-8">
              <img 
                src="https://i.imgur.com/6ni3iKm.png" 
                alt="Hydroshine Detailing" 
                className="h-16 md:h-20 object-contain opacity-90 hover:opacity-100 transition-opacity duration-500"
                referrerPolicy="no-referrer"
              />
            </Link>
            <p className="text-text-secondary text-sm leading-relaxed font-light mb-8">
              Kendall's premier destination for automotive perfection. Specializing in paint correction and long-term ceramic coatings.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-text-secondary hover:text-accent hover:border-accent transition-all duration-500">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-text-secondary hover:text-accent hover:border-accent transition-all duration-500">
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-white font-heading font-medium tracking-widest uppercase text-xs mb-8">Explore</h4>
            <ul className="space-y-4">
              {['Home', 'Services', 'Gallery', 'About', 'Contact'].map((item) => (
                <li key={item}>
                  <Link 
                    to={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
                    className="text-text-secondary hover:text-accent transition-colors text-sm font-light"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-heading font-medium tracking-widest uppercase text-xs mb-8">Services</h4>
            <ul className="space-y-4">
              <li>
                <Link to="/services" className="text-text-secondary hover:text-accent transition-colors text-sm font-light">
                  Paint Correction
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-text-secondary hover:text-accent transition-colors text-sm font-light">
                  Ceramic Coatings
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-text-secondary hover:text-accent transition-colors text-sm font-light">
                  Ultimate Reset
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-text-secondary hover:text-accent transition-colors text-sm font-light">
                  Premium Maintenance
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-heading font-medium tracking-widest uppercase text-xs mb-8">Contact</h4>
            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <MapPin className="w-4 h-4 text-accent shrink-0 mt-1" />
                <span className="text-text-secondary text-sm font-light leading-relaxed">
                  Kendall, FL<br />
                  (Private In-Shop Studio)
                </span>
              </li>
              <li className="flex items-center gap-4">
                <Phone className="w-4 h-4 text-accent shrink-0" />
                <a href="tel:786-714-3039" className="text-text-secondary hover:text-accent transition-colors text-sm font-light">
                  786-714-3039
                </a>
              </li>
              <li className="flex items-center gap-4">
                <Mail className="w-4 h-4 text-accent shrink-0" />
                <a href="mailto:info@hydroshinedetailing.com" className="text-text-secondary hover:text-accent transition-colors text-sm font-light">
                  info@hydroshinedetailing.com
                </a>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-text-secondary text-xs tracking-wider font-light">
            &copy; {new Date().getFullYear()} Hydroshine Detailing. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-xs tracking-wider font-light">
            <Link to="/privacy" className="text-text-secondary hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="text-text-secondary hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

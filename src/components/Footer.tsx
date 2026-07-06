import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Instagram, Facebook, Linkedin, ArrowRight, Check } from 'lucide-react';
import { officeDetails } from '../data/mockData';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setEmail('');
      setTimeout(() => setIsSubscribed(false), 5000);
    }
  };

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-900 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
        
        {/* Brand & Intro */}
        <div className="flex flex-col gap-6">
          <Link to="/" className="flex flex-col">
            <span className="text-xl font-normal tracking-[0.25em] text-white font-serif">
              AURELIA
            </span>
            <span className="text-[9px] tracking-[0.4em] text-amber-500 font-light -mt-1">
              LUXURY ESTATES
            </span>
          </Link>
          <p className="text-sm text-slate-400 font-light leading-relaxed">
            Aurelia Luxury Estates represents the world's most extraordinary residential properties. Our legacy is built on absolute discretion, expert advisory, and bespoke service.
          </p>
          <div className="flex gap-4">
            <a href="#" className="w-9 h-9 rounded-full border border-slate-800 flex items-center justify-center text-slate-400 hover:text-amber-400 hover:border-amber-400 transition-all duration-300">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="#" className="w-9 h-9 rounded-full border border-slate-800 flex items-center justify-center text-slate-400 hover:text-amber-400 hover:border-amber-400 transition-all duration-300">
              <Facebook className="w-4 h-4" />
            </a>
            <a href="#" className="w-9 h-9 rounded-full border border-slate-800 flex items-center justify-center text-slate-400 hover:text-amber-400 hover:border-amber-400 transition-all duration-300">
              <Linkedin className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Quick Navigation */}
        <div className="flex flex-col gap-6 lg:pl-8">
          <h3 className="text-sm uppercase tracking-[0.2em] text-white font-medium border-b border-slate-900 pb-3">
            Navigation
          </h3>
          <ul className="flex flex-col gap-3 text-sm font-light">
            <li>
              <Link to="/" className="text-slate-400 hover:text-amber-400 transition-colors duration-300">
                Home Portfolio
              </Link>
            </li>
            <li>
              <Link to="/properties" className="text-slate-400 hover:text-amber-400 transition-colors duration-300">
                Exclusive Listings
              </Link>
            </li>
            <li>
              <Link to="/about" className="text-slate-400 hover:text-amber-400 transition-colors duration-300">
                Our Story & Team
              </Link>
            </li>
            <li>
              <Link to="/contact" className="text-slate-400 hover:text-amber-400 transition-colors duration-300">
                Contact & Office
              </Link>
            </li>
          </ul>
        </div>

        {/* Office Contact Info */}
        <div className="flex flex-col gap-6">
          <h3 className="text-sm uppercase tracking-[0.2em] text-white font-medium border-b border-slate-900 pb-3">
            The Office
          </h3>
          <ul className="flex flex-col gap-4 text-sm font-light">
            <li className="flex gap-3 items-start">
              <MapPin className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
              <span className="text-slate-400 leading-relaxed">{officeDetails.address}</span>
            </li>
            <li className="flex gap-3 items-center">
              <Phone className="w-4 h-4 text-amber-500 shrink-0" />
              <span className="text-slate-400">{officeDetails.phone}</span>
            </li>
            <li className="flex gap-3 items-center">
              <Mail className="w-4 h-4 text-amber-500 shrink-0" />
              <span className="text-slate-400">{officeDetails.email}</span>
            </li>
          </ul>
        </div>

        {/* Newsletter Subscription */}
        <div className="flex flex-col gap-6">
          <h3 className="text-sm uppercase tracking-[0.2em] text-white font-medium border-b border-slate-900 pb-3">
            The Aurelia Report
          </h3>
          <p className="text-sm text-slate-400 font-light leading-relaxed">
            Subscribe to receive private market insights, off-market property alerts, and luxury lifestyle updates.
          </p>
          <form onSubmit={handleSubscribe} className="relative">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              required
              className="w-full bg-slate-900 border border-slate-800 text-white text-sm px-4 py-3 rounded-sm focus:outline-none focus:border-amber-500/50 pr-12 transition-all duration-300"
            />
            <button
              type="submit"
              className="absolute right-1.5 top-1.5 bottom-1.5 px-3 bg-amber-500 text-slate-950 rounded-sm hover:bg-amber-400 transition-colors flex items-center justify-center"
              aria-label="Subscribe"
            >
              {isSubscribed ? <Check className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
            </button>
          </form>
          {isSubscribed && (
            <span className="text-xs text-amber-400 font-light">
              Thank you. You have been added to our private register.
            </span>
          )}
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-8 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500 font-light">
        <p>© {new Date().getFullYear()} Aurelia Luxury Estates. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-amber-400 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-amber-400 transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-amber-400 transition-colors">Brokerage Disclosure</a>
        </div>
      </div>
    </footer>
  );
};

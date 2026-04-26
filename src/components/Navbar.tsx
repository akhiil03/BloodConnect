import { Link, useLocation } from 'react-router-dom';
import { Droplet, Menu, X, Search, Heart, User } from 'lucide-react';
import { useState } from 'react';
import { clsx } from 'clsx';
import { usePersona } from '../context/PersonaContext';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { persona, setPersona, registeredPhone } = usePersona();

  const finderLinks = [
    { name: 'Find Donors', path: '/find-donors', icon: Search },
    { name: 'Post Emergency', path: '/post-request', icon: Heart },
  ];

  const donorLinks = registeredPhone 
    ? [
        { name: 'Emergency Dashboard', path: '/emergency-board', icon: Heart },
        { name: 'Donor Dashboard', path: '/dashboard', icon: User }
      ]
    : [
        { name: 'Emergency Dashboard', path: '/emergency-board', icon: Heart },
        { name: 'Become a Donor', path: '/register', icon: User }
      ];

  const isActive = (path: string) => location.pathname === path;

  // If no persona is selected, show minimal navbar
  if (!persona) {
    return (
      <nav className="sticky top-0 z-50 glass border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center md:justify-between h-20 items-center">
            <Link to="/" className="flex items-center space-x-2 group">
              <div className="bg-primary/10 p-2 rounded-lg group-hover:bg-primary/20 transition-colors">
                <Droplet className="h-8 w-8 text-primary blood-drop" fill="currentColor" />
              </div>
              <span className="text-2xl font-bold tracking-tight text-gray-900">
                Blood<span className="text-primary">Connect</span>
              </span>
            </Link>
          </div>
        </div>
      </nav>
    );
  }

  const activeLinks = persona === 'finder' ? finderLinks : donorLinks;

  return (
    <nav className="sticky top-0 z-50 glass border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group" onClick={() => setPersona(null)}>
            <div className="bg-primary/10 p-2 rounded-lg group-hover:bg-primary/20 transition-colors">
              <Droplet className="h-8 w-8 text-primary blood-drop" fill="currentColor" />
            </div>
            <span className="text-2xl font-bold tracking-tight text-gray-900">
              Blood<span className="text-primary">Connect</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {activeLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={clsx(
                  "text-sm font-semibold transition-all hover:text-primary flex items-center",
                  isActive(link.path) ? "text-primary" : "text-gray-600"
                )}
              >
                <link.icon className="h-4 w-4 mr-2 opacity-70" />
                {link.name}
              </Link>
            ))}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-600 hover:text-primary transition-colors"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Links */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-gray-100 px-4 pt-4 pb-8 space-y-4 animate-in slide-in-from-top duration-300">
          <div className="space-y-2">
            {activeLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={clsx(
                  "flex items-center px-4 py-3 rounded-xl text-base font-medium",
                  isActive(link.path) 
                    ? "bg-primary/10 text-primary" 
                    : "text-gray-600 hover:bg-gray-50 hover:text-primary"
                )}
              >
                <link.icon className="h-5 w-5 mr-3 opacity-70" />
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

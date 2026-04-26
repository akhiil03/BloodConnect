import { Droplet, Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gray-950 text-gray-300 pt-20 pb-10 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center space-x-2 mb-6 group">
              <div className="bg-primary/20 p-2 rounded-lg group-hover:bg-primary/30 transition-colors">
                <Droplet className="h-6 w-6 text-primary blood-drop" fill="currentColor" />
              </div>
              <span className="text-2xl font-bold tracking-tight text-white">
                Blood<span className="text-primary">Connect</span>
              </span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              A hyperlocal emergency network designed to connect blood donors with those in urgent need, instantly and securely.
            </p>
          </div>
          
          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-white mb-6 uppercase tracking-wider text-sm">Navigation</h4>
            <ul className="space-y-3">
              <li><Link to="/" className="text-sm text-gray-400 hover:text-primary transition-colors flex items-center"><span className="w-1.5 h-1.5 rounded-full bg-gray-700 mr-2"></span>Home</Link></li>
              <li><Link to="/find-donors" className="text-sm text-gray-400 hover:text-primary transition-colors flex items-center"><span className="w-1.5 h-1.5 rounded-full bg-gray-700 mr-2"></span>Find Donors</Link></li>
              <li><Link to="/register" className="text-sm text-gray-400 hover:text-primary transition-colors flex items-center"><span className="w-1.5 h-1.5 rounded-full bg-gray-700 mr-2"></span>Register as Donor</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-bold text-white mb-6 uppercase tracking-wider text-sm">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin className="h-5 w-5 text-gray-500 mr-3 mt-0.5 flex-shrink-0" />
                <span className="text-sm text-gray-400">123 Health Avenue, Medical District, New Delhi, India</span>
              </li>
              <li className="flex items-center">
                <Phone className="h-5 w-5 text-gray-500 mr-3 flex-shrink-0" />
                <span className="text-sm text-gray-400">+91 1800 123 4567</span>
              </li>
              <li className="flex items-center">
                <Mail className="h-5 w-5 text-gray-500 mr-3 flex-shrink-0" />
                <span className="text-sm text-gray-400">support@bloodconnect.org</span>
              </li>
            </ul>
          </div>

          {/* Disclaimer */}
          <div className="lg:col-span-1">
             <h4 className="font-bold text-white mb-6 uppercase tracking-wider text-sm">Important</h4>
             <div className="p-5 bg-red-950/30 border border-red-900/50 rounded-2xl">
              <p className="text-xs text-red-400/80 leading-relaxed font-medium">
                <strong className="text-red-400 block mb-1">DISCLAIMER:</strong>
                BloodConnect acts solely as a communication platform. We do not verify medical conditions. Always consult medical professionals and follow official hospital protocols for blood transfusions.
              </p>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} BloodConnect. All rights reserved. Built with ❤️ to save lives.
          </p>
          <div className="flex space-x-6 text-sm">
            <a href="#" className="text-gray-500 hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="text-gray-500 hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

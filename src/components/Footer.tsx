import { Link } from 'react-router-dom';
import { Droplets, Phone, Mail, MapPin, Clock, Facebook, Instagram } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { path: '/services', label: 'Services' },
    { path: '/maintenance-plans', label: 'Maintenance Plans' },
    { path: '/opening-closing', label: 'Opening & Closing' },
    { path: '/water-testing', label: 'Water Testing' },
    { path: '/about', label: 'About Us' },
    { path: '/faq', label: 'FAQ' },
  ];

  const serviceLinks = [
    'Pool Opening',
    'Pool Closing',
    'Weekly Maintenance',
    'Water Balancing',
    'Equipment Repair',
    'Green Pool Recovery',
  ];

  return (
    <footer className="bg-[#0B1B2D] text-white">
      {/* Main Footer */}
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#00C3FF] to-[#0088CC] flex items-center justify-center">
                <Droplets className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold font-['Montserrat']">
                PoolClean!
              </span>
            </Link>
            <p className="text-gray-300 text-sm leading-relaxed mb-6">
              Hamilton's trusted pool maintenance professionals. Keeping pools crystal clear 
              and homeowners stress-free since 2015.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#00C3FF] transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#00C3FF] transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold font-['Montserrat'] mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-gray-300 hover:text-[#00C3FF] transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-bold font-['Montserrat'] mb-6">Our Services</h4>
            <ul className="space-y-3">
              {serviceLinks.map((service) => (
                <li key={service}>
                  <Link
                    to="/services"
                    className="text-gray-300 hover:text-[#00C3FF] transition-colors text-sm"
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold font-['Montserrat'] mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li>
                <a
                  href="tel:9055550142"
                  className="flex items-start gap-3 text-gray-300 hover:text-[#00C3FF] transition-colors"
                >
                  <Phone className="w-5 h-5 mt-0.5 flex-shrink-0" />
                  <span className="text-sm">(905) 555-0142</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:hello@poolclean.ca"
                  className="flex items-start gap-3 text-gray-300 hover:text-[#00C3FF] transition-colors"
                >
                  <Mail className="w-5 h-5 mt-0.5 flex-shrink-0" />
                  <span className="text-sm">hello@poolclean.ca</span>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3 text-gray-300">
                  <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0" />
                  <span className="text-sm">
                    Hamilton, Ontario<br />
                    Serving the Greater Hamilton Area
                  </span>
                </div>
              </li>
              <li>
                <div className="flex items-start gap-3 text-gray-300">
                  <Clock className="w-5 h-5 mt-0.5 flex-shrink-0" />
                  <span className="text-sm">
                    Mon–Fri: 8am–6pm<br />
                    Sat: 9am–2pm
                  </span>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm text-center md:text-left">
              © {currentYear} PoolClean! All rights reserved. Licensed & Insured.
            </p>
            <div className="flex gap-6">
              <Link to="/service-area" className="text-gray-400 hover:text-[#00C3FF] text-sm transition-colors">
                Service Area
              </Link>
              <Link to="/contact" className="text-gray-400 hover:text-[#00C3FF] text-sm transition-colors">
                Book Now
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

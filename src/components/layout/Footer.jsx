import React from "react";
import { Link } from "react-router-dom";
import { brandInfo } from "../../data/data";

const Footer = () => {
  return (
    <footer className="bg-luxury-green text-luxury-light py-20 px-6 lg:px-12 mt-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Brand */}
        <div className="md:col-span-1">
          <Link to="/" className="text-3xl tracking-widest font-light uppercase">
            {brandInfo.name}
          </Link>
          <p className="mt-4 text-luxury-light/70 font-light text-sm max-w-xs">
            {brandInfo.tagline}
          </p>
        </div>

        {/* Links */}
        <div>
          <h4 className="text-sm uppercase tracking-widest mb-6 font-medium text-white/50">Explore</h4>
          <ul className="flex flex-col gap-3 font-light text-sm">
            <li><Link to="/about" className="hover:text-white transition-colors">Studio</Link></li>
            <li><Link to="/services" className="hover:text-white transition-colors">Services</Link></li>
            <li><Link to="/projects" className="hover:text-white transition-colors">Portfolio</Link></li>
            <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-sm uppercase tracking-widest mb-6 font-medium text-white/50">Contact</h4>
          <ul className="flex flex-col gap-3 font-light text-sm text-luxury-light/70">
            <li>{brandInfo.email}</li>
            <li>{brandInfo.phone}</li>
            <li className="max-w-[200px]">{brandInfo.address}</li>
          </ul>
        </div>

        {/* Socials */}
        <div>
          <h4 className="text-sm uppercase tracking-widest mb-6 font-medium text-white/50">Follow</h4>
          <ul className="flex flex-col gap-3 font-light text-sm">
            <li><a href={brandInfo.socials.instagram} className="hover:text-white transition-colors">Instagram</a></li>
            <li><a href={brandInfo.socials.pinterest} className="hover:text-white transition-colors">Pinterest</a></li>
            <li><a href={brandInfo.socials.linkedin} className="hover:text-white transition-colors">LinkedIn</a></li>
            <li><a href={brandInfo.socials.behance} className="hover:text-white transition-colors">Behance</a></li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-xs font-light text-luxury-light/40">
        <p>&copy; {new Date().getFullYear()} {brandInfo.name}. All rights reserved.</p>
        <div className="flex gap-6 mt-4 md:mt-0">
          <Link to="#" className="hover:text-white transition-colors">Privacy Policy</Link>
          <Link to="#" className="hover:text-white transition-colors">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

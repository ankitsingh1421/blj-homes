import { useState } from 'react';
import { Menu, X, MapPin, Phone, Mail } from 'lucide-react';

const navLinks = ['HOME', 'ROOMS', 'SERVICES', 'ABOUT US', 'GALLERY', 'VIDEOS', 'TESTIMONIALS', 'CONTACT US'];

const scrollTo = (id: string) => {
  const el = document.getElementById(id.toLowerCase().replace(' ', '-'));
  if (el) el.scrollIntoView({ behavior: 'smooth' });
};

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2 text-sm text-white bg-gray-800">
        <div className="flex items-center gap-4">
          <a href="tel:+919012036872" className="flex items-center gap-1 hover:text-amber-400">
            <Phone size={13} /> +91-9012036872
          </a>
          <span className="flex items-center gap-1"><Mail size={13} /> rawat2005vishnu@gmail.com</span>
        </div>
        <span className="flex items-center gap-1"><MapPin size={13} />Sector 73 Noida</span>
      </div>
      <nav className="flex items-center justify-between px-4 py-3 mx-auto max-w-7xl">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-amber-600">
            <span className="text-lg font-bold text-white">HS</span>
          </div>
          <div>
            <p className="text-lg font-bold leading-tight text-gray-800">BLJ HOMES</p>
            <p className="text-xs text-gray-500">PG Accommodation</p>
          </div>
        </div>

        <button className="text-gray-700 md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <ul className="items-center hidden gap-6 md:flex">
          {navLinks.map((link) => (
            <li key={link}>
              <button
                onClick={() => scrollTo(link)}
                className="text-sm font-medium text-gray-700 transition-colors duration-200 hover:text-amber-600"
              >
                {link}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {menuOpen && (
        <div className="px-4 pb-4 bg-white border-t md:hidden">
          {navLinks.map((link) => (
            <button
              key={link}
              onClick={() => { scrollTo(link); setMenuOpen(false); }}
              className="block w-full py-2 text-sm font-medium text-left text-gray-700 border-b hover:text-amber-600 last:border-0"
            >
              {link}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}

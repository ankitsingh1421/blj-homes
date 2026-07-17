import { MapPin, Phone, Mail, Facebook, Instagram, Twitter, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="pt-16 pb-8 text-gray-300 bg-gray-900">
      <div className="px-4 mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-8 mb-10 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-amber-600">
                <span className="text-lg font-bold text-white">HS</span>
              </div>
              <div>
                <p className="text-lg font-bold text-white">BLJ HOMES</p>
                <p className="text-xs text-gray-400">PG Accommodation</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-gray-400">
              Comfortable and affordable PG accommodation in Sector 73 Noida. Your home away from home.
            </p>
          </div>

          <div>
            <h4 className="mb-4 font-semibold text-white">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              {['Home', 'Rooms', 'Services', 'Gallery', 'About Us', 'Contact Us'].map((l) => (
                <li key={l}>
                  <button onClick={() => {
                    const el = document.getElementById(l.toLowerCase().replace(' ', '-'));
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }} className="transition-colors hover:text-amber-500">{l}</button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-semibold text-white">Contact Info</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2"><MapPin size={16} className="mt-0.5 shrink-0 text-amber-500" /> Gali no 2 front of mahadev apartment  dhan singh market Double ATM building sector 73 - 201301</li>
              <li className="flex items-center gap-2">
                <Phone size={16} className="text-amber-500" />
                <a href="tel:+919012036872" className="transition-colors hover:text-amber-400">+91-9012036872</a>
              </li>
              <li className="flex items-center gap-2"><Mail size={16} className="text-amber-500" /> rawat2005vishnu@gmail.com</li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-semibold text-white">Follow Us</h4>
            <div className="flex gap-3">
              {[Facebook, Instagram, Twitter, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="flex items-center justify-center w-10 h-10 transition-colors bg-gray-800 rounded-full hover:bg-amber-600">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-6 text-sm text-center text-gray-500 border-t border-gray-800">
          <p>&copy; {new Date().getFullYear()} BLJ HOMES. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

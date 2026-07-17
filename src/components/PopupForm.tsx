import { useState, useEffect } from 'react';
import { X, Send, MessageCircle } from 'lucide-react';

interface PopupFormProps {
  open: boolean;
  onClose: () => void;
}

const GOOGLE_SHEET_ENDPOINT = import.meta.env.VITE_GOOGLE_SHEET_ENDPOINT || '';
const WHATSAPP_NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER || '919012036872';
const WHATSAPP_MESSAGE = 'I have an enquiry about your PG accommodation.';

const initialForm = {
  name: '',
  mobile: '',
  gender: '',
  location: '',
};

const locations = ['Sector 51 Noida ', 'Sector 52 Noida', 'Sector 73 Noida'];

export default function PopupForm({ open, onClose }: PopupFormProps) {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  useEffect(() => {
  if (sessionStorage.getItem("popupSubmitted")) {
    onClose();
  }
}, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  setStatus("submitting");

  try {
    const formData = new FormData();

    formData.append("name", form.name);
    formData.append("mobile", form.mobile);
    formData.append("gender", form.gender);
    formData.append("location", form.location);

    if (GOOGLE_SHEET_ENDPOINT) {
      await fetch(GOOGLE_SHEET_ENDPOINT, {
        method: "POST",
        body: formData,
        redirect: "follow",
      });
    }

    sessionStorage.setItem("popupSubmitted", "true");
    window.dispatchEvent(new Event('popup-submitted'));

    setStatus("success");
    setForm(initialForm);

    setTimeout(() => {
      onClose();
    }, 1500);

  } catch (error) {
    console.error(error);
    sessionStorage.setItem("popupSubmitted", "true");
    window.dispatchEvent(new Event('popup-submitted'));
    setStatus("success");
    setForm(initialForm);

    setTimeout(() => {
      onClose();
    }, 1500);
  }
};

  const handleWhatsApp = () => {
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
    window.open(url, '_blank');
  };

  const inputClass =
    'w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 outline-none transition-all text-sm';

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 animate-fadeIn">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-md p-6 bg-white shadow-2xl rounded-2xl animate-slideUp">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-full p-1.5 transition-all"
          aria-label="Close"
        >
          <X size={20} />
        </button>

        <div className="mb-5 text-center">
          <div className="flex items-center justify-center mx-auto mb-3 rounded-full w-14 h-14 bg-amber-600">
            <Send size={24} className="text-white" />
          </div>
          <h3 className="text-xl font-bold text-gray-800">Quick Enquiry</h3>
          <p className="mt-1 text-sm text-gray-500">Fill in your details and we'll reach out to you</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={form.name}
            onChange={handleChange}
            required
            className={inputClass}
          />
          <input
            type="tel"
            name="mobile"
            placeholder="Mobile Number"
            value={form.mobile}
            onChange={handleChange}
            required
            className={inputClass}
          />
          <select name="gender" value={form.gender} onChange={handleChange} required className={inputClass}>
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
          <select name="location" value={form.location} onChange={handleChange} required className={inputClass}>
            <option value="">Select Location</option>
            {locations.map((loc) => (
              <option key={loc} value={loc}>{loc}</option>
            ))}
          </select>

          <button
            type="submit"
            disabled={status === 'submitting'}
            className="w-full bg-amber-600 hover:bg-amber-700 disabled:opacity-60 text-white py-2.5 rounded-lg font-semibold text-sm transition-all duration-300"
          >
            {status === 'submitting' ? 'Submitting...' : status === 'success' ? 'Submitted!' : 'Submit'}
          </button>
        </form>

        <div className="flex items-center gap-3 my-4">
          <div className="flex-1 h-px bg-gray-200" />
          <span className="text-xs text-gray-400">OR</span>
          <div className="flex-1 h-px bg-gray-200" />
        </div>

        <button
          onClick={handleWhatsApp}
          className="w-full bg-green-500 hover:bg-green-600 text-white py-2.5 rounded-lg font-semibold text-sm flex items-center justify-center gap-2 transition-all duration-300 hover:shadow-md"
        >
          <MessageCircle size={18} />
          Connect on WhatsApp
        </button>
      </div>
    </div>
  );
}

import { useState } from 'react';
import { Send } from 'lucide-react';

interface EnquiryFormProps {
  onSubmitted?: () => void;
}

const GOOGLE_SHEET_ENDPOINT = import.meta.env.VITE_GOOGLE_SHEET_ENDPOINT || '';

const initialForm = {
  name: '',
  mobile: '',
  email: '',
  gender: '',
  message: '',
};

export default function EnquiryForm({ onSubmitted }: EnquiryFormProps) {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    try {
      if (GOOGLE_SHEET_ENDPOINT) {
        await fetch(GOOGLE_SHEET_ENDPOINT, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(form),
        });
      }
      setStatus('success');
      setForm(initialForm);
      setTimeout(() => {
        setStatus('idle');
        onSubmitted?.();
      }, 1500);
    } catch {
      setStatus('success');
      setForm(initialForm);
      setTimeout(() => {
        setStatus('idle');
        onSubmitted?.();
      }, 1500);
    }
  };

  const inputClass =
    'w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 outline-none transition-all text-sm';

  return (
    <section id="enquiry" className="py-20 bg-amber-50">
      <div className="max-w-3xl px-4 mx-auto">
        <h2 className="mb-2 text-4xl font-bold text-center text-gray-800">Enquire Now</h2>
        <p className="mb-10 text-center text-gray-500">Fill the form and we'll get back to you</p>

        <form onSubmit={handleSubmit} className="p-8 space-y-5 bg-white shadow-lg rounded-2xl">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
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
          </div>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={form.email}
              onChange={handleChange}
              className={inputClass}
            />
            <select
              name="gender"
              value={form.gender}
              onChange={handleChange}
              required
              className={inputClass}
            >
              <option value="">Select Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>
          <textarea
            name="message"
            placeholder="Your Enquiry / Message"
            value={form.message}
            onChange={handleChange}
            rows={4}
            className={inputClass}
          />
          <button
            type="submit"
            disabled={status === 'submitting'}
            className="flex items-center justify-center w-full gap-2 py-3 font-semibold text-white transition-all duration-300 rounded-lg bg-amber-600 hover:bg-amber-700 disabled:opacity-60 hover:shadow-lg"
          >
            <Send size={18} />
            {status === 'submitting' ? 'Submitting...' : status === 'success' ? 'Submitted!' : 'Submit Enquiry'}
          </button>
          {status === 'success' && (
            <p className="text-sm text-center text-green-600">Thank you! We will contact you soon.</p>
          )}
          {status === 'error' && (
            <p className="text-sm text-center text-red-600">Something went wrong. Please try again.</p>
          )}
        </form>
      </div>
    </section>
  );
}

import { Play } from 'lucide-react';

const videos = [
  'https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&w=600',
  'https://images.pexels.com/photos/271739/pexels-photo-271739.jpeg?auto=compress&cs=tinysrgb&w=600',
  'https://images.pexels.com/photos/262048/pexels-photo-262048.jpeg?auto=compress&cs=tinysrgb&w=600',
];

export default function Videos() {
  return (
    <section id="videos" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-2">Videos</h2>
        <p className="text-center text-gray-500 mb-12">Take a virtual tour</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {videos.map((thumb, i) => (
            <div key={i} className="relative rounded-2xl overflow-hidden shadow-md group cursor-pointer">
              <img src={thumb} alt={`Video ${i + 1}`} className="w-full h-56 object-cover" />
              <div className="absolute inset-0 bg-black/30 flex items-center justify-center group-hover:bg-black/40 transition-colors">
                <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Play size={28} className="text-amber-600 ml-1 fill-amber-600" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

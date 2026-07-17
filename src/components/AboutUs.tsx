export default function AboutUs() {
  return (
    <section id="about-us" className="py-20 bg-white">
      <div className="px-4 mx-auto max-w-7xl">
        <div className="grid items-center grid-cols-1 gap-12 md:grid-cols-2">
          <div className="overflow-hidden shadow-xl rounded-2xl">
            <img
              src="https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="About BLJ HOMES"
              className="w-full h-[420px] object-cover"
            />
          </div>
          <div className="text-center md:text-left">
            <span className="text-sm font-semibold tracking-widest uppercase text-amber-600">Who We Are</span>
            <h2 className="mt-2 mb-6 text-4xl font-bold text-gray-800">About Us</h2>
            <p className="mb-4 text-base leading-relaxed text-gray-600">
              Our paying guest, BLJ HOMES at Sector 73 Noida, signifies warmth and friendliness,
              simplicity, style, convenience and affordability.
            </p>
            <p className="mb-4 text-base leading-relaxed text-gray-600">
              Our PG is an exemplary showcase of elegance in its ambiance, distinguished by the latest technology,
              modern amenities. We are an excellent choice for leisure and travellers for the flawless blend of luxury.
            </p>
            <p className="text-base leading-relaxed text-gray-600">
              We provide you with a comfortable experience beyond all expectations.
            </p>
            <div className="grid grid-cols-3 gap-4 mt-8">
              {[['500+', 'Happy Tenants'], ['10+', 'Years Experience'], ['50+', 'Rooms Available']].map(([num, label]) => (
                <div key={label} className="p-4 text-center bg-amber-50 rounded-xl">
                  <p className="text-2xl font-bold text-amber-600">{num}</p>
                  <p className="mt-1 text-xs text-gray-600">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

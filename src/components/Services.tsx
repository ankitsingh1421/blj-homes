interface ServicesProps {
  onEnquire: () => void;
}

const services = [
  {
    title: 'Fully Furnished Kitchen',
    img: '/images/washing-machine.jpeg',
    desc: 'We serve our client\'s diverse requirement of optimum fully furnished modular kitchen.',
  },
  {
    title: 'Hot/Cold Shower',
    img: 'https://images.pexels.com/photos/1909656/pexels-photo-1909656.jpeg?auto=compress&cs=tinysrgb&w=600',
    desc: 'You can adjust the hot or cold water temperatures in bathroom as per your preference.',
  },
  {
    title: 'kitchen with utensils',
    img: '/images/kitchen.jpeg',
    desc: 'You can relax in your open terrace with the fresh breeze & can beautify it as per your preference.',
  },
  {
    title: 'Wardrobe With Locker',
    img: 'https://images.pexels.com/photos/276583/pexels-photo-276583.jpeg?auto=compress&cs=tinysrgb&w=600',
    desc: 'You can secure your personal stuff in your personal wardrobe by locking it.',
  },
];

export default function Services({ onEnquire }: ServicesProps) {
  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="px-4 mx-auto max-w-7xl">
        <h2 className="mb-2 text-4xl font-bold text-center text-gray-800">Services</h2>
        <p className="mb-12 text-center text-gray-500">Everything you need for a comfortable stay</p>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <div key={service.title} className="overflow-hidden transition-shadow duration-300 bg-white shadow-sm rounded-2xl hover:shadow-lg group">
              <div className="overflow-hidden">
                <img
                  src={service.img}
                  alt={service.title}
                  className="object-cover w-full transition-transform duration-500 h-52 group-hover:scale-105"
                />
              </div>
              <div className="p-5 text-center">
                <h3 className="mb-2 text-base font-bold text-gray-800">{service.title}</h3>
                <p className="mb-4 text-sm leading-relaxed text-gray-500">{service.desc}</p>
                <button
                  onClick={onEnquire}
                  className="px-6 py-2 text-sm font-medium text-white transition-all duration-300 rounded-full bg-amber-600 hover:bg-amber-700"
                >
                  Enquire Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

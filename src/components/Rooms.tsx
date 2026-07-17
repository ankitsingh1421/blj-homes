interface RoomsProps {
  onEnquire: () => void;
}

const rooms = [
  {
    title: 'Single Bed Non AC Room',
    img: 'https://images.pexels.com/photos/271618/pexels-photo-271618.jpeg?auto=compress&cs=tinysrgb&w=600',
    price: '₹14,999/mo',
  },

  {
    title: 'Twin Sharing- 2 Bed Non AC Room',
    img:    "/images/2seater.jpeg",
    price: '₹7,999/mo',
  },
  {
    title: 'Triple Sharing- 3 Bed Non AC Room',
    img:     "/images/3seater.jpeg",
    price: '₹6,999/mo',
  },
  {
    title: 'Quadruple Sharing- 4 Bed AC Room',
    img:    "/images/4seater.jpeg",
    price: '₹6,499/mo',
  },
];

export default function Rooms({ onEnquire }: RoomsProps) {
  return (
    <section id="rooms" className="py-20 bg-white">
      <div className="px-4 mx-auto max-w-7xl">
        <h2 className="mb-2 text-4xl font-bold text-center text-gray-800">Rooms</h2>
        <p className="mb-12 text-center text-gray-500">Choose the perfect room for your stay</p>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {rooms.map((room) => (
            <div key={room.title} className="cursor-pointer group">
              <div className="overflow-hidden shadow-md rounded-xl">
                <img
                  src={room.img}
                  alt={room.title}
                  className="object-cover w-full h-56 transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="mt-4 text-center">
                <h3 className="text-base font-semibold text-gray-800">{room.title}</h3>
                <p className="mt-1 font-bold text-amber-600">{room.price}</p>
                <button
                  onClick={onEnquire}
                  className="px-6 py-2 mt-3 text-sm font-medium text-white transition-all duration-300 rounded-full bg-amber-600 hover:bg-amber-700 hover:shadow-md"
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

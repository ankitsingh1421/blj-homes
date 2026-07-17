interface HeroProps {
  onEnquire: () => void;
}

export default function Hero({ onEnquire }: HeroProps) {
  return (
    <section id="home" className="relative h-[85vh] min-h-[500px] overflow-hidden">
      <img
        src="https://images.pexels.com/photos/1743229/pexels-photo-1743229.jpeg?auto=compress&cs=tinysrgb&w=1600"
        alt="PG Accommodation"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black/40" />
      <div className="relative z-10 flex flex-col justify-center h-full px-8 md:px-20 max-w-2xl">
        <p className="text-white/90 text-lg mb-2 font-light tracking-wide">Experience happiness with</p>
        <h1 className="text-white text-4xl md:text-5xl font-bold leading-tight mb-6">
          Our PG Accomodations
        </h1>
        <p className="text-white/80 text-base mb-8 max-w-md">
          Comfortable, affordable, and fully furnished paying guest accommodations in the heart of the city.
        </p>
        <button
          onClick={onEnquire}
          className="w-fit bg-amber-600 hover:bg-amber-700 text-white px-8 py-3 rounded-full font-semibold text-base transition-all duration-300 hover:shadow-xl hover:scale-105"
        >
          Enquire Now
        </button>
      </div>
    </section>
  );
}

const images = [
   "/images/gallery1.jpeg",
  "/images/gallery2.jpeg",
  "/images/gallery3.jpeg",
  "/images/gallery4.jpeg",
  "/images/gallery5.jpeg",
  "/images/gallery6.jpeg",
  "/images/gallery7.jpeg",
  "/images/gallery8.jpeg",
  "/images/gallery9.jpeg",
  "/images/gallery10.jpeg",
  "/images/gallery11.jpeg",
  "/images/gallery12.jpeg",


];

export default function Gallery() {
  return (
    <section id="gallery" className="py-20 bg-gray-50">
      <div className="px-4 mx-auto max-w-7xl">
        <h2 className="mb-2 text-4xl font-bold text-center text-gray-800">Gallery</h2>
        <p className="mb-12 text-center text-gray-500">A glimpse of our beautiful spaces</p>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {images.map((img, i) => (
            <div key={i} className="overflow-hidden shadow-sm cursor-pointer rounded-xl group">
              <img
                src={img}
                alt={`Gallery ${i + 1}`}
                className="object-cover w-full transition-transform duration-500 h-44 group-hover:scale-110"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

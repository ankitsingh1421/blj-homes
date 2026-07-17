export default function LocationMap() {
  // BLJ Homes, Sector 73, Noida
  const latitude = 28.5903558;
  const longitude = 77.3837427;

  const mapSrc = `https://www.google.com/maps?q=${latitude},${longitude}&z=16&output=embed`;

  return (
    <section id="contact-us" className="py-20 bg-white">
      <div className="px-4 mx-auto max-w-7xl">
        <h2 className="mb-2 text-4xl font-bold text-center text-gray-800">
          Our Location
        </h2>

        <p className="mb-12 text-center text-gray-500">
          BLJ Homes, Sector 73, Noida
        </p>

        <div className="overflow-hidden border border-gray-200 shadow-xl rounded-2xl">
          <iframe
            title="BLJ Homes Location"
            src={mapSrc}
            width="100%"
            height="450"
            style={{ border: 0 }}
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
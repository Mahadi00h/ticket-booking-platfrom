const Partners = () => {
  const partners = [
    { name: 'Hanif Enterprise', logo: '🚌' },
    { name: 'Shyamoli Paribahan', logo: '🚌' },
    { name: 'Green Line', logo: '🚌' },
    { name: 'Bangladesh Railway', logo: '🚆' },
    { name: 'BIWTC', logo: '🚢' },
    { name: 'Biman Bangladesh', logo: '✈️' },
    { name: 'US-Bangla', logo: '✈️' },
    { name: 'Novo Air', logo: '✈️' },
  ];

  return (
    <section className="py-12 md:py-16 border-t border-base-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-sm text-base-content/60 mb-8">
          Trusted by leading transport operators
        </p>

        {/* Partners Grid */}
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
          {partners.map((partner, index) => (
            <div
              key={index}
              className="flex items-center gap-2 text-base-content/50 hover:text-base-content transition-colors"
            >
              <span className="text-2xl">{partner.logo}</span>
              <span className="text-sm font-medium">{partner.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Partners;
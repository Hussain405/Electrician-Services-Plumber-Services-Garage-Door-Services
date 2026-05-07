export default function LocalServicesProvider() {
  const services = [
    {
      title: 'Electrician Services',
      phone: '+1 773-232-8972',
      description: 'Fast and reliable electrical repairs, wiring, lighting installation, and emergency electrician services.',
    },
    {
      title: 'Plumber Services',
      phone: '+1 380-228-3072',
      description: 'Professional plumbing solutions including leak repair, pipe installation, drain cleaning, and maintenance.',
    },
    {
      title: 'Garage Door Services',
      phone: '+1 858-723-7273',
      description: 'Garage door repair, opener installation, spring replacement, and emergency garage door support.',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100 text-gray-900">
      {/* Hero Section */}
      <section className="bg-blue-700 text-white py-20 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-6">Local Services Provider</h1>
          <p className="text-xl max-w-3xl mx-auto">
            Trusted local professionals for electrician, plumbing, and garage door services available 24/7.
          </p>
          <div className="mt-8 flex justify-center gap-4 flex-wrap">
            <a
              href="tel:+17732328972"
              className="bg-white text-blue-700 px-6 py-3 rounded-2xl font-semibold shadow-lg hover:scale-105 transition"
            >
              Call Electrician
            </a>
            <a
              href="tel:+13802283072"
              className="bg-white text-blue-700 px-6 py-3 rounded-2xl font-semibold shadow-lg hover:scale-105 transition"
            >
              Call Plumber
            </a>
            <a
              href="tel:+18587237273"
              className="bg-white text-blue-700 px-6 py-3 rounded-2xl font-semibold shadow-lg hover:scale-105 transition"
            >
              Call Garage Door
            </a>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">Our Services</h2>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl shadow-xl p-8 hover:shadow-2xl transition"
              >
                <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                <p className="text-gray-600 mb-6">{service.description}</p>

                <div className="bg-gray-100 rounded-2xl p-4 mb-6">
                  <p className="font-semibold">Phone Number</p>
                  <p className="text-lg">{service.phone}</p>
                </div>

                <a
                  href={`tel:${service.phone.replace(/\s/g, '')}`}
                  className="block text-center bg-blue-700 text-white py-3 rounded-2xl font-semibold hover:bg-blue-800 transition"
                >
                  Contact Now
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-white py-16 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-8">Why Choose Local Services Provider?</h2>

          <div className="grid md:grid-cols-3 gap-8 mt-10">
            <div className="p-6 rounded-2xl shadow-lg bg-gray-50">
              <h3 className="text-2xl font-bold mb-3">24/7 Support</h3>
              <p>Emergency services available anytime you need professional help.</p>
            </div>

            <div className="p-6 rounded-2xl shadow-lg bg-gray-50">
              <h3 className="text-2xl font-bold mb-3">Affordable Pricing</h3>
              <p>Transparent pricing with quality workmanship guaranteed.</p>
            </div>

            <div className="p-6 rounded-2xl shadow-lg bg-gray-50">
              <h3 className="text-2xl font-bold mb-3">Experienced Team</h3>
              <p>Trusted technicians with years of experience in local services.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-blue-700 text-white py-8 text-center">
        <h3 className="text-2xl font-bold">Local Services Provider</h3>
        <p className="mt-3">Electrician • Plumbing • Garage Door Services</p>
        <p className="mt-2 text-sm opacity-80">
          © 2026 Local Services Provider. All rights reserved.
        </p>
      </footer>
    </div>
  );
}

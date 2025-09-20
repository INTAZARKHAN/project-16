export default function Services() {
  const services = [
    {
      title: "Web Development",
      desc: "Modern, fast aur responsive websites banayein Next.js ke sath.",
    },
    {
      title: "UI/UX Design",
      desc: "Attractive aur user-friendly interfaces jo clients ko impress karein.",
    },
    {
      title: "SEO Optimization",
      desc: "Website ko search engine par shine karne ke liye best practices.",
    },
  ];

  return (
    <section className="max-w-5xl mx-auto text-center mt-12">
      <h1 className="text-4xl font-bold text-indigo-700 mb-8">Our Services</h1>
      <div className="grid md:grid-cols-3 gap-8">
        {services.map((service, i) => (
          <div
            key={i}
            className="p-6 bg-white rounded-xl shadow-lg hover:shadow-2xl hover:scale-105 transition"
          >
            <h2 className="text-2xl font-semibold text-purple-600 mb-3">
              {service.title}
            </h2>
            <p className="text-gray-700">{service.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

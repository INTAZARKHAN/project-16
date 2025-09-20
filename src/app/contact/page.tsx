export default function Contact() {
  return (
    <section className="max-w-xl mx-auto text-center mt-10">
      <h1 className="text-4xl font-bold text-indigo-700 mb-4">Contact Us</h1>
      <p className="text-gray-700 mb-6">
        Koi question ya feedback ho to neeche form fill karein 😊
      </p>
      <form className="space-y-4 bg-white p-6 rounded-lg shadow-md">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />
        <textarea
          placeholder="Your Message"
          className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
          rows={4}
        />
        <button
          type="submit"
          className="w-full bg-indigo-600 text-white py-3 rounded-lg font-bold hover:bg-indigo-700 shadow-md"
        >
          Send Message
        </button>
      </form>
    </section>
  );
}

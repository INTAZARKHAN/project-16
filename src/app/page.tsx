import Link from "next/link";

export default function Home() {
  return (
    <section className="flex flex-col-reverse md:flex-row items-center gap-10 mt-10">
      {/* Left Text */}
      <div className="md:w-1/2 text-center md:text-left">
        <h1 className="text-5xl font-extrabold mb-6 text-indigo-700 drop-shadow-md">
          Welcome to ShineWeb ✨
        </h1>
        <p className="text-lg text-gray-700 mb-6">
          Best place of modern,fast aur shining websites with  Next.js 15 and TailwindCSS.
        </p>
        <Link
          href="/services"
          className="bg-indigo-600 text-white px-6 py-3 rounded-lg shadow-lg hover:bg-indigo-700"
        >
          Explore Services
        </Link>
      </div>

      {/* Right Image */}
      <div className="md:w-1/3">
        <img
          src="/khan.jpg"
          alt="khan"
          className="rounded-2xl shadow-2xl w-full object-cover border-4 border-indigo-300"
        />
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <main>
      {/* Hero Section */}
      <section className="min-h-screen flex flex-col items-center justify-center bg-gray-900 text-white text-center px-6">
        <h1 className="text-5xl font-bold">Sammunat</h1>
        <p className="mt-4 text-xl max-w-2xl">
          Empowering innovation through scalable and modern web technologies.
        </p>
        <button className="mt-8 px-8 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg text-lg">
          Get Started
        </button>
      </section>

      {/* About Section */}
      <section className="py-20 px-6 text-center">
        <h2 className="text-3xl font-bold">About Sammunat</h2>
        <p className="mt-6 max-w-3xl mx-auto text-gray-600">
          Sammunat is a technology-driven company focused on delivering
          high-quality web solutions. We help businesses scale through
          modern, efficient, and secure digital products.
        </p>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6 bg-gray-100">
        <h2 className="text-3xl font-bold text-center mb-12">
          Our Services
        </h2>
        <div className="grid gap-8 max-w-5xl mx-auto md:grid-cols-3">
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-xl font-semibold">Web Development</h3>
            <p className="mt-3 text-gray-600">
              Building responsive and high-performance web applications
              using modern frameworks.
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-xl font-semibold">Scalable Architecture</h3>
            <p className="mt-3 text-gray-600">
              Designing systems that grow with your business needs.
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-xl font-semibold">Cloud Solutions</h3>
            <p className="mt-3 text-gray-600">
              Leveraging cloud platforms for reliability, speed, and security.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 px-6 text-center">
        <h2 className="text-3xl font-bold">Contact Us</h2>
        <p className="mt-4 text-gray-600 mb-8">
          Have a question or want to work with us? Send a message.
        </p>
        <form className="max-w-xl mx-auto flex flex-col gap-4">
          <input
            type="text"
            placeholder="Your Name"
            className="p-3 border rounded"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="p-3 border rounded"
          />
          <textarea
            placeholder="Your Message"
            className="p-3 border rounded"
            rows="4"
          ></textarea>
          <button className="bg-blue-600 hover:bg-blue-700 text-white p-3 rounded">
            Send Message
          </button>
        </form>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white text-center py-6">
        <p>© 2025 Sammunat LLC. All rights reserved.</p>
      </footer>
    </main>
  );
}

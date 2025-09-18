"use client";

export default function Home() {
  return (
    <div className="font-sans bg-gray-100 text-gray-900">
      {/* Navbar */}
      <header className="bg-red-700 text-white p-6 flex justify-between items-center shadow-md">
        <h1 className="text-2xl font-bold">Sheeza Times</h1>
        <nav className="space-x-6">
          <a href="#" className="hover:text-yellow-300">Home</a>
          <a href="#" className="hover:text-yellow-300">World</a>
          <a href="#" className="hover:text-yellow-300">Technology</a>
          <a href="#" className="hover:text-yellow-300">Lifestyle</a>
          <a href="#" className="hover:text-yellow-300">Contact</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="h-[60vh] flex flex-col justify-center items-center text-center bg-gradient-to-r from-red-600 to-orange-500 text-white px-6">
        <h2 className="text-5xl font-extrabold mb-4">Welcome to Sheeza Times 📰</h2>
        <p className="max-w-2xl text-lg mb-6">
          Stay updated with the latest news, blogs, and insights from around the globe.
        </p>
        <button className="bg-yellow-400 text-black px-8 py-3 rounded-full hover:bg-yellow-300">
          Read Latest Articles
        </button>
      </section>

      {/* Featured News Section */}
      <section className="py-20 px-6 bg-white text-center">
        <h3 className="text-4xl font-bold mb-12 text-red-700">Featured News</h3>
        <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
          <div className="p-6 bg-red-50 rounded-lg shadow hover:shadow-xl transition">
            <h4 className="text-xl font-semibold mb-2">🌍 World News</h4>
            <p>Global updates on politics, economy, and environment.</p>
          </div>
          <div className="p-6 bg-red-50 rounded-lg shadow hover:shadow-xl transition">
            <h4 className="text-xl font-semibold mb-2">💻 Technology</h4>
            <p>Latest trends in AI, software, gadgets, and startups.</p>
          </div>
          <div className="p-6 bg-red-50 rounded-lg shadow hover:shadow-xl transition">
            <h4 className="text-xl font-semibold mb-2">🎭 Lifestyle</h4>
            <p>Health, travel, food, and culture stories that inspire.</p>
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="py-20 px-6 bg-gray-50">
        <h3 className="text-4xl font-bold mb-12 text-center text-red-700">Latest Blogs</h3>
        <div className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto">
          <div className="p-6 bg-white rounded-lg shadow hover:shadow-xl transition text-left">
            <h4 className="text-2xl font-semibold mb-2">The Future of Technology</h4>
            <p className="mb-4">Exploring AI, Web 3.0, and how tech is shaping our tomorrow...</p>
            <a href="#" className="text-red-600 font-semibold hover:underline">Read More →</a>
          </div>
          <div className="p-6 bg-white rounded-lg shadow hover:shadow-xl transition text-left">
            <h4 className="text-2xl font-semibold mb-2">Healthy Lifestyle in 2025</h4>
            <p className="mb-4">Tips on fitness, diet, and mindfulness for a better life...</p>
            <a href="#" className="text-red-600 font-semibold hover:underline">Read More →</a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 px-6 bg-white text-center">
        <h3 className="text-4xl font-bold mb-6 text-red-700">About Sheeza Times</h3>
        <p className="max-w-4xl mx-auto text-lg leading-relaxed">
          <span className="font-bold text-red-600">Sheeza Times</span> is your go-to source for 
          unbiased news, inspiring blogs, and global insights.  
          Our mission is to provide accurate, fast, and engaging content to readers worldwide.
        </p>
      </section>

      {/* Contact Section */}
      <section className="py-20 px-6 bg-red-700 text-white text-center">
        <h3 className="text-4xl font-bold mb-6">Contact Us</h3>
        <p className="max-w-xl mx-auto mb-8">
          Have a story or feedback? Reach out to Sheeza Times today!
        </p>
        <form className="max-w-xl mx-auto">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-3 rounded mb-4 text-black"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full p-3 rounded mb-4 text-black"
          />
          <textarea
            placeholder="Your Message"
            rows={4}
            className="w-full p-3 rounded mb-4 text-black"
          ></textarea>
          <button className="w-full bg-yellow-400 py-3 font-semibold rounded hover:bg-yellow-300 text-black">
            Send Message
          </button>
        </form>
      </section>

      {/* Footer */}
      <footer className="bg-black text-gray-400 py-6 text-center">
        <p>© 2025 Sheeza Times | Powered by Next.js</p>
      </footer>
    </div>
  );
}

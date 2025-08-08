import React from 'react'

function Home() {
  return (
    <>
      <main className="min-h-screen bg-white flex flex-col">
        {/* Navbar */}
        <header className="w-full px-8 py-4 flex justify-between items-center shadow-md">
          <h1 className="text-2xl font-bold text-blue-500">Thunder Unicorn</h1>
          <nav className="space-x-6">
            <a href="#" className="text-gray-600 hover:text-blue-500 transition">Features</a>
            <a href="#" className="text-gray-600 hover:text-blue-500 transition">About</a>
            <a href="#" className="text-gray-600 hover:text-blue-500 transition">Contact</a>
          </nav>
        </header>

        {/* Hero Section */}
        <section className="flex flex-1 flex-col justify-center items-center text-center px-4">
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-800 mb-4">
            Welcome to <span className="text-blue-500">Thunder Unicorn</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-xl mb-8">
            A magical place where innovation meets imagination. Explore the power of speed, design, and collaboration.
          </p>
          <a
            href="#"
            className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold transition"
          >
            Get Started
          </a>
        </section>

        {/* Footer */}
        <footer className="w-full text-center text-gray-400 text-sm py-6 border-t">
          &copy; {new Date().getFullYear()} Thunder Unicorn. All rights reserved.
        </footer>
      </main>
    </>
  )
}

export default Home
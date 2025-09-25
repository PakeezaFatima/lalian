// src/app/page.tsx
import React from "react";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-gray-800">
      {/* Hero Section */}
      <section className="bg-green-600 text-white py-20 px-6 text-center">
        <h1 className="text-5xl font-extrabold mb-4">
          Green Valley School
        </h1>
        <p className="text-xl mb-6">
          Inspiring Excellence, Building Future Leaders
        </p>
        <button className="bg-white text-green-700 font-semibold px-8 py-3 rounded-full shadow hover:bg-gray-100 transition">
          Explore More
        </button>
      </section>

      {/* About Section */}
      <section className="py-16 px-6 md:px-20 text-center">
        <h2 className="text-3xl font-bold mb-6">Who We Are</h2>
        <p className="text-lg max-w-3xl mx-auto leading-relaxed">
          At Green Valley School, we provide a nurturing environment for students
          to learn, grow, and achieve their dreams. Our curriculum blends modern
          education with cultural values, ensuring every student develops both
          academically and personally.
        </p>
      </section>

      {/* Facilities Section */}
      <section className="bg-gray-100 py-16 px-6 md:px-20">
        <h2 className="text-3xl font-bold text-center mb-10">
          Our Facilities
        </h2>
        <div className="grid md:grid-cols-3 gap-8 text-center">
          <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg">
            <h3 className="text-xl font-semibold mb-2">🏫 Modern Classrooms</h3>
            <p>Well-equipped digital classrooms to make learning engaging.</p>
          </div>
          <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg">
            <h3 className="text-xl font-semibold mb-2">📚 Library</h3>
            <p>A wide collection of books and resources for students.</p>
          </div>
          <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg">
            <h3 className="text-xl font-semibold mb-2">⚽ Sports</h3>
            <p>Sports and co-curricular activities for overall development.</p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 px-6 md:px-20 text-center">
        <h2 className="text-3xl font-bold mb-6">Get in Touch</h2>
        <p className="text-lg">📍 Near City Park, Lahore, Pakistan</p>
        <p className="text-lg">📞 +92 321 9876543</p>
        <p className="text-lg">📧 contact@greenvalley.edu.pk</p>
      </section>
    </main>
  );
}

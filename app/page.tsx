import Link from "next/link";
import React from "react";


export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-purple-500 via-indigo-600 to-blue-500 p-6">
      <h1 className="text-5xl font-extrabold text-white mb-4 text-center drop-shadow-lg">
         Welcome to My Webpage
      </h1>
      <p className="text-white mb-10 text-lg text-center drop-shadow-md">
        Select an option below to get started
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-3xl">
        <Link
          href="/"
          className="flex items-center justify-center gap-2 bg-white text-indigo-600 font-bold py-5 rounded-2xl shadow-lg hover:scale-105 hover:bg-indigo-600 hover:text-white transition-transform duration-300"
        >
          🏠 Home
        </Link>
        <br />
        <Link
          href="/login"
          className="flex items-center justify-center gap-2 bg-white text-green-600 font-bold py-5 rounded-2xl shadow-lg hover:scale-105 hover:bg-green-600 hover:text-white transition-transform duration-300"
        >
          📊 Dashboard
        </Link>
        <br />
        <Link
          href="/course/101"
          className="flex items-center justify-center gap-2 bg-white text-purple-600 font-bold py-5 rounded-2xl shadow-lg hover:scale-105 hover:bg-purple-600 hover:text-white transition-transform duration-300"
        >
          📚 Course
        </Link>
        <br />
        <Link
          href="/setting"
          className="flex items-center justify-center gap-2 bg-white text-red-600 font-bold py-5 rounded-2xl shadow-lg hover:scale-105 hover:bg-red-600 hover:text-white transition-transform duration-300"
        >
          ⚙️ Settings
        </Link>
      </div>
    </div>
  );
}


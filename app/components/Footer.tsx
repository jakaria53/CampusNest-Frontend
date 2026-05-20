"use client";

import Link from "next/link";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaGithub,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-gray-950 to-black text-white border-t border-gray-800">
      
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        
        {/* Brand */}
        <div>
          <h2 className="text-3xl font-bold bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">
            Student Portal
          </h2>

          <p className="mt-4 text-gray-400 leading-7 text-sm">
            Modern student management and learning platform built with
            Next.js, React, and Tailwind CSS.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-5">Quick Links</h3>

          <ul className="space-y-3 text-gray-400 text-sm">
            <li>
              <Link
                href="/"
                className="hover:text-indigo-400 transition duration-300"
              >
                Home
              </Link>
            </li>

            <li>
              <Link
                href="/dashboard"
                className="hover:text-indigo-400 transition duration-300"
              >
                Dashboard
              </Link>
            </li>

            <li>
              <Link
                href="/profile"
                className="hover:text-indigo-400 transition duration-300"
              >
                Profile
              </Link>
            </li>

            <li>
              <Link
                href="/login"
                className="hover:text-indigo-400 transition duration-300"
              >
                Login
              </Link>
            </li>
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h3 className="text-lg font-semibold mb-5">Resources</h3>

          <ul className="space-y-3 text-gray-400 text-sm">
            <li>
              <a
                href="#"
                className="hover:text-indigo-400 transition duration-300"
              >
                Documentation
              </a>
            </li>

            <li>
              <a
                href="#"
                className="hover:text-indigo-400 transition duration-300"
              >
                Support Center
              </a>
            </li>

            <li>
              <a
                href="#"
                className="hover:text-indigo-400 transition duration-300"
              >
                Privacy Policy
              </a>
            </li>

            <li>
              <a
                href="#"
                className="hover:text-indigo-400 transition duration-300"
              >
                Terms & Conditions
              </a>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-lg font-semibold mb-5">Contact</h3>

          <div className="space-y-3 text-gray-400 text-sm">
            <p>Dhaka, Bangladesh</p>
            <p>jakaria53@gmail.com</p>
            <p>+880 1234-567890</p>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-4 mt-6">
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-indigo-600 transition duration-300"
            >
              <FaFacebookF />
            </a>

            <a
              href="#"
              className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-sky-500 transition duration-300"
            >
              <FaTwitter />
            </a>

            <a
              href="#"
              className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-pink-500 transition duration-300"
            >
              <FaInstagram />
            </a>

            <a
              href="#"
              className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-blue-700 transition duration-300"
            >
              <FaLinkedinIn />
            </a>

            <a
              href="#"
              className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-gray-600 transition duration-300"
            >
              <FaGithub />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-5 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-500">
          
          <p>
            © {new Date().getFullYear()} Student Portal. All rights reserved.
          </p>

          <p>
            Built with  using Next.js & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
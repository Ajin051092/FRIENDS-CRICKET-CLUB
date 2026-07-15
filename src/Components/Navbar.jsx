import { useState } from "react";
import {
  FaBars,
  FaTimes,
  FaHome,
  FaUsers,
  FaPhone,
  FaImage,
  FaUserPlus,
} from "react-icons/fa";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      {/* Navbar */}
      <nav  className="fixed top-0 left-0 w-full text-white shadow-lg z-50 bg-slate-800">
 
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-5">

          {/* Logo */}
          <img
            src="/eee.png"
            alt="Logo"
            className="w-14 h-14 md:w-20 md:h-20 rounded-full object-cover"
          />

          {/* Title */}
          <div className="text-center">
            <h1 className="text-xl md:text-3xl font-bold tracking-wide">
              FRIENDS CRICKET CLUB
            </h1>

            <div className="flex items-center justify-center gap-4 mt-2">
              <div className="w-12 md:w-28 h-[2px] bg-amber-500"></div>

              <p className="text-amber-400 text-xs md:text-lg uppercase tracking-[4px]">
                Play With Passion
              </p>

              <div className="w-12 md:w-28 h-[2px] bg-amber-500"></div>
            </div>
          </div>

          {/* Menu Button */}
          <button
            onClick={() => setMenuOpen(true)}
            className="bg-amber-400 hover:bg-amber-500 p-4 rounded-xl transition"
          >
            <FaBars className="text-2xl" />
          </button>
        </div>
      </nav>

      {/* Full Screen Menu */}
      {menuOpen && (
        <div
          className="fixed inset-0 bg-cover bg-center z-[100]"
          style={{
            backgroundImage:
              "linear-gradient(#4a9be7eb,rgba(5,15,25,.92)),url('/ground.png')",
          }}
        >
         {/* Close Button */}
<button
  onClick={() => setMenuOpen(false)}
  className="fixed top-6 right-6 z-[999] bg-green-600 hover:bg-green-700 p-3 rounded-full"
>
  <FaTimes className="text-3xl text-white" />
</button>
          {/* Menu */}
          <div className="h-[80vh] flex flex-col justify-center items-center">

            <ul className="w-full max-w-xl">

              <li className="border-b border-gray-700 py-6">
                <a
                  href="/"
                  className="flex items-center justify-center gap-5 text-3xl font-bold hover:text-green-400"
                >
                  <FaHome className="text-green-500" />
                  Home
                </a>
              </li>

              <li className="border-b border-gray-700 py-6">
                <a
                  href="/about"
                  className="flex items-center justify-center gap-5 text-3xl font-bold hover:text-green-400"
                >
                  <FaUsers className="text-green-500" />
                  About
                </a>
              </li>

              <li className="border-b border-gray-700 py-6">
                <a
                  href="/team"
                  className="flex items-center justify-center gap-5 text-3xl font-bold hover:text-green-400"
                >
                  <FaUsers className="text-green-500" />
                  Team
                </a>
              </li>

              <li className="border-b border-gray-700 py-6">
                <a
                  href="/gallery"
                  className="flex items-center justify-center gap-5 text-3xl font-bold hover:text-green-400"
                >
                  <FaImage className="text-green-500" />
                  Gallery
                </a>
              </li>

              <li className="py-6">
                <a
                  href="/contact"
                  className="flex items-center justify-center gap-5 text-3xl font-bold hover:text-green-400"
                >
                  <FaPhone className="text-green-500" />
                  Contact
                </a>
              </li>

            </ul>

            {/* Join Button */}
            <button className="mt-12 flex items-center gap-4 bg-green-600 hover:bg-green-700 px-14 py-5 rounded-xl text-3xl font-bold shadow-xl transition">
              <FaUserPlus />
              JOIN NOW
            </button>

            <div className="mt-10 flex items-center gap-4 text-green-400 uppercase tracking-[5px]">
              <div className="w-20 h-[2px] bg-green-500"></div>
              Together We Win
              <div className="w-20 h-[2px] bg-green-500"></div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
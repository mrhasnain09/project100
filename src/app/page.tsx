"use client";
import React, { useState } from "react";

const ZooHomePage: React.FC = () => {
  const [page, setPage] = useState<"home" | "about" | "contact">("home");

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-400 via-yellow-300 to-orange-500 text-white flex flex-col">

      {/* Header */}
      <header className="flex justify-end gap-6 py-6 px-8 bg-black/40 shadow-md w-full fixed top-0 z-50 backdrop-blur-sm">
        <button
          className={`px-5 py-2 rounded-lg font-semibold hover:bg-white/20 transition ${
            page === "home" ? "bg-white/20" : ""
          }`}
          onClick={() => setPage("home")}
        >
          Home
        </button>
        <button
          className={`px-5 py-2 rounded-lg font-semibold hover:bg-white/20 transition ${
            page === "about" ? "bg-white/20" : ""
          }`}
          onClick={() => setPage("about")}
        >
          About
        </button>
        <button
          className={`px-5 py-2 rounded-lg font-semibold hover:bg-white/20 transition ${
            page === "contact" ? "bg-white/20" : ""
          }`}
          onClick={() => setPage("contact")}
        >
          Contact
        </button>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 pt-32 space-y-12 text-center">

        {/* Home Section */}
        {page === "home" && (
          <div className="space-y-6 max-w-3xl">
            <h1 className="text-6xl md:text-7xl font-bold animate-bounce">
              Welcome to ZooWorld
            </h1>
            <p className="text-lg md:text-xl animate-fadeIn">
              Explore the amazing world of animals, learn about their habitats, and enjoy the fun-filled experience with your family and friends.
            </p>
            <button className="mt-4 bg-white text-green-600 font-bold px-8 py-3 rounded-full shadow-lg hover:bg-green-100 transition duration-300 animate-pulse">
              Visit Now
            </button>
          </div>
        )}

        {/* About Section */}
        {page === "about" && (
          <div className="space-y-6 max-w-3xl">
            <h1 className="text-5xl md:text-6xl font-bold animate-bounce">
              About ZooWorld
            </h1>
            <p className="text-lg md:text-xl animate-fadeIn">
              ZooWorld is a virtual experience for all animal lovers!  
              Learn interesting facts, see stunning visuals, and discover the wild side of nature safely from your home.
            </p>
          </div>
        )}

        {/* Contact Section */}
        {page === "contact" && (
          <div className="space-y-6 max-w-3xl">
            <h1 className="text-5xl md:text-6xl font-bold animate-bounce">
              Contact Us
            </h1>
            <p className="text-lg md:text-xl animate-fadeIn">
              Questions, suggestions, or feedback? Reach out to us!
            </p>
            <p className="text-lg md:text-xl animate-fadeIn">
              <strong>Email:</strong> info@zooworld.com
            </p>
            <p className="text-lg md:text-xl animate-fadeIn">
              <strong>Phone:</strong> +92 300 9876543
            </p>
            <button className="mt-4 bg-white text-green-600 font-bold px-8 py-3 rounded-full shadow-lg hover:bg-green-100 transition duration-300 animate-pulse">
              Contact Now
            </button>
          </div>
        )}

      </main>
    </div>
  );
};

export default ZooHomePage;

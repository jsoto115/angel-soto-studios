"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export default function Home() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <main className="bg-black text-white">
      {/* ================= HERO ================= */}
      <section
        id="home"
        className="min-h-screen flex flex-col items-center justify-center text-center px-6"
      >
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-5xl md:text-6xl font-light tracking-wide"
        >
          Angel Soto Studios
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 }}
          className="mt-6 text-lg text-gray-400 max-w-xl"
        >
          Cinematic photography capturing moments, stories, and legacy.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut", delay: 0.4 }}
          className="mt-10 flex gap-6"
        >
          <a
            href="#gallery"
            className="px-6 py-3 border border-white/30 hover:border-white transition tracking-wide"
          >
            Gallery / Moments
          </a>

          <a
            href="#contact"
            className="px-6 py-3 bg-white text-black hover:bg-gray-200 transition tracking-wide"
          >
            Contact
          </a>
        </motion.div>
      </section>

      {/* ================= GALLERY ================= */}
      <section id="gallery" className="min-h-screen px-6 py-24">
        <h2 className="text-4xl font-light tracking-wide text-center mb-16">
          Moments
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {[
            { title: "Weddings", image: "/images/wedding.jpg" },
            { title: "Quinceañeras", image: "/images/quince.jpg" },
            { title: "Graduations", image: "/images/graduation.jpg" },
            { title: "Portraits", image: "/images/portrait.jpg" },
            { title: "Couples", image: "/images/couples.jpg" },
            { title: "Special Moments", image: "/images/moments.jpg" },
          ].map((item, index) => (
            <div
              key={index}
              className="group relative overflow-hidden cursor-pointer"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-72 object-cover transform group-hover:scale-105 transition duration-700"
              />

              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition duration-700 flex items-center justify-center">
                <span className="text-xl tracking-wide">{item.title}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================= CONTACT ================= */}
      <section id="contact" className="min-h-screen px-6 py-24">
        <h2 className="text-4xl font-light tracking-wide text-center mb-12">
          Contact
        </h2>

        {!submitted ? (
          <form
            onSubmit={async (e) => {
              e.preventDefault();

              const form = e.currentTarget;
              const data = new FormData(form);

              const response = await fetch(
                "https://formspree.io/f/mnjqerwl",
                {
                  method: "POST",
                  body: data,
                  headers: {
                    Accept: "application/json",
                  },
                }
              );

              if (response.ok) {
                setSubmitted(true);
                form.reset();
              }
            }}
            className="max-w-xl mx-auto space-y-6"
          >
            <input
              type="text"
              name="name"
              placeholder="Name"
              required
              className="w-full bg-transparent border-b border-white/30 py-3 outline-none focus:border-white transition"
            />

            <input
              type="email"
              name="email"
              placeholder="Email"
              required
              className="w-full bg-transparent border-b border-white/30 py-3 outline-none focus:border-white transition"
            />

            <textarea
              name="message"
              placeholder="Tell us about your event"
              rows={4}
              required
              className="w-full bg-transparent border-b border-white/30 py-3 outline-none focus:border-white transition resize-none"
            />

            <button
              type="submit"
              className="w-full py-3 bg-white text-black tracking-wide hover:bg-gray-200 transition"
            >
              Send Message
            </button>
          </form>
        ) : (
          <div className="text-center space-y-6">
            <p className="text-xl text-gray-300">
              Message sent successfully.
            </p>

            <a
              href="#home"
              className="inline-block px-6 py-3 border border-white/30 hover:border-white transition tracking-wide"
              onClick={() => setSubmitted(false)}
            >
              Back to Home
            </a>
          </div>
        )}
      </section>
    </main>
  );
}

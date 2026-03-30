"use client";

import { useState } from "react";

export default function HelmetLandingPage() {
  const [showVideo, setShowVideo] = useState(false);

  return (
    <>
      {/* HERO SECTION */}
      <div
        className="relative min-h-screen bg-cover bg-center bg-no-repeat text-white flex flex-col items-center justify-center"
        style={{ backgroundImage: "url('/helmet.png')" }}
      >
        {/* overlay */}
        <div className="absolute inset-0 bg-black/20"></div>

        {/* optional hero image */}
        <img
          src="/helmet.png"
          className="w-full max-w-none object-cover"
          alt="ARC foldable helmet concept"
        />

        {/* content */}
        <div className="relative z-10 w-full max-w-6xl mx-auto text-center px-6">
          <h1 className="mt-6 text-4xl md:text-6xl font-bold max-w-3xl mx-auto text-white">
            ARC — the helmet that disappears when you park.
          </h1>

          <p className="mt-6 text-lg max-w-xl mx-auto text-white/90">
            A foldable, minimalist bike helmet designed for urban riders who
            don’t want to carry bulky gear.
          </p>

          <p className="mt-3 text-sm max-w-xl mx-auto text-white/70">
            No more carrying a bulky helmet into cafés, offices, or nights out.
          </p>

          <p className="mt-4 text-sm max-w-xl mx-auto text-white/60">
            Conceived after a random idea in the park last week — designed,
            visualised, and brought to life with AI.
          </p>

          <div className="mt-12 flex gap-4 justify-center">
            <button className="bg-white text-black px-6 py-3 rounded-xl font-medium shadow-lg hover:scale-105 transition">
              Join the waitlist
            </button>

            <button
              onClick={() => setShowVideo(true)}
              className="border border-white text-white px-6 py-3 rounded-xl hover:bg-white hover:text-black transition"
            >
              See how it works
            </button>
          </div>

          <div className="mt-16 flex gap-10 justify-center text-center">
            <div>
              <p className="text-2xl font-bold">1</p>
              <p className="text-sm text-white/70">Store</p>
            </div>
            <div>
              <p className="text-2xl font-bold">2</p>
              <p className="text-sm text-white/70">Unfold</p>
            </div>
            <div>
              <p className="text-2xl font-bold">3</p>
              <p className="text-sm text-white/70">Ride</p>
            </div>
          </div>
        </div>
      </div>

      {/* VIDEO MODAL */}
      {showVideo && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="relative w-full max-w-4xl px-4">
            <button
              onClick={() => setShowVideo(false)}
              className="absolute -top-12 right-4 text-white text-3xl opacity-80 hover:opacity-100"
            >
              ✕
            </button>

            <video autoPlay controls className="w-full rounded-2xl shadow-2xl">
              <source src="/helmet.mp4" type="video/mp4" />
            </video>
          </div>
        </div>
      )}

      {/* FEATURES SECTION */}
      <div className="bg-stone-100 text-stone-900 px-6 py-24">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div>
            <h3 className="text-lg font-semibold">Compact</h3>
            <p className="mt-2 text-sm text-stone-500">
              Collapses into a minimal form you can attach to your bike.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold">Instant</h3>
            <p className="mt-2 text-sm text-stone-500">
              Expands in seconds with a simple mechanical motion.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold">Designed</h3>
            <p className="mt-2 text-sm text-stone-500">
              Clean, minimalist design that fits seamlessly into urban life.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
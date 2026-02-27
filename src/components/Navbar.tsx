"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const sufiLetters = "SufiSound".split("");

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out ${
        scrolled
          ? "bg-black/80 backdrop-blur-xl border-b border-amber-400/10 py-3"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-center">
        <Link href="/" className="group relative flex items-center gap-3">
          {/* Animated Icon */}
          <div className="relative w-10 h-10 flex items-center justify-center">
            <div className="absolute inset-0 rounded-full border border-amber-400/40 icon-spin" />
            <div className="absolute inset-1 rounded-full bg-amber-400/10 icon-pulse" />
            <div className="w-2 h-2 rounded-full bg-amber-400 icon-pulse-fast" />
          </div>

          {/* Letter-by-letter animated logo */}
          <div className="flex items-baseline">
            {sufiLetters.map((letter, i) => (
              <span
                key={i}
                className={`text-3xl font-bold inline-block letter-animate mx-[2px] ${
                  i < 4 ? "text-white" : "text-amber-400"
                }`}
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                {letter}
              </span>
            ))}
          </div>

          {/* Hover underline effect */}
          <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 h-[1px] w-0 bg-gradient-to-r from-transparent via-amber-400 to-transparent group-hover:w-full transition-all duration-700 ease-in-out" />
        </Link>
      </div>
    </nav>
  );
}

"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Github, Linkedin, Youtube, ArrowRight } from "lucide-react";
import { Typewriter } from "./typewriter";

const socialLinks = [
  {
    href: "https://github.com/khadim4k",
    icon: Github,
    label: "GitHub",
  },
  {
    href: "https://www.linkedin.com/in/khadim-gu%C3%A8ye-93274b364/",
    icon: Linkedin,
    label: "LinkedIn",
  },
  {
    href: "https://youtube.com/@777snboy?si=fz_lh1BvQ6GeZNQ8",
    icon: Youtube,
    label: "YouTube",
  },
];

export function HeroSection() {
  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col items-center justify-center px-4 pt-24 pb-16"
    >
      {/* Profile Image with Float Animation */}
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="mb-6"
      >
        <div className="relative w-64 h-64 sm:w-72 sm:h-72">
          <Image
            src="/kg.png"
            alt="Photo de profil de Khadim Gueye, developpeur full-stack"
            fill
            className="object-cover rounded-xl"
            priority
          />
        </div>
      </motion.div>

      {/* Typewriter Name */}
      <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-4">
        <Typewriter text="Je suis Khadim Gueye" />
      </h1>

      {/* Title */}
      <p className="text-lg sm:text-xl font-semibold text-center mb-8">
        Developpeur Full-Stack
      </p>

      {/* CV Button */}
      <motion.a
        href="/Cv.khadim.pdf.pdf"
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="group relative inline-flex items-center gap-2 px-6 py-3 bg-[var(--primary-light)] text-black font-medium rounded-lg overflow-hidden transition-all duration-300 mb-10"
      >
        <span className="relative z-10 flex items-center gap-2 group-hover:text-white transition-colors duration-300">
          <ArrowRight size={20} />
          Voir mon CV
        </span>
        <div className="absolute inset-0 bg-[var(--primary-dark)] transform -skew-x-12 -translate-x-full group-hover:translate-x-0 transition-transform duration-300" />
      </motion.a>

      {/* Social Links */}
      <div className="flex items-center gap-6">
        {socialLinks.map((social) => (
          <motion.a
            key={social.label}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={social.label}
            whileHover={{ scale: 1.15 }}
            className="text-[var(--primary)] hover:text-white transition-colors duration-300"
          >
            <social.icon size={32} />
          </motion.a>
        ))}
      </div>
    </section>
  );
}

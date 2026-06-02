"use client";

import { RevealOnScroll } from "./reveal-on-scroll";
import { User } from "lucide-react";

const testimonials = [
  {
    text: "Khadim a une excellente maitrise du design responsive. Le portfolio s'adapte parfaitement a tous les appareils, ce qui temoigne de sa rigueur technique.",
  },
  {
    text: "Un design sobre et efficace qui va droit au but. J'apprecie particulierement les animations discretes qui ameliorent l'experience sans distraire.",
  },
  {
    text: "Le parcours de Khadim est atypique et inspirant. Sa passion pour le code transparait dans la qualite de ses projets. Un profil prometteur !",
  },
];

export function TestimonialsSection() {
  return (
    <section id="commentaires" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <RevealOnScroll>
          <h2 className="text-2xl sm:text-3xl font-bold text-[var(--primary)] text-center mb-12">
            Commentaires recus
          </h2>
        </RevealOnScroll>

        <div className="flex flex-col md:flex-row flex-wrap justify-center gap-10">
          {testimonials.map((testimonial, index) => (
            <RevealOnScroll key={index} delay={index * 0.1}>
              <div className="relative bg-[var(--card)] border-2 border-[var(--primary)] rounded-2xl w-full md:w-72 p-6 pt-12 shadow-[0_0_12px_var(--primary)] text-left">
                {/* Profile Picture */}
                <div className="absolute -top-8 left-6 w-16 h-16 bg-white rounded-full border-4 border-[var(--primary)] flex items-center justify-center">
                  <User size={32} className="text-[var(--primary)]" />
                </div>

                <p className="text-lg italic text-white">
                  &laquo; {testimonial.text} &raquo;
                </p>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}

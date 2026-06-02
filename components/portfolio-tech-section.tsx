"use client";

import { RevealOnScroll } from "./reveal-on-scroll";
import {
  Code,
  Palette,
  FileCode,
  Github,
  Layers,
} from "lucide-react";
import { motion } from "framer-motion";

const portfolioTech = [
  { name: "HTML5", icon: Code },
  { name: "CSS3", icon: Palette },
  { name: "JavaScript", icon: FileCode },
  { name: "Bootstrap", icon: Layers },
  { name: "Boxicons", icon: Layers },
  { name: "GitHub", icon: Github },
];

export function PortfolioTechSection() {
  return (
    <section id="portfolio-tech" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <RevealOnScroll>
          <h2 className="text-2xl sm:text-3xl font-bold text-[var(--primary)] text-center mb-4">
            Realisation du Portfolio
          </h2>
          <p className="text-center text-[var(--muted-foreground)] mb-10">
            Ce portfolio a ete construit avec soin en utilisant les langages et
            outils suivants :
          </p>
        </RevealOnScroll>

        <div className="flex flex-wrap justify-center gap-6">
          {portfolioTech.map((tech, index) => (
            <RevealOnScroll key={tech.name} delay={index * 0.05}>
              <motion.div
                whileHover={{ scale: 1.1 }}
                className="w-28 h-28 bg-[var(--card)] border-2 border-[var(--primary)] rounded-xl flex flex-col items-center justify-center gap-2 shadow-[0_0_10px_var(--primary)] cursor-default"
              >
                <tech.icon size={40} className="text-[var(--primary)]" />
                <span className="text-sm font-semibold text-center px-1">
                  {tech.name}
                </span>
              </motion.div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { RevealOnScroll } from "./reveal-on-scroll";
import {
  Github,
  Infinity,
  Code,
  Palette,
  Terminal,
  Database,
  FileCode,
  Settings,
  Figma,
  Server,
} from "lucide-react";

const skills = [
  { name: "GitHub", icon: Github },
  { name: "InfinityFree", icon: Infinity },
  { name: "HTML", icon: Code },
  { name: "CSS", icon: Palette },
  { name: "JavaScript", icon: FileCode },
  { name: "Java", icon: FileCode },
  { name: "Linux", icon: Terminal },
  { name: "Kali Linux", icon: Terminal },
  { name: "PHP", icon: Server },
  { name: "MySQL", icon: Database },
  { name: "Python", icon: FileCode },
  { name: "VS Code", icon: Code },
  { name: "Figma", icon: Figma },
  { name: "PowerAMC", icon: Settings },
];

export function SkillsSection() {
  return (
    <section id="competences" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <RevealOnScroll>
          <h2 className="text-2xl sm:text-3xl font-bold text-[var(--primary)] text-center mb-12">
            Competences
          </h2>
        </RevealOnScroll>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 justify-items-center">
          {skills.map((skill, index) => (
            <RevealOnScroll key={skill.name} delay={index * 0.05}>
              <motion.div
                whileHover={{ scale: 1.1 }}
                className="w-28 h-28 bg-[var(--card)] border-2 border-[var(--primary)] rounded-xl flex flex-col items-center justify-center gap-2 shadow-[0_0_10px_var(--primary)] cursor-default"
              >
                <skill.icon size={40} className="text-[var(--primary)]" />
                <span className="text-sm font-semibold text-center px-1">
                  {skill.name}
                </span>
              </motion.div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}

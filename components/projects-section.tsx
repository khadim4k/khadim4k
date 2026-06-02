"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { RevealOnScroll } from "./reveal-on-scroll";
import { ExternalLink } from "lucide-react";

const projects = [
  {
    title: "Etude des besoins et activites",
    description:
      "Ce projet a pour objectif de mieux comprendre les besoins des particuliers, entrepreneurs, etudiants et responsables d'etablissements. A travers un formulaire simple et rapide (2-3 minutes), je collecte des informations essentielles qui permettront de concevoir des solutions pratiques et adaptees au quotidien de chacun.",
    image: "/etude.png",
    link: "https://docs.google.com/forms/d/e/1FAIpQLSdBsUF08gWEkPL3ymHEju2ZS2cytbLLT2eSBjM277-yXOWURA/viewform?usp=dialog",
    tags: ["particuliers", "entrepreneurs", "etudiants"],
  },
  {
    title: "ComConnect - Agence Digitale",
    description:
      "Un projet d'agence digitale fictive, ComConnect, cree pour demontrer une maitrise etendue des technologies web modernes. Ce site vitrine, developpe avec Next.js et React, met en avant un design professionnel et une experience utilisateur fluide.",
    image: "/commconnect.png",
    link: "https://comconnect.vercel.app",
    tags: ["Next.js", "React"],
  },
  {
    title: "Site de QCM (ESTM)",
    description:
      "Projet fil rouge developpe en PHP avec une base de donnees MySQL. Ce site de QCM interactif est concu pour les etudiants de l'ESTM, facilitant leurs revisions et le suivi de leurs progres. Le site inclut un mode visiteur pour tester les fonctionnalites.",
    image: "/qcm.png",
    link: "https://qcm-sn.ct.ws/index.php",
    tags: ["PHP", "MySQL"],
  },
  {
    title: "Generateur de Code Couleur",
    description:
      "Un outil simple et fun developpe en HTML, CSS et JavaScript. Il genere aleatoirement des codes couleurs hexadecimaux et permet de les copier instantanement dans le presse-papiers. Parfait pour trouver l'inspiration rapidement.",
    image: "/codecol.png",
    link: "/code_couleur.html",
    tags: ["HTML", "CSS", "JavaScript"],
  },
  {
    title: "Formulaire JavaScript",
    description:
      "Ce formulaire de candidature dynamique, code en HTML, CSS et JavaScript, integre une validation des champs cote client. Il est inspire du processus de recrutement du Port Autonome de Dakar, offrant une experience utilisateur fluide et interactive.",
    image: "/frs.png",
    link: "/formulaire_javascript.html",
    tags: ["HTML", "CSS", "JavaScript"],
  },
  {
    title: "Site Vitrine Pressing",
    description:
      "Une page de presentation pour un service de pressing, realisee avec HTML et CSS et Javascript. Ce projet met l'accent sur un design epure et un message motivant, liant le service de pressing au concept de developpement personnel.",
    image: "/pressing.png",
    link: "/site_pressing.html",
    tags: ["HTML", "CSS", "JavaScript"],
  },
];

export function ProjectsSection() {
  return (
    <section id="projets" className="py-20 px-4">
      <div className="max-w-3xl mx-auto">
        <RevealOnScroll>
          <h2 className="text-2xl sm:text-3xl font-bold text-[var(--primary)] text-center mb-12">
            Mes projets
          </h2>
        </RevealOnScroll>

        <div className="flex flex-col gap-10">
          {projects.map((project, index) => (
            <RevealOnScroll key={project.title} delay={index * 0.1}>
              <motion.div
                whileHover={{ y: -5, scale: 1.02 }}
                className="bg-[var(--card)] border-2 border-[var(--primary)] rounded-2xl p-6 shadow-[0_0_12px_var(--primary)] transition-shadow hover:shadow-[0_0_18px_var(--primary)]"
              >
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block mb-5"
                >
                  <motion.div
                    whileHover={{ scale: 1.03 }}
                    className="relative w-full aspect-video rounded-lg overflow-hidden border-2 border-[var(--primary)]"
                  >
                    <Image
                      src={project.image}
                      alt={`Apercu du projet ${project.title}`}
                      fill
                      className="object-cover"
                    />
                  </motion.div>
                </a>

                <h3 className="text-xl font-bold text-[var(--primary)] mb-3">
                  {project.title}
                </h3>

                <p className="text-[var(--muted-foreground)] text-sm leading-relaxed mb-4 text-left">
                  {project.description.split(" ").map((word, i) => {
                    const isTag = project.tags.some(
                      (tag) => tag.toLowerCase() === word.toLowerCase()
                    );
                    return isTag ? (
                      <span
                        key={i}
                        className="text-[var(--primary)] font-bold bg-[var(--primary)]/10 px-1 rounded"
                      >
                        {word}{" "}
                      </span>
                    ) : (
                      <span key={i}>{word} </span>
                    );
                  })}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-bold text-[var(--primary)] bg-[var(--primary)]/10 px-2 py-1 rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[var(--primary)] text-black font-medium rounded-lg hover:bg-[var(--primary-light)] transition-all duration-300 hover:-translate-y-0.5"
                >
                  Voir le projet
                  <ExternalLink size={16} />
                </a>
              </motion.div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}

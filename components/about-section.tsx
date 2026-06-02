"use client";

import { RevealOnScroll } from "./reveal-on-scroll";

export function AboutSection() {
  return (
    <section id="a-propos" className="py-20 px-4">
      <div className="max-w-3xl mx-auto">
        <RevealOnScroll>
          <h2 className="text-2xl sm:text-3xl font-bold text-[var(--primary)] text-center mb-10">
            A propos de moi
          </h2>
        </RevealOnScroll>

        <RevealOnScroll delay={0.1}>
          <div className="text-center text-[#e0dddd] leading-relaxed space-y-4">
            <p>Bienvenue dans mon portfolio,</p>
            <p>
              Depuis tout petit, passionne par tout ce qui est technologie, je
              me suis d&apos;abord oriente en{" "}
              <span className="text-[var(--primary)] font-bold">
                chimie &quot;(Serie F6)&quot;
              </span>
              , au{" "}
              <span className="text-[var(--primary)] font-bold">
                Lycee technique d&apos;industrie Maurice Delafosse de Dakar
              </span>
              .
            </p>
            <p>Nous etions seulement 16 dans cette filiere.</p>
            <p>
              On y faisait de la chimie generale, chimie minerale, chimie
              organique et beaucoup de mathematiques. Pas d&apos;histoire-geographie,
              uniquement des matieres techniques.
            </p>
            <p>
              Mais au final, je me suis rendu compte que l&apos;informatique,
              c&apos;etait fait pour moi. Je ne regrette pas du tout de m&apos;etre lance
              dans ce domaine : aujourd&apos;hui, je me retrouve a 100%.
            </p>
            <p>
              Ce que j&apos;aime, c&apos;est creer. Etre audacieux, inventif, logique et
              rigoureux.
            </p>
            <p>
              Je maitrise les bases comme{" "}
              <span className="text-[var(--primary)] font-bold">HTML</span>,{" "}
              <span className="text-[var(--primary)] font-bold">CSS</span>,{" "}
              <span className="text-[var(--primary)] font-bold">Javascript</span>
              , et{" "}
              <span className="text-[var(--primary)] font-bold">PHP</span>.
            </p>
            <p>
              Par exemple, j&apos;ai concu un formulaire de recrutement entierement
              en JavaScript en m&apos;inspirant de celui du Port Autonome de Dakar
              pour les candidatures spontanees.
            </p>
            <p className="font-semibold">
              Je vous laisse voir par vous-meme.
            </p>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}

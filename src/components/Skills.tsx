import React from 'react';

import htmlIcon from '../assets/html.svg';
import cssIcon from '../assets/css.svg';
import jsIcon from '../assets/javascript.svg';
import reactIcon from '../assets/react.svg';
import tsIcon from '../assets/typescript.svg';
import tailwindIcon from '../assets/tailwindcss.svg';
import nodeIcon from '../assets/node-js.svg';
import pythonIcon from '../assets/python.svg';

interface Skill {
  id: number;
  title: string;
  icon: string;
}

const skillsData: Skill[] = [
  { id: 1, title: 'HTML5', icon: htmlIcon },
  { id: 2, title: 'CSS', icon: cssIcon },
  { id: 3, title: 'JavaScript', icon: jsIcon },
  { id: 4, title: 'React', icon: reactIcon },
  { id: 5, title: 'TypeScript', icon: tsIcon },
  { id: 6, title: 'Tailwind CSS', icon: tailwindIcon },
  { id: 7, title: 'Node.js', icon: nodeIcon },
  { id: 8, title: 'Python', icon: pythonIcon },
];

export const Skills: React.FC = () => {
  const skillCards = (isDuplicate = false) =>
    skillsData.map((skill) => (
      <article
        key={`${isDuplicate ? 'duplicate-' : ''}${skill.id}`}
        aria-hidden={isDuplicate}
        className="group flex h-24 w-56 shrink-0 items-center justify-center gap-3 px-5 transition-transform duration-300 hover:-translate-y-1 sm:w-64 md:h-28 md:w-72"
      >
        <img
          src={skill.icon}
          alt=""
          className="h-9 w-9 shrink-0 object-contain drop-shadow-[0_0_10px_rgba(78,225,160,0.2)] transition-transform duration-300 group-hover:scale-110 md:h-10 md:w-10"
        />

        <h2 className="truncate text-2xl font-bold tracking-tight text-white transition-colors duration-300 group-hover:text-[#4EE1A0] md:text-3xl">
          {skill.title}
        </h2>
      </article>
    ));

  return (
    <section className="relative w-full overflow-hidden border-y border-white/20 py-8 md:py-10">
      <style>{`
        @keyframes skills-marquee {
          from { transform: translateX(-50%); }
          to { transform: translateX(0); }
        }

        .skills-marquee-track {
          animation: skills-marquee 45s linear infinite;
          will-change: transform;
        }

        .skills-marquee:hover .skills-marquee-track {
          animation-play-state: paused;
        }

        @media (prefers-reduced-motion: reduce) {
          .skills-marquee-track {
            animation: none;
            transform: none;
          }
        }
      `}</style>

      <div className="skills-marquee overflow-hidden">
        <div className="skills-marquee-track flex w-max gap-4">
          <div className="flex shrink-0 gap-4">{skillCards()}</div>
          <div className="flex shrink-0 gap-4" aria-hidden="true">
            {skillCards(true)}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
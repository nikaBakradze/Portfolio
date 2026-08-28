import React from 'react';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';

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
  experience: string;
  icon: string;
}

const skillsData: Skill[] = [
  { id: 1, title: 'HTML5', experience: '1 Year Experience', icon: htmlIcon },
  { id: 2, title: 'CSS', experience: '1 Year Experience', icon: cssIcon },
  { id: 3, title: 'Javascript', experience: '1 Year Experience', icon: jsIcon },
  { id: 4, title: 'React', experience: '6 months Experience', icon: reactIcon },
  { id: 5, title: 'TypeScript', experience: '5 months Experience', icon: tsIcon },
  { id: 6, title: 'Tailwind CSS', experience: '1 year Experience', icon: tailwindIcon },
  { id: 7, title: 'Node.js', experience: 'Learning', icon: nodeIcon },
  { id: 8, title: 'Python', experience: '1+ year', icon: pythonIcon },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40, scale: 0.9, rotateX: -15 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    rotateX: 0,
    transition: {
      type: 'spring' as const,
      stiffness: 120,
      damping: 12,
    },
  },
};

export const Skills: React.FC = () => {
  return (
    <section className="relative w-full max-w-277.5 mx-auto px-4 py-12 md:py-18 border-t border-white/40 border-b border-white/20 overflow-hidden">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.2 }}
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-y-10 sm:gap-y-12 gap-x-8 text-center sm:text-left relative z-10"
      >
        {skillsData.map((skill) => (
          <motion.div
            key={skill.id}
            variants={cardVariants}
            whileHover={{ 
              scale: 1.05, 
              y: -8,
              transition: { type: 'spring' as const, stiffness: 300, damping: 15 }
            }}
            className="flex flex-col gap-2 items-center sm:items-start p-3 rounded-2xl bg-white/0 hover:bg-white/5 transition-colors cursor-pointer group"
          >
            <div className="flex items-center gap-3">
              <motion.img
                src={skill.icon}
                alt={skill.title}
                className="w-8 h-8 md:w-10 md:h-10 object-contain drop-shadow-[0_0_8px_rgba(78,225,160,0.3)]"
                whileHover={{ rotate: 360, scale: 1.2 }}
                transition={{ duration: 0.6, ease: 'easeInOut' }}
              />
              <h2 className="text-3xl sm:text-4xl md:text-[40px] font-bold text-white tracking-tight leading-tight group-hover:text-[#4EE1A0] transition-colors">
                {skill.title}
              </h2>
            </div>

            <p className="text-[#D9D9D9] text-[16px] md:text-[18px] font-medium leading-relaxed">
              {skill.experience}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Skills;
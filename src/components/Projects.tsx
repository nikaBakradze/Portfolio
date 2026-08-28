import React from 'react';
import { motion, Variants } from 'framer-motion';
import bakeryImg from '../assets/bakery landing page.png';
import scootImg from '../assets/scoot multipage website.png';
import entertainmentImg from '../assets/entertainment web app.png';
import planetsImg from '../assets/the planets.png';
import weatherImg from '../assets/weather website.png';
import rockstarImg from '../assets/rockstar games.png';

interface Project {
  id: number;
  title: string;
  technologies: string[];
  imageUrl: string;
  projectUrl: string;
  codeUrl: string;
}

const projectsData: Project[] = [
  {
    id: 1,
    title: 'BAKERY LANDING PAGE',
    technologies: ['REACT', 'TYPESCRIPT', 'TAILWIND', 'FRAMER MOTION'],
    imageUrl: bakeryImg,
    projectUrl: 'https://bakery-landing-page-tawny.vercel.app/',
    codeUrl: 'https://github.com/nikaBakradze/Bakery-landing-page',
  },
  {
    id: 2,
    title: 'SCOOT MULTIPAGE WEBSITE',
    technologies: ['React', 'Typescript', 'TailwindCSS', 'Framer motion'],
    imageUrl: scootImg,
    projectUrl: 'https://scoot-multipage-website-xy21.vercel.app/',
    codeUrl: 'https://github.com/nikaBakradze/Scoot-Multipage-Website',
  },
  {
    id: 3,
    title: 'ENTERTAINMENT WEB APP',
    technologies: ['REACT', 'TYPESCRIPT', 'TAILWIND', 'NODE.JS'],
    imageUrl: entertainmentImg,
    projectUrl: 'https://entertainment-web-app-wheat.vercel.app/',
    codeUrl: 'https://github.com/nikaBakradze/entertainment-web-app',
  },
  {
    id: 4,
    title: 'THE PLANETS',
    technologies: ['REACT', 'TYPESCRIPT', 'TAILWIND'],
    imageUrl: planetsImg,
    projectUrl: 'https://the-planets-one-orcin.vercel.app/',
    codeUrl: 'https://github.com/nikaBakradze/The-Planets',
  },
  {
    id: 5,
    title: 'WEATHER WEBSITE',
    technologies: ['REACT', 'TYPESCRIPT', 'TAILWIND', 'API'],
    imageUrl: weatherImg,
    projectUrl: 'https://weather-website-nine-ashen.vercel.app/',
    codeUrl: 'https://github.com/nikaBakradze/weather-website',
  },
  {
    id: 6,
    title: 'ROCKSTAR GAMES',
    technologies: ['REACT', 'TYPESCRIPT', 'TAILWIND', 'FRAMER MOTION'],
    imageUrl: rockstarImg,
    projectUrl: 'https://rockstar-games-landing-page-cyan.vercel.app/',
    codeUrl: 'https://github.com/nikaBakradze/Rockstar-Games-Landing-Page',
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 50, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: 'spring',
      stiffness: 100,
      damping: 14,
    },
  },
};

export const Projects: React.FC = () => {
  return (
    <section id="projects" className="w-full max-w-277.5 mx-auto px-4 py-16 md:py-24">
      {/* ჰედერი */}
      <div className="flex items-center justify-between mb-10 md:mb-20 overflow-hidden">
        <motion.h2
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="text-5xl md:text-8xl font-bold text-white tracking-tight"
        >
          Projects
        </motion.h2>

        <motion.a
          href="#contact"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          whileHover={{ scale: 1.05, color: '#4EE1A0' }}
          whileTap={{ scale: 0.95 }}
          className="text-[16px] font-bold tracking-[2.29px] text-white transition-colors uppercase border-b-2 border-[#4EE1A0] pb-2"
        >
          CONTACT ME
        </motion.a>
      </div>

      {/* პროექტების ბადე */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.15 }}
        className="grid grid-cols-1 md:grid-cols-2 gap-y-8 md:gap-y-16 gap-x-8"
      >
        {projectsData.map((project) => (
          <motion.div
            key={project.id}
            variants={cardVariants}
            whileTap={{ scale: 0.98 }}
            className="flex flex-col group p-4 sm:p-5 md:p-0 rounded-2xl bg-[#1C1C1C] md:bg-transparent border border-white/10 md:border-none shadow-xl md:shadow-none transition-all duration-300 hover:border-[#4EE1A0]/40"
          >
            {/* ფოტოს კონტეინერი */}
            <div className="relative overflow-hidden rounded-xl bg-[#151515]">
              <motion.img
                src={project.imageUrl}
                alt={project.title}
                className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
              />

              {/* Hover Overlay დესკტოპისთვის */}
              <motion.div
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
                className="hidden md:flex absolute inset-0 bg-black/80 flex-col items-center justify-center gap-6 p-4 backdrop-blur-[2px]"
              >
                <motion.a
                  href={project.projectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, color: '#4EE1A0' }}
                  whileTap={{ scale: 0.95 }}
                  className="text-[16px] font-bold tracking-[2.29px] text-white transition-colors uppercase border-b-2 border-[#4EE1A0] pb-2"
                >
                  VIEW PROJECT
                </motion.a>
                <motion.a
                  href={project.codeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, color: '#4EE1A0' }}
                  whileTap={{ scale: 0.95 }}
                  className="text-[16px] font-bold tracking-[2.29px] text-white transition-colors uppercase border-b-2 border-[#4EE1A0] pb-2"
                >
                  VIEW CODE
                </motion.a>
              </motion.div>
            </div>

            {/* პროექტის სათაური */}
            <motion.h3
              whileHover={{ x: 5 }}
              transition={{ type: 'spring', stiffness: 300 }}
              className="mt-4 md:mt-5 text-xl sm:text-2xl font-bold text-white uppercase tracking-tight group-hover:text-[#4EE1A0] transition-colors"
            >
              {project.title}
            </motion.h3>

            {/* ტექნოლოგიების ჩამონათვალი */}
            <div className="mt-3 md:mt-6 flex flex-wrap gap-x-4 md:gap-x-9 gap-y-2">
              {project.technologies.map((tech) => (
                <span key={tech} className="text-[#D9D9D9] text-[14px] sm:text-[16px] md:text-[18px] font-medium uppercase">
                  {tech}
                </span>
              ))}
            </div>

            {/* მობილურისთვის გამოყოფილი ღილაკები ბარათის ბოლოში */}
            <div className="flex md:hidden items-center gap-6 mt-6 pt-4 border-t border-white/10">
              <a
                href={project.projectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[14px] font-bold tracking-[1.5px] text-[#4EE1A0] uppercase border-b border-[#4EE1A0] pb-1"
              >
                VIEW PROJECT
              </a>
              <a
                href={project.codeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[14px] font-bold tracking-[1.5px] text-white hover:text-[#4EE1A0] transition-colors uppercase border-b border-white/40 pb-1"
              >
                VIEW CODE
              </a>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Projects;
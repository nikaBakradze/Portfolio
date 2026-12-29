import React from 'react';
import { motion } from 'framer-motion';
import githubIcon from '../assets/github.svg';
import linkedinIcon from '../assets/LinkedIn.svg';
import instagramIcon from '../assets/instagram.svg';
import facebookIcon from '../assets/facebook.svg';

export const Header: React.FC = () => {
  return (
    <motion.header
      initial={{ opacity: 0, y: -30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className="w-full max-w-[1110px] mx-auto px-4 pt-[39px] flex flex-col sm:flex-row items-center justify-between gap-5 z-20 relative"
    >
      <motion.a
        href="#"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="font-sans font-bold text-[32px] leading-[32px] tracking-[-0.44px] text-white hover:text-[#4EE1A0] transition-colors duration-300 inline-block"
      >
        Nika Bakradze
      </motion.a>

      <nav aria-label="Social Links">
        <ul className="flex items-center gap-7">
          {[
            { icon: githubIcon, url: 'https://github.com/nikaBakradze', label: 'GitHub' },
            { icon: linkedinIcon, url: 'https://www.linkedin.com/in/nika-bakradze-aba496387/', label: 'LinkedIn' },
            { icon: instagramIcon, url: 'https://www.instagram.com/_nbakradzeee/', label: 'Instagram' },
            { icon: facebookIcon, url: 'https://www.facebook.com/Nika.bakradze0', label: 'Facebook' },
          ].map((social, index) => (
            <motion.li
              key={social.label}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
              whileHover={{ scale: 1.25, rotate: 5 }}
              whileTap={{ scale: 0.9 }}
            >
              <a
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="inline-block"
              >
                <img src={social.icon} alt={social.label} className="w-5 h-5 md:w-6 md:h-6" />
              </a>
            </motion.li>
          ))}
        </ul>
      </nav>
    </motion.header>
  );
};

export default Header;
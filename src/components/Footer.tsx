import React from 'react';

import githubIcon from '../assets/github.svg';
import linkedinIcon from '../assets/LinkedIn.svg';
import instagramIcon from '../assets/instagram.svg';
import facebookIcon from '../assets/facebook.svg';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-[#242424] pb-16 md:pb-24">
      <div className="max-w-277.5 mx-auto px-4">
        <div className="w-full border-t border-[#D9D9D9]/20 pt-10" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-5">
          <a
            href="#"
            className="font-sans font-bold text-[32px] leading-8 tracking-[-0.44px] text-white hover:text-[#4EE1A0] transition-colors duration-300"
          >
            Nika Bakradze
          </a>

          <nav aria-label="Footer Social Links">
            <ul className="flex items-center gap-7">
              <li>
                <a
                  href="https://github.com/nikaBakradze"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="hover:opacity-75 transition-opacity"
                >
                  <img src={githubIcon} alt="GitHub" className="w-5 h-5 md:w-6 md:h-6" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/nika-bakradze-aba496387/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="hover:opacity-75 transition-opacity"
                >
                  <img src={linkedinIcon} alt="LinkedIn" className="w-5 h-5 md:w-6 md:h-6" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/_nbakradzeee/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="hover:opacity-75 transition-opacity"
                >
                  <img src={instagramIcon} alt="Instagram" className="w-5 h-5 md:w-6 md:h-6" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.facebook.com/Nika.bakradze0"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="hover:opacity-75 transition-opacity"
                >
                  <img src={facebookIcon} alt="Facebook" className="w-5 h-5 md:w-6 md:h-6" />
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
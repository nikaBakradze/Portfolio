import React from 'react';
import { motion } from 'framer-motion';
import profileImg from '../assets/pfp - portfolio.png';
import ringsBg from '../assets/Group 26.svg';

export const Hero: React.FC = () => {
  return (
    <section className="relative w-full max-w-277.5 mx-auto px-4 pt-10 md:pt-16 pb-16 md:pb-28 border-b border-[#242424]">
      <motion.img
        initial={{ opacity: 0, x: -80, rotate: -5 }}
        whileInView={{ opacity: 0.75, x: 0, rotate: 0 }}
        viewport={{ once: false, amount: 0.3 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        src={ringsBg}
        alt=""
        className="absolute -left-50 top-10 md:top-12 pointer-events-none z-0"
      />

      <div className="flex flex-col-reverse md:flex-row items-center md:items-start justify-between gap-10 md:gap-0 relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="flex-1 text-center md:text-left mt-8 md:mt-0 md:-ml-16 pl-0 pt-10 md:pt-12"
        >
          <h1 className="text-4xl md:text-7xl lg:text-[88px] font-bold text-white tracking-tight leading-[1.1] md:leading-[1.02]">
            <motion.span
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="whitespace-nowrap block"
            >
              Nice to meet you!
            </motion.span>
            I'm{' '}
            <motion.span
              initial={{ opacity: 0, scale: 0.7 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: false }}
              transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.3 }}
              className="relative inline-block border-b-4 border-[#4EE1A0] pb-1"
            >
              Nika
            </motion.span>
            .
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-6 md:mt-10.75 text-[#4EE1A0] text-[16px] md:text-[18px] leading-6.5 md:leading-7 max-w-111.25 mx-auto md:mx-0 font-medium"
          >
            Based in the Georgia, Rustavi.<br />
            i am junior frontend developer focused on building clean, responsive, and user-friendly websites.
          </motion.p>

          <motion.a
            href="#contact"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.5, delay: 0.5 }}
            whileHover={{ scale: 1.05, color: '#4EE1A0' }}
            whileTap={{ scale: 0.95 }}
            className="inline-block mt-8 md:mt-16.5 text-[16px] font-bold tracking-[2.29px] text-white uppercase border-b-2 border-[#4EE1A0] pb-2 transition-colors"
          >
            CONTACT ME
          </motion.a>
        </motion.div>


        <motion.div
          initial={{ opacity: 0, scale: 0.85, y: 30 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          whileHover={{ scale: 1.03, transition: { duration: 0.3 } }}
          className="relative w-56 sm:w-80 md:w-96 shrink-0"
        >
          <img
            src={profileImg}
            alt="Nika"
            className="w-full h-auto object-cover rounded-lg shadow-2xl"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
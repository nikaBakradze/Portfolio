import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import profileImg from '../assets/Nika.webp';
import ringsBg from '../assets/Group 26.svg';

export const Hero: React.FC = () => {
  const glowRef = useRef<HTMLDivElement>(null);

  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (
      event.pointerType === 'touch' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const bounds = event.currentTarget.getBoundingClientRect();
    const glow = glowRef.current;

    if (!glow) return;

    glow.style.left = `${event.clientX - bounds.left}px`;
    glow.style.top = `${event.clientY - bounds.top}px`;
  };

  const resetGlowPosition = () => {
    if (!glowRef.current) return;
    glowRef.current.style.left = '50%';
    glowRef.current.style.top = '46%';
  };

  return (
    <section
      onPointerMove={handlePointerMove}
      onPointerLeave={resetGlowPosition}
      className="relative isolate w-full max-w-277.5 mx-auto px-4 pt-10 md:pt-16 pb-16 md:pb-28 border-b border-[#242424]"
    >
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none absolute z-0 h-[27rem] w-[44rem] max-w-[120vw] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-70 blur-[72px] transition-[left,top] duration-700 ease-out motion-reduce:transition-none"
        style={{
          left: '50%',
          top: '46%',
          background:
            'radial-gradient(ellipse at center, rgba(78, 225, 160, 0.22) 0%, rgba(78, 225, 160, 0.10) 34%, rgba(78, 225, 160, 0.035) 55%, transparent 74%)',
        }}
      />
      <motion.img
        initial={{ opacity: 0, x: -80, rotate: -5 }}
        whileInView={{ opacity: 0.75, x: 0, rotate: 0 }}
        viewport={{ once: false, amount: 0.3 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        src={ringsBg}
        alt=""
        className="absolute -left-50 top-10 md:top-12 pointer-events-none z-0"
      />

      <div className="relative z-10 flex flex-col-reverse items-center justify-between gap-10 md:flex-row md:items-start md:gap-0">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="mt-8 flex-1 pl-0 pt-10 text-center md:-ml-16 md:mt-0 md:pt-12 md:text-left"
        >
          <h1 className="text-4xl font-bold leading-[1.1] tracking-tight text-white md:text-7xl md:leading-[1.02] lg:text-[88px]">
            <motion.span
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="block whitespace-nowrap"
            >
              Nice to meet you!
            </motion.span>
            I'm{' '}
            <motion.span
              initial={{ opacity: 0, scale: 0.7 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: false }}
              transition={{
                type: 'spring',
                stiffness: 200,
                damping: 15,
                delay: 0.3,
              }}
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
            className="mx-auto mt-6 max-w-111.25 text-[16px] font-medium leading-6.5 text-[#4EE1A0] md:mx-0 md:mt-10.75 md:text-[18px] md:leading-7"
          >
            Based in the Georgia, Rustavi.
            <br />
            i am junior Full-stack developer focused on building clean,
            responsive, and user-friendly websites.
          </motion.p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-5 md:mt-16.5 md:justify-start">
            <motion.a
              href="#contact"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.5, delay: 0.5 }}
              whileHover={{ scale: 1.05, color: '#4EE1A0' }}
              whileTap={{ scale: 0.95 }}
              className="inline-block border-b-2 border-[#4EE1A0] pb-2 text-[16px] font-bold tracking-[2.29px] text-white transition-colors"
            >
              CONTACT ME
            </motion.a>

            <motion.a
              href="#certificates"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.5, delay: 0.6 }}
              whileHover={{ scale: 1.05, color: '#4EE1A0' }}
              whileTap={{ scale: 0.95 }}
              className="inline-block border-b-2 border-[#4EE1A0] pb-2 text-[16px] font-bold tracking-[2.29px] text-white transition-colors"
              >CERTIFICATES            
              </motion.a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.85, y: 30 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          whileHover={{ scale: 1.03, transition: { duration: 0.3 } }}
          className="relative w-56 shrink-0 sm:w-80 md:w-96"
        >
          <img
            src={profileImg}
            alt="Nika"
            className="h-auto w-full rounded-lg object-cover shadow-2xl"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
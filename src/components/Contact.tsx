import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';

import ringsBg from '../assets/Group 26.svg';

export const Contact: React.FC = () => {
  const formRef = useRef<HTMLFormElement>(null);
  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error' | null; text: string }>({
    type: null,
    text: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;

    setLoading(true);
    setStatusMessage({ type: null, text: '' });

    emailjs
      .sendForm(
        'service_25m9dza',
        'template_00snwni',
        formRef.current,
        'CSFGLTzdAcubQy-s2'
      )
      .then(
        () => {
          setLoading(false);
          setStatusMessage({ type: 'success', text: 'Message sent successfully!' });
          formRef.current?.reset();
        },
        (error) => {
          setLoading(false);
          setStatusMessage({ type: 'error', text: 'Failed to send message. Please try again.' });
          console.error('EmailJS Error:', error);
        }
      );
  };

  return (
    <section id="contact" className="relative w-full bg-[#242424] pt-16 pb-20 md:pt-20 md:pb-24 mt-20 overflow-hidden">
      <div className="max-w-277.5 mx-auto px-4 relative z-10 flex flex-col lg:flex-row justify-between gap-12 lg:gap-20">
        
        {/* მარცხენა მხარე */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ type: 'spring', stiffness: 90, damping: 14 }}
          className="flex-1 text-center lg:text-left relative"
        >
          <h2 className="text-5xl md:text-7xl lg:text-[88px] font-bold text-white tracking-tight leading-none">
            Contact
          </h2>
          <p className="mt-8 text-[#D9D9D9] text-[16px] md:text-[18px] leading-relaxed max-w-111.25 mx-auto lg:mx-0">
            I would love to hear about your project and how I could help. Please fill in the form, and I’ll get back to you as soon as possible.
          </p>

          <motion.img
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 0.25, scale: 1 }}
            viewport={{ once: false }}
            transition={{ duration: 1 }}
            src={ringsBg}
            alt=""
            className="absolute -left-20 bottom-0 lg:-left-50 pointer-events-none z-0"
          />
        </motion.div>

        {/* მარჯვენა მხარე - ფორმა */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ type: 'spring', stiffness: 90, damping: 14, delay: 0.1 }}
          className="flex-1 w-full max-w-111.25 mx-auto lg:mx-0"
        >
          <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-8">
            <motion.div whileFocus={{ scale: 1.01 }} className="relative">
              <input
                type="text"
                name="user_name"
                required
                placeholder="NAME"
                className="w-full bg-transparent border-b border-[#D9D9D9] pb-4 text-white uppercase text-[16px] tracking-[-0.22px] focus:outline-none focus:border-[#4EE1A0] transition-colors placeholder:text-[#D9D9D9]/50"
              />
            </motion.div>

            <motion.div whileFocus={{ scale: 1.01 }} className="relative">
              <input
                type="email"
                name="user_email"
                required
                placeholder="EMAIL"
                className="w-full bg-transparent border-b border-[#D9D9D9] pb-4 text-white uppercase text-[16px] tracking-[-0.22px] focus:outline-none focus:border-[#4EE1A0] transition-colors placeholder:text-[#D9D9D9]/50"
              />
            </motion.div>

            <motion.div whileFocus={{ scale: 1.01 }} className="relative">
              <textarea
                name="message"
                required
                rows={4}
                placeholder="MESSAGE"
                className="w-full bg-transparent border-b border-[#D9D9D9] pb-4 text-white uppercase text-[16px] tracking-[-0.22px] focus:outline-none focus:border-[#4EE1A0] transition-colors resize-none placeholder:text-[#D9D9D9]/50"
              />
            </motion.div>

            {statusMessage.text && (
              <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`text-sm font-medium ${
                  statusMessage.type === 'success' ? 'text-[#4EE1A0]' : 'text-red-500'
                }`}
              >
                {statusMessage.text}
              </motion.p>
            )}

            <div className="flex justify-end">
              <motion.button
                type="submit"
                disabled={loading}
                whileHover={{ scale: 1.05, color: '#4EE1A0' }}
                whileTap={{ scale: 0.95 }}
                className="text-[16px] font-bold tracking-[2.29px] text-white uppercase border-b-2 border-[#4EE1A0] pb-2 cursor-pointer disabled:opacity-50 transition-colors"
              >
                {loading ? 'SENDING...' : 'SEND MESSAGE'}
              </motion.button>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
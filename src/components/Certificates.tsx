import React from 'react';
import { motion } from 'framer-motion';
import certificateImage1 from '../assets/certificate.png';
import certificateImage2 from '../assets/certificate1.png';
import certificatePdf1 from '../assets/certificate I.pdf';
import certificatePdf2 from '../assets/certificate II.pdf';


const Certificates: React.FC = () => {
  return (
    <section
      id="certificates"
      className="scroll-mt-8 border-b border-[#242424] px-4 py-16 md:py-24"
    >
      <div className="mx-auto w-full max-w-277.5">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-8 text-4xl font-bold tracking-tight text-white md:text-6xl"
        >
          Certificates
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="w-full max-w-sm overflow-hidden rounded-lg border border-[#4EE1A0]/30 bg-[#242424] p-3"
        >
          <img
            src={certificateImage1}
            alt="Nika's certificate"
            className="h-auto w-full rounded object-contain"
          />

          <a
            href={certificatePdf1}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block border-b-2 border-[#4EE1A0] pb-2 text-sm font-bold tracking-wider text-white transition-colors hover:text-[#4EE1A0]"
          >
            OPEN CERTIFICATE IN A NEW TAB
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="w-full max-w-sm overflow-hidden rounded-lg border border-[#4EE1A0]/30 bg-[#242424] p-3"
        >
          <img
            src={certificateImage2}
            alt="Nika's certificate"
            className="h-auto w-full rounded object-contain"
          />

          <a
            href={certificatePdf2}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block border-b-2 border-[#4EE1A0] pb-2 text-sm font-bold tracking-wider text-white transition-colors hover:text-[#4EE1A0]"
          >
            OPEN CERTIFICATE IN A NEW TAB
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Certificates;
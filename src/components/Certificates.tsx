import React from 'react';
import { motion } from 'framer-motion';

import certificateImage1 from '../assets/certificate.png';
import certificateImage2 from '../assets/Certificate1.jpg';
import certificatePdf1 from '../assets/certificate I.pdf';
import certificatePdf2 from '../assets/certificate II.pdf';

interface Certificate {
  id: number;
  image: string;
  pdf: string;
  alt: string;
}

const certificates: Certificate[] = [
  {
    id: 1,
    image: certificateImage2,
    pdf: certificatePdf2,
    alt: "Nika's first certificate",
  },
  {
    id: 2,
    image: certificateImage1,
    pdf: certificatePdf1,
    alt: "Nika's second certificate",
  },
];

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

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {certificates.map((certificate, index) => (
            <motion.div
              key={certificate.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: index * 0.1 }}
              whileTap={{ scale: 0.98 }}
              className="group w-full overflow-hidden rounded-lg border border-[#4EE1A0]/30 bg-[#242424] p-3"
            >
              <div className="relative overflow-hidden rounded">
                <motion.img
                  src={certificate.image}
                  alt={certificate.alt}
                  className="h-auto w-full object-contain transition-transform duration-500 group-hover:scale-105"
                />

                <motion.div
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                  className="absolute inset-0 flex items-center justify-center bg-black/80 p-4 backdrop-blur-[2px] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                >
                  <motion.a
                    href={certificate.pdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, color: '#4EE1A0' }}
                    whileTap={{ scale: 0.95 }}
                    className="border-b-2 border-[#4EE1A0] pb-2 text-sm font-bold tracking-wider text-white transition-colors"
                  >
                    VIEW CERTIFICATE
                  </motion.a>
                </motion.div>
              </div>

              <a
                href={certificate.pdf}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block border-b-2 border-[#4EE1A0] pb-2 text-sm font-bold tracking-wider text-white transition-colors hover:text-[#4EE1A0] md:hidden"
              >
                OPEN CERTIFICATE IN A NEW TAB
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certificates;
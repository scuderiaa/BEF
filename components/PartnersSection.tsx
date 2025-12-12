'use client';

import { motion } from 'framer-motion';

export default function PartnersSection() {
  const partners = [
    { id: 1, name: 'Partner 1', category: 'Institutional' },
    { id: 2, name: 'Partner 2', category: 'Media' },
    { id: 3, name: 'Partner 3', category: 'Technology' },
    { id: 4, name: 'Partner 4', category: 'Sponsor' },
    { id: 5, name: 'Partner 5', category: 'Institutional' },
    { id: 6, name: 'Partner 6', category: 'Technology' },
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-transparent via-white/5 to-transparent">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-white">Nos </span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#652bd1] to-[#5869b9]">
              Partenaires
            </span>
          </h2>
          <p className="text-gray-400 text-lg">
            Merci à nos partenaires qui soutiennent le développement des sports électroniques au Burundi
          </p>
        </motion.div>

        {/* Partners Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4"
        >
          {partners.map((partner, index) => (
            <motion.div
              key={partner.id}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative overflow-hidden rounded-lg bg-gradient-to-br from-white/10 to-white/5 border border-white/10 hover:border-white/20 p-6 flex items-center justify-center min-h-[150px] transition-all duration-300 hover:shadow-xl hover:shadow-[#ff006e]/20"
            >
              {/* Background Gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#ff006e]/10 to-[#00d9ff]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Content */}
              <div className="relative z-10 text-center">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-[#ff006e] to-[#00d9ff] flex items-center justify-center mx-auto mb-3">
                  <span className="text-white font-bold text-lg">{partner.id}</span>
                </div>
                <p className="text-white font-semibold text-sm">{partner.name}</p>
                <p className="text-gray-400 text-xs mt-1">{partner.category}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <p className="text-gray-400 mb-6">Vous souhaitez devenir partenaire?</p>
          <a
            href="mailto:burundiesportsfederation@protonmail.com"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#652bd1] to-[#5869b9] text-white rounded-lg font-semibold hover:shadow-2xl hover:shadow-[#ff006e]/50 transition-all duration-300"
          >
            Nous contacter
          </a>
        </motion.div>
      </div>
    </section>
  );
}

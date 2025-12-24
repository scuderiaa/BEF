'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
export default function NewsSection() {
  const news = [
    {
      id: 1,
      title: 'Lancement officiel de la FESPOBU',
      description: 'La Fédération des Sports Électroniques du Burundi est officiellement lancée.',
      date: 'Nov 2025',
      category: 'Annonce',
    },
    {
      id: 2,
      title: 'Présentation des équipes nationales E-Ntamba',
      description: 'Découvrez les meilleurs joueurs représentant le Burundi au niveau international.',
      date: 'Nov 2025',
      category: 'Équipes',
    },
    {
      id: 3,
      title: 'Retour sur les compétitions majeures',
      description: 'Nani Mkali, TAG CON, et Junetech Challenge - les plus grands événements de l\'année.',
      date: 'Oct 2025',
      category: 'Compétitions',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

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
            <span className="text-white">À la </span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#652bd1] to-[#5869b9]">
              Une
            </span>
          </h2>
          <p className="text-gray-400 text-lg">Dernières actualités et annonces</p>
        </motion.div>

        {/* News Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
        >
          {news.map((item) => (
            <motion.div
              key={item.id}
              variants={itemVariants}
              className="group relative overflow-hidden rounded-xl bg-gradient-to-br from-white/10 to-white/5 border border-white/10 hover:border-white/20 p-6 transition-all duration-300 hover:shadow-xl hover:shadow-[#ff006e]/20"
            >
              {/* Background Gradient */}
              <div className="absolute inset-0 from-[#00d9ff]/10 to-[#0426bd]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Content */}
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-semibold px-3 py-1 bg-gradient-to-br from-[#652bd1] to-[#0426bd] rounded-full">
                    {item.category}
                  </span>
                  <span className="text-xs text-gray-500">{item.date}</span>
                </div>

                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-[#00d9ff] to-[#0426bd]  transition-all duration-300">
                  {item.title}
                </h3>

                <p className="text-gray-400 mb-4 line-clamp-2">{item.description}</p>

                <Link
                  href="#"
                  className="inline-flex items-center gap-2 text-[#00d9ff] hover:text-[#ff006e] transition-colors duration-300 font-semibold"
                >
                  Lire plus
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Link
            href="/news"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#652bd1] to-[#5869b9] backdrop-blur-md border border-white/20 text-white rounded-xl font-semibold hover:shadow-2xl hover:shadow-[#ff006e]/50 transition-all duration-300"
          >
            Voir toutes les actualités
            <ArrowRight size={20} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

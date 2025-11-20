'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Calendar, Users, Trophy } from 'lucide-react';

export default function EventsSection() {
  const events = [
    {
      id: 1,
      title: 'Championnat National EA FC',
      phase: 'Phase qualificative',
      date: 'Décembre 2025',
      participants: '64 joueurs',
      icon: Trophy,
    },
    {
      id: 2,
      title: 'Ludo King League',
      phase: 'Saison en cours',
      date: 'Novembre - Janvier',
      participants: '128 joueurs',
      icon: Users,
    },
    {
      id: 3,
      title: 'NBA2K Regional Series',
      phase: 'Qualifications',
      date: 'Janvier 2026',
      participants: '32 équipes',
      icon: Trophy,
    },
    {
      id: 4,
      title: 'Gran Turismo Cup',
      phase: 'Saison 1',
      date: 'Février 2026',
      participants: '48 pilotes',
      icon: Calendar,
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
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
            <span className="text-white">Prochains </span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff006e] to-[#00d9ff]">
              Événements
            </span>
          </h2>
          <p className="text-gray-400 text-lg">Découvrez nos compétitions à venir</p>
        </motion.div>

        {/* Events Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12"
        >
          {events.map((event) => {
            const IconComponent = event.icon;
            return (
              <motion.div
                key={event.id}
                variants={itemVariants}
                className="group relative overflow-hidden rounded-xl bg-gradient-to-br from-white/10 to-white/5 border border-white/10 hover:border-white/20 p-6 transition-all duration-300 hover:shadow-xl hover:shadow-[#ff006e]/20"
              >
                {/* Background Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#ff006e]/10 to-[#00d9ff]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Content */}
                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#ff006e] to-[#00d9ff] flex items-center justify-center">
                      <IconComponent size={24} className="text-white" />
                    </div>
                    <span className="text-xs font-semibold px-3 py-1 bg-[#00d9ff]/20 text-[#00d9ff] rounded-full">
                      {event.phase}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-[#ff006e] group-hover:to-[#00d9ff] transition-all duration-300">
                    {event.title}
                  </h3>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-gray-400">
                      <Calendar size={16} />
                      <span className="text-sm">{event.date}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-400">
                      <Users size={16} />
                      <span className="text-sm">{event.participants}</span>
                    </div>
                  </div>

                  <Link
                    href="/events"
                    className="inline-flex items-center gap-2 text-[#00d9ff] hover:text-[#ff006e] transition-colors duration-300 font-semibold text-sm"
                  >
                    S'inscrire →
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Link
            href="/events"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#ff006e] to-[#00d9ff] text-white rounded-lg font-semibold hover:shadow-2xl hover:shadow-[#ff006e]/50 transition-all duration-300"
          >
            Consulter le calendrier complet
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

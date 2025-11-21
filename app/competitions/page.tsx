'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';
import { Gamepad2, Users, Trophy } from 'lucide-react';

export default function CompetitionsPage() {
  const disciplines = [
    { name: 'EA FC / FIFA', icon: '⚽' },
    { name: 'NBA 2K', icon: '🏀' },
    { name: 'Gran Turismo', icon: '🏎️' },
    { name: 'Free Fire', icon: '🔫' },
    { name: 'PUBG Mobile', icon: '🎮' },
    { name: 'Mobile Legends', icon: '⚔️' },
    { name: 'Call of Duty Mobile', icon: '💣' },
    { name: 'Tekken', icon: '👊' },
    { name: 'Ludo King', icon: '🎲' },
    { name: 'Sports Phygitaux', icon: '🚀' },
  ];

  const competitionTypes = [
    {
      title: 'Championnats Nationaux',
      description: 'Compétitions annuelles pour déterminer les champions du Burundi par discipline.',
      icon: Trophy,
    },
    {
      title: 'Ligues Régionales',
      description: 'Séries qualificatives organisées dans les provinces.',
      icon: Users,
    },
    {
      title: 'Circuits Scolaires & Universitaires',
      description: 'Encadrement de la jeunesse et développement des talents dès le plus jeune âge.',
      icon: Gamepad2,
    },
    {
      title: 'Tournois Tiers Sanctionnés',
      description: 'Organisateurs privés validés par la Commission Régulation.',
      icon: Trophy,
    },
  ];

  return (
    <div className="w-full bg-[#0f0f1e]">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-[#ff006e] rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob" />
          <div className="absolute top-40 right-10 w-72 h-72 bg-[#00d9ff] rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="text-white">Compétitions & </span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff006e] to-[#00d9ff]">
              Disciplines
            </span>
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Découvrez toutes les disciplines officielles régies par la FESPOBU et les compétitions disponibles.
          </p>
        </motion.div>
      </section>

      {/* Disciplines */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-center mb-4"
          >
            <span className="text-white">Disciplines </span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff006e] to-[#00d9ff]">
              Officielles
            </span>
          </motion.h2>
          <p className="text-center text-gray-400 mb-12">
            10+ disciplines compétitives sur PC, console, mobile et sports phygitaux
          </p>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {disciplines.map((discipline, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                viewport={{ once: true }}
                className="group bg-gradient-to-br from-white/10 to-white/5 border border-white/10 rounded-lg p-6 hover:border-white/20 transition-all duration-300 hover:shadow-xl hover:shadow-[#ff006e]/20 text-center"
              >
                <div className="text-4xl mb-3">{discipline.icon}</div>
                <p className="text-white font-semibold text-sm group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-[#ff006e] group-hover:to-[#00d9ff] transition-all duration-300">
                  {discipline.name}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Competition Types */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-transparent via-white/5 to-transparent">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-center mb-4"
          >
            <span className="text-white">Types de </span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff006e] to-[#00d9ff]">
              Compétitions
            </span>
          </motion.h2>
          <p className="text-center text-gray-400 mb-12">
            Différents formats pour tous les niveaux
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {competitionTypes.map((comp, index) => {
              const Icon = comp.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="group bg-gradient-to-br from-white/10 to-white/5 border border-white/10 rounded-xl p-8 hover:border-white/20 transition-all duration-300 hover:shadow-xl hover:shadow-[#ff006e]/20"
                >
                  <Icon className="w-12 h-12 text-[#ff006e] mb-4 group-hover:text-[#00d9ff] transition-colors" />
                  <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-[#ff006e] group-hover:to-[#00d9ff] transition-all duration-300">
                    {comp.title}
                  </h3>
                  <p className="text-gray-400">{comp.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* E-Ntamba Selection */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-white/10 to-white/5 border border-white/10 rounded-xl p-8"
          >
            <Trophy className="w-12 h-12 text-[#ffd60a] mb-4" />
            <h2 className="text-3xl font-bold text-white mb-4">Sélections Nationales – E-Ntamba</h2>
            <p className="text-gray-300 mb-6">
              Les meilleurs joueurs du pays sont sélectionnés pour représenter le Burundi dans les compétitions africaines et mondiales.
            </p>

            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold text-[#00d9ff] mb-3">Critères de sélection :</h3>
                <ul className="space-y-2 text-gray-400">
                  <li>✓ Résultats en compétitions fédérales</li>
                  <li>✓ Discipline et conduite exemplaires</li>
                  <li>✓ Respect de la Charte d'Éthique</li>
                  <li>✓ Engagement dans la préparation</li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

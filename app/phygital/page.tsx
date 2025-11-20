'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';
import { Zap, Heart, Target } from 'lucide-react';

export default function PhygitalPage() {
  const disciplines = [
    {
      title: 'Phygital Football Virtuel',
      description: 'Futsal + jeu vidéo',
      icon: '⚽',
      benefits: [
        'Combine activité physique et compétition numérique',
        'Développe l\'endurance et la coordination',
        'Crée une expérience immersive unique',
      ],
    },
    {
      title: 'Phygital Basketball',
      description: 'Basketball + jeu vidéo',
      icon: '🏀',
      benefits: [
        'Fusion du sport traditionnel et digital',
        'Améliore les performances athlétiques',
        'Engagement communautaire accru',
      ],
    },
    {
      title: 'Cybathlétisme',
      description: 'Parcours physiques + défi numérique',
      icon: '🏃',
      benefits: [
        'Parcours d\'obstacles combinés avec défis tech',
        'Teste la force et l\'agilité mentale',
        'Innovation dans le sport compétitif',
      ],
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
            <span className="text-white">Sports </span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff006e] to-[#00d9ff]">
              Phygitaux
            </span>
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            La fusion révolutionnaire entre activité physique réelle et performance numérique.
          </p>
        </motion.div>
      </section>

      {/* Overview */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-white/10 to-white/5 border border-white/10 rounded-xl p-8"
          >
            <Zap className="w-12 h-12 text-[#ffd60a] mb-4" />
            <h2 className="text-3xl font-bold text-white mb-4">Qu'est-ce que les Sports Phygitaux?</h2>
            <p className="text-gray-300 text-lg">
              Les Sports Phygitaux combinent activité physique réelle et performance numérique. Ils sont au cœur de la philosophie de la FESPOBU : développer des individus équilibrés, en bonne santé et compétitifs.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Objectives */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-transparent via-white/5 to-transparent">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-center mb-4"
          >
            <span className="text-white">Nos </span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff006e] to-[#00d9ff]">
              Objectifs
            </span>
          </motion.h2>
          <p className="text-center text-gray-400 mb-12">
            Pourquoi les sports phygitaux sont importants
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                icon: Heart,
                title: 'Promouvoir la santé',
                description: 'Encourager l\'activité physique et le bien-être global',
              },
              {
                icon: Target,
                title: 'Réduire la sédentarité',
                description: 'Combattre les effets négatifs du mode de vie sédentaire',
              },
              {
                icon: Zap,
                title: 'Encourager l\'innovation',
                description: 'Créer de nouvelles expériences technologiques uniques',
              },
              {
                icon: Heart,
                title: 'Préparer l\'avenir',
                description: 'Former les athlètes du futur avec une approche holistique',
              },
            ].map((obj, index) => {
              const Icon = obj.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="group bg-gradient-to-br from-white/10 to-white/5 border border-white/10 rounded-xl p-6 hover:border-white/20 transition-all duration-300 hover:shadow-xl hover:shadow-[#ff006e]/20"
                >
                  <Icon className="w-10 h-10 text-[#ff006e] mb-4 group-hover:text-[#00d9ff] transition-colors" />
                  <h3 className="text-xl font-bold text-white mb-2">{obj.title}</h3>
                  <p className="text-gray-400">{obj.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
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
              Phygitales
            </span>
          </motion.h2>
          <p className="text-center text-gray-400 mb-12">
            Découvrez les différentes disciplines phygitales
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {disciplines.map((discipline, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group relative overflow-hidden rounded-xl bg-gradient-to-br from-white/10 to-white/5 border border-white/10 hover:border-white/20 p-8 transition-all duration-300 hover:shadow-xl hover:shadow-[#ff006e]/20"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[#ff006e]/10 to-[#00d9ff]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="relative z-10">
                  <div className="text-5xl mb-4">{discipline.icon}</div>

                  <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-[#ff006e] group-hover:to-[#00d9ff] transition-all duration-300">
                    {discipline.title}
                  </h3>

                  <p className="text-[#00d9ff] font-semibold mb-4">{discipline.description}</p>

                  <ul className="space-y-2">
                    {discipline.benefits.map((benefit, i) => (
                      <li key={i} className="flex items-start gap-2 text-gray-300 text-sm">
                        <span className="text-[#ff006e] mt-1">✓</span>
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Competitions */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-transparent via-white/5 to-transparent">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-white/10 to-white/5 border border-white/10 rounded-xl p-8"
          >
            <h2 className="text-3xl font-bold text-white mb-6">Compétitions Phygitales au Burundi</h2>
            <p className="text-gray-300 mb-6">
              Introduites progressivement, les disciplines phygitales font déjà partie du programme national, notamment dans certains événements majeurs :
            </p>

            <div className="space-y-4">
              {['TAG CON', 'Nani Mkali', 'Autres événements majeurs'].map((event, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-center gap-3 p-4 bg-white/5 rounded-lg border border-white/10"
                >
                  <div className="w-3 h-3 rounded-full bg-gradient-to-r from-[#ff006e] to-[#00d9ff]" />
                  <span className="text-white font-semibold">{event}</span>
                </motion.div>
              ))}
            </div>

            <div className="mt-8 pt-8 border-t border-white/10">
              <p className="text-gray-400">
                Les sports phygitaux représentent l'avenir de la compétition sportive, combinant le meilleur des deux mondes : la performance physique et l'excellence numérique.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

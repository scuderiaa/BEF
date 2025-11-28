'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';
import { Download, Users, Target, Lightbulb, Heart } from 'lucide-react';
import Link from 'next/link';
import Spotlight from '../../components/animations/SpotlightCard'
export default function FederationPage() {
  const values = [
    {
      icon: Heart,
      title: 'Intégrité',
      description: 'Transparence et honnêteté dans toutes nos actions',
    },
    {
      icon: Users,
      title: 'Inclusion & Respect',
      description: 'Accueil de tous les talents, peu importe leur origine',
    },
    {
      icon: Lightbulb,
      title: 'Innovation & Créativité',
      description: 'Pousser les limites de l\'esport au Burundi',
    },
    {
      icon: Target,
      title: 'Santé & Équilibre',
      description: 'Bien-être des athlètes et équilibre vie-jeu',
    },
  ];

  const commissions = [
    'Président',
    'Vice-Président',
    'Secrétaire Général',
    'Secrétaire Général Adjoint',
    'Président Commission Finances',
    'Président Commission Athlètes',
    'Président Commission Technique et Compétitions',
    'Président Commission Marketing et Communication',
    'Président Commission Développement et Formation',
    'Président Commission Médicale & Bien-être des Athlètes',
    'Président Commission Régulation & Relations avec Organisateurs Tiers',
  ];

  return (
    <div className="w-full bg-[#0f0f1e] tracking-wide">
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
            <span className="text-white">La </span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff006e] to-[#00d9ff]">
              Fédération
            </span>
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            La Fédération des Sports Électroniques du Burundi (FESPOBU) est l'instance officielle chargée de la promotion, de l'organisation et de l'encadrement des sports électroniques.
          </p>
        </motion.div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Mission */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="h-full"
            >
              <Spotlight className="h-full flex flex-col" spotlightColor="rgba(0, 229, 255, 0.2)">
              <Target className="w-12 h-12 text-[#ff006e] mb-4" />
              <h2 className="text-3xl font-bold text-white mb-4">Notre Mission</h2>
              <p className="text-gray-300 mb-4">
                Faire du Burundi une nation compétitive, innovante et respectée dans le monde de l'esport.
              </p>
              <ul className="space-y-2 text-gray-400">
                <li>✓ Structurer l'écosystème : clubs, ligues, championnats nationaux</li>
                <li>✓ Développer les compétences : joueurs, arbitres, entraîneurs</li>
                <li>✓ Représenter le pays dans les compétitions internationales</li>
                <li>✓ Promouvoir l'éthique et le fair-play</li>
                <li>✓ Encourager l'innovation numérique</li>
              </ul>
            </Spotlight>
            </motion.div>

            {/* Vision */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="h-full"
            >
              <Spotlight className="h-full flex flex-col" spotlightColor="rgba(0, 229, 255, 0.2)">
              <Lightbulb className="w-12 h-12 text-[#00d9ff] mb-4" />
              <h2 className="text-3xl font-bold text-white mb-4">Notre Vision</h2>
              <p className="text-gray-300">
                Construire un mouvement national solide, inclusif, éthique et durable, capable d'offrir à la jeunesse burundaise des opportunités d'expression, de progression et d'excellence.
              </p>
              </Spotlight>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-transparent via-white/5 to-transparent">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-center mb-16"
          >
            <span className="text-white">Nos </span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff006e] to-[#00d9ff]">
              Valeurs
            </span>
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-gradient-to-br from-white/10 to-white/5 border border-white/10 rounded-xl p-6 hover:border-white/20 transition-all duration-300 hover:shadow-xl hover:shadow-[#ff006e]/20"
                >
                  <Icon className="w-10 h-10 text-[#ff006e] mb-4" />
                  <h3 className="text-xl font-bold text-white mb-2">{value.title}</h3>
                  <p className="text-gray-400">{value.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Organization */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-center mb-4"
          >
            <span className="text-white">Comité </span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff006e] to-[#00d9ff]">
              Exécutif
            </span>
          </motion.h2>
          <p className="text-center text-gray-400 mb-12">
            La FESPOBU est dirigée par un Comité Exécutif composé de 11 membres
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {commissions.map((commission, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-white/10 to-white/5 border border-white/10 rounded-lg p-4 hover:border-white/20 transition-all duration-300"
              >
                <Users className="w-5 h-5 text-[#00d9ff] mb-2" />
                <p className="text-white font-semibold">{commission}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Documents */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-transparent via-white/5 to-transparent">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-center mb-4"
          >
            <span className="text-white">Documentation </span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff006e] to-[#00d9ff]">
              Officielle
            </span>
          </motion.h2>
          <p className="text-center text-gray-400 mb-12">
            Accédez à tous les documents officiels de la FESPOBU
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              'Statuts officiels de la FESPOBU',
              'Règlement d\'Ordre Intérieur',
              'Charte d\'Éthique',
              'Code Anti-dopage',
              'Code Anti-triche',
              'Guides techniques des compétitions',
            ].map((doc, index) => (
              <motion.a
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                href="#"
                className="group bg-gradient-to-br from-white/10 to-white/5 border border-white/10 rounded-lg p-6 hover:border-white/20 transition-all duration-300 hover:shadow-xl hover:shadow-[#ff006e]/20"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-[#ff006e] group-hover:to-[#00d9ff] transition-all duration-300">
                    {doc}
                  </h3>
                  <Download className="w-5 h-5 text-[#00d9ff] group-hover:text-[#ff006e] transition-colors" />
                </div>
              </motion.a>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link
              href="#"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#ff006e] to-[#00d9ff] text-white rounded-lg font-semibold hover:shadow-2xl hover:shadow-[#ff006e]/50 transition-all duration-300"
            >
              <Download size={20} />
              Télécharger tous les documents
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

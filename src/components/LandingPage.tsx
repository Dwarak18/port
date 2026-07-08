import React from 'react';
import { motion } from 'framer-motion';
import MatrixRain from './MatrixRain';
import AnimatedMascot from './AnimatedMascot';

const LandingPage = () => {
  return (
    <div className="relative min-h-screen bg-black overflow-hidden">
      <MatrixRain />
      <div className="relative z-10 flex items-center justify-between px-8 py-16">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          className="max-w-2xl"
        >
          <h1 className="text-6xl font-bold bg-gradient-to-r from-cyan-400 to-purple-600 bg-clip-text text-transparent">
            Dwaraka Seenuvass M
          </h1>
          <p className="text-2xl text-gray-300 mt-4">
            Cybersecurity Student & Developer
          </p>
          <p className="text-lg text-gray-400 mt-2">
            Chennai • Pentesting • AI-Enhanced Security
          </p>
        </motion.div>
        <AnimatedMascot />
      </div>
    </div>
  );
};

export default LandingPage;
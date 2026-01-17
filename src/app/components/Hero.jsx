import React from 'react';
import { motion } from 'motion/react';
import { Github, Linkedin, Code2, MapPin, Mail } from 'lucide-react';
import profileImage from '../../assets/profileImage.png';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" }
    }
  };

  const socialLinks = [
    { icon: Github, url: 'http://github.com/ujjwal-prakash9661', label: 'GitHub' },
    { icon: Linkedin, url: 'https://www.linkedin.com/in/ujjawal9262/', label: 'LinkedIn' },
    { icon: Code2, url: 'https://leetcode.com/u/ujjwalprakash/', label: 'LeetCode' }
  ];

  return (
    <section id="home" className="min-h-screen flex items-center justify-center px-4 pt-16">
      <motion.div
        className="max-w-7xl w-full grid md:grid-cols-2 gap-12 items-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Left side - Text content */}
        <div className="space-y-6">
          <motion.div variants={itemVariants}>
            <motion.div
              className="inline-block px-4 py-2 bg-pink-500/10 border border-pink-500/30 rounded-full mb-4"
              whileHover={{ scale: 1.05, borderColor: 'rgba(236, 72, 153, 0.6)' }}
            >
              <span className="text-pink-400 text-sm">Available for opportunities</span>
            </motion.div>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="text-5xl md:text-7xl font-bold"
          >
            Hi, I'm{' '}
            <motion.span
              className="bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 bg-clip-text text-transparent"
              animate={{
                backgroundPosition: ['0%', '100%', '0%']
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "linear"
              }}
              style={{
                backgroundSize: '200% auto'
              }}
            >
              Ujjawal Prakash
            </motion.span>
          </motion.h1>

          <motion.div variants={itemVariants} className="space-y-2">
            <motion.h2
              className="text-2xl md:text-3xl text-gray-300"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              Full Stack Web Developer
            </motion.h2>
            <div className="flex items-center space-x-4 text-gray-400">
              <div className="flex items-center space-x-2">
                <MapPin size={18} className="text-pink-500" />
                <span>Patna, Bihar</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail size={18} className="text-pink-500" />
                <span className="text-sm">github.ujjwal.123@gmail.com</span>
              </div>
            </div>
          </motion.div>

          <motion.p
            variants={itemVariants}
            className="text-lg text-gray-400 leading-relaxed"
          >
            Crafting innovative web experiences with modern technologies.
            Specialized in building robust full-stack applications with a passion
            for clean code and exceptional user experiences.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-wrap gap-4"
          >
            {socialLinks.map((social, index) => (
              <motion.a
                key={social.label}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-pink-500/20 to-purple-500/20 border border-pink-500/30 rounded-lg hover:border-pink-500 transition-all relative overflow-hidden group"
                whileHover={{
                  scale: 1.05,
                  boxShadow: '0 0 30px rgba(236, 72, 153, 0.5)',
                  y: -3
                }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 + index * 0.1 }}
              >
                {/* Shine effect */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                  initial={{ x: '-100%' }}
                  whileHover={{ x: '100%' }}
                  transition={{ duration: 0.6 }}
                />
                <social.icon size={20} className="relative z-10" />
                <span className="relative z-10">{social.label}</span>
              </motion.a>
            ))}
          </motion.div>
        </div>

        {/* Right side - Profile Image */}
        <motion.div
          variants={itemVariants}
          className="relative"
        >
          <motion.div
            className="relative z-10"
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            {/* Glowing border effect */}
            <motion.div
              className="absolute -inset-1 bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 rounded-2xl blur-xl opacity-50"
              animate={{
                opacity: [0.3, 0.6, 0.3],
                scale: [1, 1.05, 1]
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />

            {/* Profile image with blend mode */}
            <div className="relative rounded-2xl overflow-hidden border-2 border-pink-500/30">
              <motion.img
                src={profileImage}
                alt="Ujjawal Prakash"
                className="w-full h-auto mix-blend-luminosity hover:mix-blend-normal transition-all duration-500"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1 }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            </div>
          </motion.div>

          {/* Floating elements around the image */}
          <motion.div
            className="absolute -top-10 -right-10 w-20 h-20 bg-pink-500/20 rounded-full blur-2xl"
            animate={{
              y: [0, -20, 0],
              scale: [1, 1.2, 1]
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div
            className="absolute -bottom-10 -left-10 w-32 h-32 bg-purple-500/20 rounded-full blur-2xl"
            animate={{
              y: [0, 20, 0],
              scale: [1, 1.3, 1]
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
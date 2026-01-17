import React, { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { Mail, MapPin, Github, Linkedin, Code2, Send, Heart } from 'lucide-react';

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'github.ujjwal.123@gmail.com',
      link: 'mailto:github.ujjwal.123@gmail.com',
      color: 'from-pink-500 to-rose-500'
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Patna, Bihar',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: Github,
      label: 'GitHub',
      value: 'ujjwal-prakash9661',
      link: 'http://github.com/ujjwal-prakash9661',
      color: 'from-gray-600 to-gray-800'
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'ujjawal9262',
      link: 'https://www.linkedin.com/in/ujjawal9262/',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Code2,
      label: 'LeetCode',
      value: 'ujjwalprakash',
      link: 'https://leetcode.com/u/ujjwalprakash/',
      color: 'from-orange-500 to-yellow-500'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <section id="contact" className="min-h-screen py-20 px-4 flex items-center">
      <div className="max-w-7xl mx-auto w-full">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: -50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.h2
            className="text-4xl md:text-6xl font-bold mb-4"
            animate={{
              backgroundPosition: ['0%', '100%', '0%']
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "linear"
            }}
            style={{
              backgroundImage: 'linear-gradient(to right, #ec4899, #a855f7, #06b6d4)',
              backgroundSize: '200% auto',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}
          >
            Let's Connect
          </motion.h2>
          <motion.p
            className="text-gray-400 text-lg"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.3 }}
          >
            Feel free to reach out for collaborations or just a friendly chat
          </motion.p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Contact Information */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="space-y-6"
          >
            <motion.div
              variants={itemVariants}
              className="mb-8"
            >
              <h3 className="text-2xl font-bold mb-2 text-white">Get In Touch</h3>
              <p className="text-gray-400">
                I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
              </p>
            </motion.div>

            {contactInfo.map((item, index) => (
              <motion.div
                key={item.label}
                variants={itemVariants}
                className="group"
              >
                {item.link ? (
                  <motion.a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-4 rounded-xl bg-gradient-to-br from-gray-900/50 to-gray-800/50 border border-gray-700/50 hover:border-pink-500/30 transition-all"
                    whileHover={{
                      scale: 1.02,
                      boxShadow: '0 0 25px rgba(236, 72, 153, 0.2)'
                    }}
                  >
                    <motion.div
                      className={`p-3 rounded-lg bg-gradient-to-br ${item.color}`}
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <item.icon className="text-white" size={24} />
                    </motion.div>
                    <div>
                      <p className="text-sm text-gray-400">{item.label}</p>
                      <p className="text-white font-medium">{item.value}</p>
                    </div>
                  </motion.a>
                ) : (
                  <div className="flex items-center gap-4 p-4 rounded-xl bg-gradient-to-br from-gray-900/50 to-gray-800/50 border border-gray-700/50">
                    <motion.div
                      className={`p-3 rounded-lg bg-gradient-to-br ${item.color}`}
                      animate={{
                        scale: [1, 1.1, 1]
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: index * 0.2
                      }}
                    >
                      <item.icon className="text-white" size={24} />
                    </motion.div>
                    <div>
                      <p className="text-sm text-gray-400">{item.label}</p>
                      <p className="text-white font-medium">{item.value}</p>
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </motion.div>

          {/* CTA Card */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
          >
            <div className="relative p-8 rounded-2xl bg-gradient-to-br from-gray-900/50 to-gray-800/50 border border-gray-700/50 backdrop-blur-sm overflow-hidden">
              {/* Animated background */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-pink-500/10 via-purple-500/10 to-cyan-500/10"
                animate={{
                  opacity: [0.3, 0.5, 0.3]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />

              <div className="relative z-10">
                <motion.div
                  className="inline-flex p-4 rounded-2xl bg-gradient-to-br from-pink-500 to-purple-500 mb-6"
                  animate={{
                    rotate: [0, 10, 0, -10, 0]
                  }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  <Send className="text-white" size={32} />
                </motion.div>

                <h3 className="text-3xl font-bold mb-4 text-white">
                  Ready to work together?
                </h3>
                <p className="text-gray-400 mb-8 leading-relaxed">
                  I'm currently available for freelance work and full-time opportunities. 
                  Let's create something amazing together!
                </p>

                <motion.a
                  href="mailto:github.ujjwal.123@gmail.com"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-pink-500 to-purple-500 rounded-xl font-semibold text-white"
                  whileHover={{
                    scale: 1.05,
                    boxShadow: '0 0 30px rgba(236, 72, 153, 0.5)'
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  Send me an email
                  <Send size={18} />
                </motion.a>

                {/* Floating elements */}
                <motion.div
                  className="absolute -top-6 -right-6 w-24 h-24 bg-pink-500/20 rounded-full blur-2xl"
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.3, 0.5, 0.3]
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
                <motion.div
                  className="absolute -bottom-6 -left-6 w-32 h-32 bg-purple-500/20 rounded-full blur-2xl"
                  animate={{
                    scale: [1, 1.3, 1],
                    opacity: [0.3, 0.5, 0.3]
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 0.5
                  }}
                />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.div
          className="mt-20 text-center"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 1 }}
        >
          <motion.p
            className="text-gray-500 flex items-center justify-center gap-2"
            animate={{
              opacity: [0.5, 1, 0.5]
            }}
            transition={{
              duration: 3,
              repeat: Infinity
            }}
          >
            Built with <Heart className="text-pink-500" size={16} fill="currentColor" /> by Ujjawal Prakash
          </motion.p>
          <p className="text-gray-600 text-sm mt-2">© 2026 All rights reserved</p>
        </motion.div>
      </div>
    </section>
  );
}

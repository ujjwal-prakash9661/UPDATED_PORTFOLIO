import React, { useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import { Code, Palette, Server, Database, Wrench, GitBranch, Shield, Cloud } from 'lucide-react';

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [hoveredCard, setHoveredCard] = useState(null);

  const skillCategories = [
    {
      title: 'Programming Languages',
      icon: Code,
      gradient: 'from-pink-500 via-rose-500 to-red-500',
      iconBg: 'bg-gradient-to-br from-pink-500 to-rose-600',
      skills: ['JavaScript', 'TypeScript', 'Python', 'PHP', 'C', 'C++', 'Java']
    },
    {
      title: 'Frontend Technologies',
      icon: Palette,
      gradient: 'from-purple-500 via-violet-500 to-pink-500',
      iconBg: 'bg-gradient-to-br from-purple-500 to-pink-600',
      skills: ['Next.js', 'React.js', 'CSS', 'SCSS', 'Tailwind CSS', 'Bootstrap']
    },
    {
      title: 'Backend Frameworks',
      icon: Server,
      gradient: 'from-cyan-500 via-blue-500 to-indigo-500',
      iconBg: 'bg-gradient-to-br from-cyan-500 to-blue-600',
      skills: ['Node.js', 'Express.js']
    },
    {
      title: 'Databases',
      icon: Database,
      gradient: 'from-green-500 via-emerald-500 to-teal-500',
      iconBg: 'bg-gradient-to-br from-green-500 to-emerald-600',
      skills: ['MongoDB', 'MySQL']
    },
    {
      title: 'Tools & Testing',
      icon: Wrench,
      gradient: 'from-orange-500 via-amber-500 to-yellow-500',
      iconBg: 'bg-gradient-to-br from-orange-500 to-red-600',
      skills: ['Postman', 'VS Code', 'Visual Studio', 'Android Studio']
    },
    {
      title: 'Version Control',
      icon: GitBranch,
      gradient: 'from-violet-500 via-purple-500 to-fuchsia-500',
      iconBg: 'bg-gradient-to-br from-violet-500 to-purple-600',
      skills: ['Git', 'GitHub']
    },
    {
      title: 'Authentication',
      icon: Shield,
      gradient: 'from-yellow-500 via-orange-500 to-red-500',
      iconBg: 'bg-gradient-to-br from-yellow-500 to-orange-600',
      skills: ['JWT', 'bcrypt', 'OAuth', 'Passport.js']
    },
    {
      title: 'DevOps & Deployment',
      icon: Cloud,
      gradient: 'from-blue-500 via-cyan-500 to-teal-500',
      iconBg: 'bg-gradient-to-br from-blue-500 to-cyan-600',
      skills: ['Docker', 'Render', 'Vercel', 'Netlify', 'AWS']
    }
  ];

  return (
    <section id="skills" className="min-h-screen py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: -50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.h2
            className="text-5xl md:text-7xl font-bold mb-6"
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
            Skills & Technologies
          </motion.h2>
          <motion.p
            className="text-gray-400 text-xl max-w-3xl mx-auto"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.3 }}
          >
            A comprehensive toolkit for building modern web applications
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 50, rotateX: -15 }}
              animate={isInView ? {
                opacity: 1,
                y: 0,
                rotateX: 0
              } : {}}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
                type: "spring",
                stiffness: 100
              }}
              onHoverStart={() => setHoveredCard(index)}
              onHoverEnd={() => setHoveredCard(null)}
              className="group relative"
              style={{ perspective: '1000px' }}
            >
              <motion.div
                className="relative h-full rounded-3xl overflow-hidden"
                animate={{
                  rotateY: hoveredCard === index ? 5 : 0,
                  rotateX: hoveredCard === index ? 5 : 0,
                  z: hoveredCard === index ? 50 : 0
                }}
                transition={{ duration: 0.3 }}
                style={{ transformStyle: 'preserve-3d' }}
              >
                {/* Glowing border effect */}
                <motion.div
                  className={`absolute -inset-[2px] rounded-3xl bg-gradient-to-br ${category.gradient} opacity-0 blur-xl pointer-events-none`}
                  animate={{
                    opacity: hoveredCard === index ? 0.8 : 0
                  }}
                  transition={{ duration: 0.3 }}
                />

                {/* Main card */}
                <div className="relative h-full p-6 rounded-3xl bg-gradient-to-br from-gray-900/90 to-gray-950/90 border border-gray-800/50 backdrop-blur-xl">
                  {/* Animated gradient overlay */}
                  <motion.div
                    className={`absolute inset-0 bg-gradient-to-br ${category.gradient} opacity-0 pointer-events-none`}
                    animate={{
                      opacity: hoveredCard === index ? 0.1 : 0
                    }}
                    transition={{ duration: 0.3 }}
                  />

                  {/* Icon with 3D effect */}
                  <motion.div
                    className="relative mb-6"
                    animate={{
                      rotateY: hoveredCard === index ? 360 : 0,
                      scale: hoveredCard === index ? 1.1 : 1
                    }}
                    transition={{ duration: 0.6 }}
                  >
                    <motion.div
                      className={`inline-flex p-4 rounded-2xl ${category.iconBg} shadow-2xl`}
                      animate={{
                        boxShadow: hoveredCard === index
                          ? `0 20px 40px -10px ${category.gradient.split(' ')[1].replace('via-', 'rgb(')}88`
                          : '0 10px 20px -5px rgba(0,0,0,0.5)'
                      }}
                    >
                      <category.icon className="text-white" size={32} />
                    </motion.div>

                    {/* Floating particles around icon */}
                    {hoveredCard === index && (
                      <>
                        {[...Array(6)].map((_, i) => (
                          <motion.div
                            key={i}
                            className={`absolute w-2 h-2 rounded-full bg-gradient-to-r ${category.gradient}`}
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{
                              opacity: [0, 1, 0],
                              scale: [0, 1.5, 0],
                              x: Math.cos((i * Math.PI) / 3) * 40,
                              y: Math.sin((i * Math.PI) / 3) * 40
                            }}
                            transition={{
                              duration: 1,
                              repeat: Infinity,
                              delay: i * 0.1
                            }}
                            style={{
                              top: '50%',
                              left: '50%'
                            }}
                          />
                        ))}
                      </>
                    )}
                  </motion.div>

                  {/* Title */}
                  <motion.h3
                    className="text-xl font-bold mb-4 text-white relative z-10"
                    animate={{
                      color: hoveredCard === index ? '#ec4899' : '#ffffff'
                    }}
                  >
                    {category.title}
                  </motion.h3>

                  {/* Skills with stagger animation */}
                  <div className="flex flex-wrap gap-2 relative z-10">
                    {category.skills.map((skill, skillIndex) => (
                      <motion.span
                        key={skill}
                        className="px-3 py-1.5 text-sm rounded-full bg-gray-800/70 border border-gray-700/50 text-gray-300 backdrop-blur-sm"
                        initial={{ opacity: 0, scale: 0 }}
                        animate={isInView ? {
                          opacity: 1,
                          scale: 1
                        } : {}}
                        transition={{
                          delay: index * 0.1 + skillIndex * 0.05,
                          duration: 0.3
                        }}
                        whileHover={{
                          scale: 1.15,
                          backgroundColor: 'rgba(236, 72, 153, 0.2)',
                          borderColor: 'rgba(236, 72, 153, 0.6)',
                          color: '#ffffff',
                          y: -2
                        }}
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>

                  {/* Shine effect on hover */}
                  <motion.div
                    className="absolute inset-0 rounded-3xl pointer-events-none"
                    style={{
                      background: 'linear-gradient(45deg, transparent 30%, rgba(255,255,255,0.1) 50%, transparent 70%)',
                      backgroundSize: '200% 200%'
                    }}
                    animate={{
                      backgroundPosition: hoveredCard === index ? ['0% 0%', '200% 200%'] : '0% 0%'
                    }}
                    transition={{ duration: 0.6 }}
                  />
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Additional Info with pulsing animation */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.2 }}
        >
          <motion.div
            className="inline-block relative"
            animate={{
              scale: [1, 1.02, 1]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <div className="px-8 py-4 bg-gradient-to-r from-pink-500/10 via-purple-500/10 to-cyan-500/10 border border-pink-500/30 rounded-full backdrop-blur-sm">
              <p className="text-gray-300 text-lg">
                Also experienced with <span className="text-pink-400 font-bold">Redux</span> and{' '}
                <span className="text-purple-400 font-bold">React Context</span> for state management
              </p>
            </div>

            {/* Animated rings */}
            <motion.div
              className="absolute inset-0 rounded-full border-2 border-pink-500/30"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.5, 0, 0.5]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeOut"
              }}
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

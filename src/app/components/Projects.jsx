import React, { useRef, useState } from 'react';
import { motion, useInView, useMotionValue, useSpring, useTransform } from 'motion/react';
import { ExternalLink, Github, Rocket, Book, Radar, Archive, Sparkles, Calendar, ArrowRight } from 'lucide-react';

const ProjectCard = ({ project, index }) => {
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["7.5deg", "-7.5deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-7.5deg", "7.5deg"]);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;

    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setIsHovered(false);
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 100, rotateX: -20 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{
        duration: 0.8,
        delay: index * 0.2,
        type: "spring",
        stiffness: 100
      }}
      style={{
        perspective: '1000px',
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d'
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      className="group relative h-full"
    >
      {/* Outer glow */}
      <motion.div
        className={`absolute -inset-[3px] rounded-3xl bg-gradient-to-br ${project.color} blur-2xl`}
        animate={{
          opacity: isHovered ? 0.6 : 0
        }}
        transition={{ duration: 0.3 }}
      />

      {/* Main card */}
      <motion.div
        className="relative h-full rounded-3xl overflow-hidden bg-gradient-to-br from-gray-900 via-gray-900 to-gray-950 border border-gray-800"
        animate={{
          borderColor: isHovered ? 'rgba(236, 72, 153, 0.5)' : 'rgba(55, 65, 81, 1)',
          scale: isHovered ? 1.03 : 1
        }}
        transition={{ duration: 0.3 }}
        style={{
          transformStyle: 'preserve-3d',
          transform: 'translateZ(50px)'
        }}
      >
        {/* Animated gradient overlay */}
        <motion.div
          className={`absolute inset-0 bg-gradient-to-br ${project.color} pointer-events-none`}
          animate={{
            opacity: isHovered ? 0.15 : 0
          }}
          transition={{ duration: 0.4 }}
        />

        {/* Content */}
        <div className="relative p-8 h-full flex flex-col" style={{ transform: 'translateZ(75px)' }}>
          {/* Category badge with 3D pop */}
          <motion.div
            className="flex items-center gap-3 mb-6"
            animate={{
              y: isHovered ? -5 : 0
            }}
            transition={{ duration: 0.3 }}
          >
            <motion.div
              className={`px-4 py-1.5 rounded-full bg-gradient-to-r ${project.color} text-white text-xs font-bold uppercase tracking-wider shadow-lg`}
              animate={{
                scale: isHovered ? 1.05 : 1,
                boxShadow: isHovered
                  ? '0 10px 30px -5px rgba(236, 72, 153, 0.5)'
                  : '0 4px 10px -2px rgba(0, 0, 0, 0.3)'
              }}
            >
              {project.category}
            </motion.div>
          </motion.div>

          {/* Icon with 3D rotation */}
          <motion.div
            className="mb-6"
            animate={{
              rotateY: isHovered ? 360 : 0,
              scale: isHovered ? 1.1 : 1
            }}
            transition={{ duration: 0.6 }}
          >
            <div className={`inline-flex p-5 rounded-2xl bg-gradient-to-br ${project.color} shadow-2xl`}>
              <project.icon className="text-white" size={36} />
            </div>
          </motion.div>

          {/* Title with gradient on hover */}
          <motion.h3
            className="text-3xl font-bold mb-4 relative"
            animate={{
              backgroundImage: isHovered
                ? `linear-gradient(to right, ${project.color.split(' ')[1]}, ${project.color.split(' ')[3]})`
                : 'none',
              WebkitBackgroundClip: isHovered ? 'text' : 'border-box',
              WebkitTextFillColor: isHovered ? 'transparent' : '#ffffff',
              y: isHovered ? -3 : 0
            }}
            transition={{ duration: 0.3 }}
          >
            {project.title}
          </motion.h3>

          {/* Description */}
          <motion.p
            className="text-gray-400 mb-6 leading-relaxed flex-grow"
            animate={{
              color: isHovered ? '#d1d5db' : '#9ca3af'
            }}
          >
            {project.description}
          </motion.p>

          {/* Tech stack with animated appearance */}
          <div className="flex flex-wrap gap-2 mb-8">
            {project.tech.map((tech, techIndex) => (
              <motion.span
                key={tech}
                className="px-4 py-2 text-sm rounded-xl bg-gray-800/80 border border-gray-700 text-gray-300 font-medium backdrop-blur-sm"
                initial={{ opacity: 0, scale: 0, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{
                  delay: index * 0.2 + techIndex * 0.1,
                  duration: 0.4,
                  type: "spring"
                }}
                whileHover={{
                  scale: 1.1,
                  backgroundColor: 'rgba(236, 72, 153, 0.2)',
                  borderColor: 'rgba(236, 72, 153, 0.6)',
                  color: '#ffffff',
                  y: -3,
                  boxShadow: '0 5px 15px -3px rgba(236, 72, 153, 0.3)'
                }}
              >
                {tech}
              </motion.span>
            ))}
          </div>

          {/* Action buttons with enhanced hover */}
          <div className="flex gap-4">
            <motion.a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r ${project.color} rounded-xl font-bold text-white relative overflow-hidden group/btn`}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
              animate={{
                boxShadow: isHovered
                  ? '0 15px 35px -5px rgba(236, 72, 153, 0.5)'
                  : '0 5px 15px -3px rgba(0, 0, 0, 0.3)'
              }}
            >
              {/* Shine effect */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                initial={{ x: '-100%' }}
                animate={{ x: isHovered ? '100%' : '-100%' }}
                transition={{ duration: 0.6 }}
              />
              <ExternalLink size={18} />
              <span className="relative z-10">Live Demo</span>
              <motion.div
                animate={{ x: isHovered ? 3 : 0 }}
                transition={{ duration: 0.3 }}
              >
                <ArrowRight size={18} />
              </motion.div>
            </motion.a>

            <motion.a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-6 py-3 bg-gray-800 border border-gray-700 rounded-xl font-bold text-white relative overflow-hidden"
              whileHover={{
                scale: 1.05,
                y: -2,
                backgroundColor: 'rgba(55, 65, 81, 0.8)',
                borderColor: 'rgba(236, 72, 153, 0.5)',
                boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.4)'
              }}
              whileTap={{ scale: 0.98 }}
            >
              <Github size={18} />
              <span>Code</span>
            </motion.a>
          </div>
        </div>

        {/* Scan line effect */}
        <motion.div
          className="absolute inset-0 opacity-0 pointer-events-none"
          animate={{
            opacity: isHovered ? [0, 0.1, 0] : 0
          }}
          transition={{
            duration: 2,
            repeat: isHovered ? Infinity : 0,
            ease: "linear"
          }}
        >
          <motion.div
            className="absolute inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-pink-500 to-transparent"
            animate={{
              y: isHovered ? [0, 600] : 0
            }}
            transition={{
              duration: 2,
              repeat: isHovered ? Infinity : 0,
              ease: "linear"
            }}
          />
        </motion.div>

        {/* Corner accents */}
        <motion.div
          className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-pink-500/20 to-transparent rounded-3xl pointer-events-none"
          animate={{
            opacity: isHovered ? 1 : 0,
            scale: isHovered ? 1 : 0.8
          }}
          transition={{ duration: 0.3 }}
        />
        <motion.div
          className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-purple-500/20 to-transparent rounded-3xl pointer-events-none"
          animate={{
            opacity: isHovered ? 1 : 0,
            scale: isHovered ? 1 : 0.8
          }}
          transition={{ duration: 0.3 }}
        />
      </motion.div>
    </motion.div>
  );
};

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const projects = [
    {
      title: 'NEXUS',
      icon: Rocket,
      description: 'A futuristic Bio-Secured Ecosystem login interface featuring biometric authentication via camera and Google integration. Advanced "Neural Protocols" showcasing modern UI design and robust web security implementation.',
      tech: ['MERN Stack', 'Biometric Auth', 'OAuth'],
      liveUrl: 'https://nexus-ztlg.onrender.com/login',
      githubUrl: 'https://github.com/ujjwal-prakash9661/NEXUS',
      color: 'from-pink-500 to-rose-600',
      category: 'Full Stack'
    },
    {
      title: 'Dev-Trial',
      icon: Book,
      description: 'Turn daily learnings into a habit and showcase real progress — a journal that evolves into your living portfolio. Track your development journey and make learning visible.',
      tech: ['MERN Stack', 'Portfolio', 'Journaling'],
      liveUrl: 'https://dev-trial-1.onrender.com/',
      githubUrl: 'https://github.com/ujjwal-prakash9661/Dev-Trial',
      color: 'from-purple-500 to-pink-600',
      category: 'Full Stack'
    },
    {
      title: 'Intern-Radar',
      icon: Radar,
      description: 'InternRadar is a web platform for discovering and applying to internships with smart recommendations and GitHub integration. Helps students find opportunities tailored to their skills and interests.',
      tech: ['MERN Stack', 'GitHub API', 'Recommendations'],
      liveUrl: 'https://internship-web-app-42i2.onrender.com/',
      githubUrl: 'https://github.com/ujjwal-prakash9661/internship-web-app',
      color: 'from-cyan-500 to-blue-600',
      category: 'Full Stack'
    },
    {
      title: 'PROMPT-VAULT',
      icon: Archive,
      description: 'Prompt Vault helps users store, organize, and reuse AI prompts efficiently. Improves workflow speed and productivity by centralizing reusable prompts for AI interactions.',
      tech: ['MERN Stack', 'AI Tools', 'Organization'],
      liveUrl: 'https://prompt-vault-wnpk.onrender.com',
      githubUrl: 'https://github.com/ujjwal-prakash9661/prompt-vault',
      color: 'from-green-500 to-emerald-600',
      category: 'Full Stack'
    },
    {
      title: 'RARE BEAUTY',
      icon: Sparkles,
      description: 'Frontend web project replicating the official Rare Beauty website design. Delivers a responsive and aesthetic user experience using modern web technologies.',
      tech: ['React', 'CSS', 'Responsive Design'],
      liveUrl: 'https://real-beauty-final.vercel.app/',
      githubUrl: 'https://github.com/ujjwal-prakash9661/Real-Beauty-Final',
      color: 'from-orange-500 to-red-600',
      category: 'Frontend'
    },
    {
      title: 'DIWALI PAGE',
      icon: Calendar,
      description: 'A responsive, interactive web page dedicated to Diwali, featuring custom CSS animations, festive UI design, and seamless deployment on Vercel.',
      tech: ['HTML', 'CSS', 'Animations'],
      liveUrl: 'https://diwali-page-updated.vercel.app/',
      githubUrl: 'https://github.com/ujjwal-prakash9661/diwali-page-updated/',
      color: 'from-yellow-500 to-orange-600',
      category: 'Frontend'
    }
  ];

  return (
    <section id="projects" className="min-h-screen py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: -50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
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
            Featured Projects
          </motion.h2>
          <motion.p
            className="text-gray-400 text-xl max-w-3xl mx-auto"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.3 }}
          >
            Showcasing real-world applications and creative solutions with cutting-edge technologies
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

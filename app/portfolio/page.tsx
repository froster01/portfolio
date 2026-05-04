'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { experiences, education, skills, projects } from './data';

export default function PortfolioPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });
  const scale = useSpring(useTransform(scrollYProgress, [0, 0.5], [1, 0.95]), { stiffness: 100, damping: 30 });
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.6], [1, 0.8, 0]);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: (e.clientX / window.innerWidth - 0.5) * 20, y: (e.clientY / window.innerHeight - 0.5) * 20 });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div ref={containerRef} className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Grain overlay */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-50" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
      }} />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center px-4 sm:px-6 md:px-12 lg:px-24 py-16 sm:py-20">
        <motion.div
          style={{ scale, opacity }}
          className="w-full max-w-7xl mx-auto"
        >
          {/* Decorative line */}
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "150px" }}
            transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="h-0.5 bg-linear-to-r from-accent to-transparent mb-6"
          />

          <div className="grid lg:grid-cols-12 gap-6 md:gap-8 items-end">
            <div className="lg:col-span-8">
              <motion.div
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="text-accent text-xs sm:text-sm md:text-base tracking-[0.2em] sm:tracking-[0.3em] uppercase mb-3 sm:mb-4 font-medium">
                  Available for opportunities
                </p>
                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-[10rem] leading-[0.95] sm:leading-[0.9] tracking-tighter font-bold">
                  <span className="block">SYAFIQ AIMAN</span>
                  <span className="block text-accent">DANISH ZAKARIA</span>
                </h1>
              </motion.div>
            </div>
            <div className="lg:col-span-4 lg:pb-4">
              <motion.p
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="text-base sm:text-lg md:text-xl lg:text-2xl text-muted leading-relaxed max-w-md"
              >
                Full Stack Developer specialized in Ruby on Rails & Modern Web Technologies
              </motion.p>
            </div>
          </div>
        </motion.div>

        {/* Scroll indicator - outside scaled container */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-8 sm:bottom-12 left-4 sm:left-6 md:left-12 lg:left-24"
        >
          <div className="flex items-center gap-3 sm:gap-4 text-[#666] text-xs sm:text-sm tracking-wider">
            <span>SCROLL</span>
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              className="w-px h-8 sm:h-12 bg-accent"
            />
          </div>
        </motion.div>

        {/* Floating accent */}
        <motion.div
          animate={{
            x: mousePosition.x * -0.5,
            y: mousePosition.y * -0.5
          }}
          transition={{ type: "spring", stiffness: 150, damping: 20 }}
          className="absolute top-1/4 right-[5%] sm:right-[10%] w-48 h-48 sm:w-64 sm:h-64 bg-accent rounded-full blur-[100px] sm:blur-[150px] opacity-20 pointer-events-none"
        />
      </section>

      {/* About Section */}
      <section className="relative py-20 sm:py-24 md:py-32 px-4 sm:px-6 md:px-12 lg:px-24">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-12 gap-8 md:gap-12 lg:gap-16">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5 mb-6 md:mb-0"
            >
              <span className="text-accent text-xs sm:text-sm tracking-[0.2em] sm:tracking-[0.3em] uppercase">01</span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mt-3 sm:mt-4 tracking-tighter">About</h2>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7"
            >
              <p className="text-xl sm:text-2xl md:text-3xl text-muted leading-relaxed mb-6 sm:mb-8">
                Software Developer with 2+ years building web applications, Discord bots, and desktop solutions.
              </p>
              <p className="text-base sm:text-lg md:text-xl text-[#666] leading-relaxed mb-4 sm:mb-6">
                Proficient in Ruby on Rails, JavaScript, Python, and C# with PostgreSQL, MySQL, MongoDB, and cloud deployment. Experienced in database optimization, authentication systems, and scalable applications.
              </p>
              <p className="text-base sm:text-lg md:text-xl text-[#666] leading-relaxed">
                Currently working as a Ruby on Rails Engineer at Bateriku.com, developing backend features for rider and order management systems, optimizing database queries, and building RESTful APIs.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="relative py-20 sm:py-24 md:py-32 px-4 sm:px-6 md:px-12 lg:px-24 bg-[#0f0f0f]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-12 sm:mb-16 md:mb-20"
          >
            <span className="text-accent text-xs sm:text-sm tracking-[0.2em] sm:tracking-[0.3em] uppercase">02</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mt-3 sm:mt-4 tracking-tighter">Experience</h2>
          </motion.div>

          <div className="space-y-1">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group py-8 sm:py-12 border-t border-border hover:border-accent/30 transition-colors cursor-default"
              >
                <div className="grid md:grid-cols-12 gap-4 md:gap-6 items-start">
                  <div className="md:col-span-3">
                    <span className="text-[#666] text-xs sm:text-sm tracking-wider">{exp.period}</span>
                  </div>
                  <div className="md:col-span-9">
                    <h3 className="text-xl sm:text-2xl md:text-3xl font-bold mb-1 sm:mb-2 group-hover:text-accent transition-colors">
                      {exp.role}
                    </h3>
                    <p className="text-muted text-base sm:text-lg mb-3 sm:mb-4">{exp.company}</p>
                    <p className="text-[#666] text-sm sm:text-base leading-relaxed max-w-2xl">
                      {exp.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section className="relative py-20 sm:py-24 md:py-32 px-4 sm:px-6 md:px-12 lg:px-24 bg-[#0f0f0f]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-12 sm:mb-16 md:mb-20"
          >
            <span className="text-accent text-xs sm:text-sm tracking-[0.2em] sm:tracking-[0.3em] uppercase">03</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mt-3 sm:mt-4 tracking-tighter">Education</h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-4 sm:gap-6 md:gap-8">
            {education.map((edu, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group p-5 sm:p-6 md:p-8 border border-border hover:border-accent/30 transition-all duration-300 bg-[#0f0f0f]"
              >
                <span className="text-accent text-xs sm:text-sm tracking-wider">{edu.period}</span>
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold mt-3 sm:mt-4 mb-1 sm:mb-2">{edu.degree}</h3>
                <p className="text-muted text-sm sm:text-base md:text-lg">{edu.institution}</p>
                <p className="text-[#666] text-xs sm:text-sm md:text-base mt-1">{edu.location}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="relative py-20 sm:py-24 md:py-32 px-4 sm:px-6 md:px-12 lg:px-24">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-12 sm:mb-16 md:mb-20"
          >
            <span className="text-accent text-xs sm:text-sm tracking-[0.2em] sm:tracking-[0.3em] uppercase">04</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mt-3 sm:mt-4 tracking-tighter">Skills</h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {skills.map((skillGroup, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group"
              >
                <h3 className="text-accent text-xs sm:text-sm tracking-[0.15em] sm:tracking-[0.2em] uppercase mb-4 sm:mb-6">{skillGroup.category}</h3>
                <ul className="space-y-2 sm:space-y-3">
                  {skillGroup.items.map((skill, i) => (
                    <li
                      key={i}
                      className="text-base sm:text-lg md:text-xl text-muted group-hover:text-foreground transition-colors duration-300"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="relative py-20 sm:py-24 md:py-32 px-4 sm:px-6 md:px-12 lg:px-24">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-12 sm:mb-16 md:mb-20"
          >
            <span className="text-accent text-xs sm:text-sm tracking-[0.2em] sm:tracking-[0.3em] uppercase">05</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mt-3 sm:mt-4 tracking-tighter">Projects</h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                whileHover={{ y: -8 }}
                className="group p-5 sm:p-6 md:p-8 border border-border hover:border-accent/50 transition-all duration-500 bg-[#0f0f0f]"
              >
                <span className="text-accent text-[10px] sm:text-xs tracking-[0.15em] sm:tracking-[0.2em] uppercase">{project.type}</span>
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold mt-3 sm:mt-4 mb-3 sm:mb-4 group-hover:text-accent transition-colors">
                  {project.name}
                </h3>
                <p className="text-muted text-sm sm:text-base leading-relaxed mb-4 sm:mb-6">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-3 sm:mb-4">
                  {project.tech.map((t, i) => (
                    <span
                      key={i}
                      className="px-2 sm:px-3 py-1 text-[10px] sm:text-xs bg-[#1a1a1a] text-[#666] group-hover:bg-accent/10 group-hover:text-accent transition-colors"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                {'link' in project && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs sm:text-sm text-accent hover:text-foreground transition-colors"
                  >
                    View Live
                    <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="relative py-24 sm:py-32 md:py-40 lg:py-48 px-4 sm:px-6 md:px-12 lg:px-24">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-accent text-xs sm:text-sm tracking-[0.2em] sm:tracking-[0.3em] uppercase">06</span>
            <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold mt-6 sm:mt-7 md:mt-8 mb-6 sm:mb-7 md:mb-8 tracking-tighter">
              Let's work<br />together
            </h2>
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-muted mb-8 sm:mb-10 md:mb-12 max-w-2xl mx-auto px-4">
              Available for full-time opportunities. Let's build something great together.
            </p>
            <motion.a
              href="https://wa.me/601151466620"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block px-8 sm:px-10 md:px-12 py-3 sm:py-4 md:py-5 bg-accent text-background font-bold text-sm sm:text-base md:text-lg tracking-wider hover:bg-foreground transition-colors duration-300"
            >
              GET IN TOUCH
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 sm:py-10 md:py-12 px-4 sm:px-6 md:px-12 lg:px-24 border-t border-[#1a1a1a]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 sm:gap-6">
          <p className="text-[#666] text-[10px] sm:text-xs md:text-sm text-center md:text-left">© 2026 Syafiq Aiman Danish Zakaria — Designed & Built with precision</p>
          <div className="flex gap-4 sm:gap-6 md:gap-8 flex-wrap justify-center">
            <a href="mailto:syafiqafro@gmail.com" className="text-muted text-xs sm:text-sm hover:text-accent transition-colors">
              syafiqafro@gmail.com
            </a>
            <a href="tel:+601151466620" className="text-muted text-xs sm:text-sm hover:text-accent transition-colors">
              +60 11-5146 6620
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  SiFlutter, SiDart, SiPython, SiJavascript,
  SiHtml5, SiCss, SiGit, SiMysql, SiPostgresql, SiTailwindcss
} from 'react-icons/si';
import SectionWrapper from '../SectionWrapper';

const techIcons = [
  { icon: SiFlutter, name: 'Flutter', color: '#02569B' },
  { icon: SiDart, name: 'Dart', color: '#0175C2' },
  { icon: SiPython, name: 'Python', color: '#3776AB' },
  { icon: SiJavascript, name: 'JavaScript', color: '#F7DF1E' },
  { icon: SiTailwindcss, name: 'Tailwind', color: '#06B6D4' },
  { icon: SiHtml5, name: 'HTML5', color: '#E34F26' },
  { icon: SiCss, name: 'CSS3', color: '#1572B6' },
  { icon: SiGit, name: 'Git', color: '#F05032' },
  { icon: SiPostgresql, name: 'PostgreSQL', color: '#4169E1' },
  { icon: SiMysql, name: 'MySQL', color: '#4479A1' },
];

const highlights = [
  { label: 'Full-Stack', desc: 'Flutter + FastAPI + PostgreSQL' },
  { label: 'AI-Driven', desc: 'AI-powered wellness & resume tools' },
  { label: 'Team Player', desc: 'Google DevFest & hackathons' },
  { label: 'Fast Learner', desc: 'CGPA 9.00 @ Sandip University' },
];

export default function About() {
  const [ref, inView] = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <SectionWrapper id="about">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        {/* Left: text */}
        <div>
          <div className="section-tag mb-6">About Me</div>
          <h2 className="section-heading" style={{ color: 'var(--text-primary)' }}>
            Building things <br />
            <span className="gradient-text">that matter</span>
          </h2>
          <div className="space-y-4 mb-8" style={{ color: 'var(--text-secondary)' }}>
            
            <p className="text-base leading-relaxed">
             I am a Computer Science undergraduate at <strong style={{ color: 'var(--text-primary)' }}>Sandip University</strong> with a strong focus on AI-driven full-stack development. I enjoy building intelligent products that combine behavioral insights, real-time data, and meaningful user experiences using technologies like React, Node.js, Express, and MongoDB.
            </p>
            <p className="text-base leading-relaxed">
              I am passionate about creating scalable web applications with clean RESTful APIs and secure authentication. Alongside development, I actively explore AI integrations and modern design patterns to build products that are both smart and user-friendly.
            </p>
             
          </div>

          {/* Highlight chips */}
          <div className="grid grid-cols-2 gap-3">
            {highlights.map((h, i) => (
              <motion.div
                key={h.label}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="glass-card p-4 rounded-xl"
              >
                <p className="font-bold text-sm mb-1 gradient-text-green">{h.label}</p>
                <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>{h.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right: tech stack */}
        <div ref={ref}>
          <div className="glass-card rounded-2xl p-8">
            <p className="text-sm font-mono mb-6" style={{ color: 'var(--text-secondary)' }}>
               tech_stack
            </p>
            <div className="grid grid-cols-5 gap-4">
              {techIcons.map((tech, i) => (
                <motion.div
                  key={tech.name}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: i * 0.05, duration: 0.4 }}
                  whileHover={{ scale: 1.15, y: -4 }}
                  className="flex flex-col items-center gap-2 cursor-default group"
                  title={tech.name}
                >
                  <div className="p-3 rounded-xl transition-all duration-200 group-hover:shadow-glow-green"
                    style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border)' }}>
                    <tech.icon size={22} style={{ color: tech.color }} />
                  </div>
                  <span className="text-[10px] text-center font-medium" style={{ color: 'var(--text-secondary)' }}>
                    {tech.name}
                  </span>
                </motion.div>
              ))}
            </div>

            <div className="mt-8 pt-6" style={{ borderTop: '1px solid var(--border)' }}>
              <p className="text-xs font-mono mb-3" style={{ color: 'var(--text-secondary)' }}>core_skills</p>
              <div className="flex flex-wrap gap-2">
                {['Fitbit API', 'Health Connect', 'REST APIs', 'FastAPI', 'AI Integration', 'DSA', 'OOP', 'DBMS'].map(tag => (
                  <span key={tag} className="tech-badge">{tag}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
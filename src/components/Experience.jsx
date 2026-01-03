import React from 'react';
import { motion } from 'framer-motion';

const Experience = () => (
  <motion.section
    className="glass"
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
  >
    <h2>Experience</h2>

    <div className="timeline">
      <div className="timeline-item">
        <span>2025</span>
        <h3>React Developer Intern – Celebal Technologies</h3>
        <p>Built reusable components, hooks, and responsive UIs.</p>
      </div>

      <div className="timeline-item">
        <span>2024</span>
        <h3>Frontend Intern – RichestSoft</h3>
        <p>Worked on real-world React projects and UI debugging.</p>
      </div>
    </div>
  </motion.section>
);

export default Experience;

import React from 'react';
import { motion } from 'framer-motion';

const About = () => (
  <motion.section
    id="about"
    className="glass"
    initial={{ opacity: 0, x: -40 }}
    whileInView={{ opacity: 1, x: 0 }}
  >
    <h2>About Me</h2>
    <p>
      I am a Computer Science undergraduate with a strong foundation in software development, web technologies, and applied AI. I enjoy building clean, scalable, and user-focused applications using modern tools such as React, JavaScript, and REST APIs, with a focus on performance, maintainability, and good engineering practices.

I have hands-on experience as a React Developer Intern, where I worked on developing reusable components, managing application state, implementing responsive user interfaces, and debugging real-world frontend issues. Through internships and academic projects, I have gained practical exposure to frontend development, API integration, and collaborative development workflows.

In addition to web development, I have worked on AI and machine learning projects, which strengthened my analytical thinking and problem-solving skills. I value writing readable and efficient code, learning continuously, and understanding the technical reasoning behind design and implementation decisions.
    </p>
  </motion.section>
);

export default About;

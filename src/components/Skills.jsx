import React from "react";
import { motion } from "framer-motion";

const skillGroups = [
  {
    title: "Frontend Development",
    items: [
      "React.js",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Responsive Web Design",
      "Component-Based Architecture",
    ],
  },
  {
    title: "Backend & APIs",
    items: [
      "REST APIs",
      "Basic Node.js",
      "Express.js (Basics)",
    ],
  },
  {
    title: "Programming Languages",
    items: [
      "C++",
      "Python",
      "Data Structures & Algorithms",
    ],
  },
  {
    title: "AI & Machine Learning",
    items: [
      "Machine Learning Fundamentals",
      "Computer Vision (Project-Based)",
    ],
  },
  {
    title: "Tools & Platforms",
    items: [
      "Git",
      "GitHub",
      "VS Code",
      "Vite",
    ],
  },
];

const Skills = () => (
  <motion.section
    id="skills"
    className="glass"
    initial={{ opacity: 0, x: 40 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
  >
    <h2>Skills</h2>

    <div className="skills">
      {skillGroups.map((group, i) => (
        <div className="card" key={i}>
          <h3>{group.title}</h3>
          <ul>
            {group.items.map((skill, index) => (
              <li key={index}>{skill}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </motion.section>
);

export default Skills;

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const projects = [
  {
    title: "AI Chronic Disease Detection & Management",
    short: "Real-time system for predicting and managing chronic illnesses.",
    description:
      "A real-time chronic illness detection and management system designed to predict diseases such as heart, kidney, and lung conditions using machine learning models. The project involves collecting patient health parameters, preprocessing data, and applying trained ML models to classify disease risk. Based on the prediction results, the system provides severity assessment and basic health recommendations, helping in early detection and better disease management.",
    tech: [
      "Python",
      "Machine Learning",
      "Data Preprocessing",
      "Model Training",
      "Healthcare Datasets",
      "Prediction & Risk Analysis",
    ],
  },
  {
    title: "ThinkSpace",
    short: "Social media platform for sharing thoughts and questions.",
    description:
      "ThinkSpace is a web-based social media platform that allows users to post questions, share thoughts, and interact with others. The application supports user authentication, content posting, and real-time updates using Firebase. The project focuses on building reusable React components, managing application state, and implementing a clean, responsive user interface.",
    tech: [
      "React.js",
      "JavaScript",
      "Firebase",
      "Firestore",
      "Authentication",
      "Responsive Design",
    ],
  },
  {
    title: "TrailVibes",
    short: "Movie and TV show trailer platform using live APIs.",
    description:
      "TrailVibes is a React-based web application that displays movie and TV show trailers by fetching data from live external APIs. Users can browse trending and popular content in real time. The project demonstrates API integration, asynchronous data handling, and dynamic UI rendering with a focus on performance and user experience.",
    tech: [
      "React.js",
      "REST APIs",
      "JavaScript",
      "API Integration",
      "Frontend Development",
    ],
  },
];

const Projects = () => {
  const [activeProject, setActiveProject] = useState(null);

  return (
    <>
      <motion.section
        id="projects"
        className="glass"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2>Projects</h2>

        <div className="projects">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              className="card project-card"
              whileHover={{ scale: 1.04 }}
              onClick={() => setActiveProject(project)}
            >
              <h3>{project.title}</h3>
              <p>{project.short}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* PROJECT MODAL */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            className="project-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
          >
            <motion.div
              className="project-modal"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <h3>{activeProject.title}</h3>
              <p>{activeProject.description}</p>

              <div className="tech-stack">
                {activeProject.tech.map((tech, index) => (
                  <span key={index}>{tech}</span>
                ))}
              </div>

              <button
                className="modal-close"
                onClick={() => setActiveProject(null)}
                aria-label="Close project details"
              >
                ✕
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Projects;

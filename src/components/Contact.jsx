import React from "react";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

const Contact = () => {
  return (
    <motion.section
      id="contact"
      className="glass contact-section"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      <h2>Contact</h2>
      <p className="section-subtext">
        You can connect with me through the platforms below.
      </p>

      <div className="contact-links">
        <a
          href="mailto:komaldeepkaur@gmail.com"
          aria-label="Email"
        >
          <FaEnvelope /> Email
        </a>

        <a
          href="https://www.linkedin.com/in/komaldeep-kaur-kk0647/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaLinkedin /> LinkedIn
        </a>

        <a
          href="https://github.com/Komalkaur01"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaGithub /> GitHub
        </a>
      </div>
    </motion.section>
  );
};

export default Contact;

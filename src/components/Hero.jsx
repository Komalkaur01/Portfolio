import React from "react";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import profile from "../assets/profile.jpg"; // 👈 ADD THIS

const Hero = () => {
  return (
    <section className="hero hero-layout">
      
      {/* LEFT: TEXT CONTENT */}
      <div>
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Komaldeep <span>Kaur</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          React Developer · AI & Web Enthusiast
        </motion.p>

        <motion.div
          className="hero-icons"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <a
            href="https://github.com/Komalkaur01"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <FaGithub />
          </a>

          <a
            href="https://www.linkedin.com/in/komaldeep-kaur-kk0647/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <FaLinkedin />
          </a>

          <a
            href="mailto:komaldeepkaur@gmail.com"
            aria-label="Email"
          >
            <FaEnvelope />
          </a>
        </motion.div>
      </div>

      {/* RIGHT: PROFILE PHOTO */}
      <motion.div
        className="hero-photo-wrapper"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.4 }}
      >
        <div className="hero-photo-glass">
          <img src={profile} alt="Komaldeep Kaur" />
        </div>
      </motion.div>

    </section>
  );
};

export default Hero;

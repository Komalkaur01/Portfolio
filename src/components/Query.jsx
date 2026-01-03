import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const Query = () => {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    // simulate send
    setSent(true);

    // auto close popup
    setTimeout(() => {
      setSent(false);
    }, 3000);

    e.target.reset();
  };

  return (
    <>
      <motion.section
        id="query"
        className="glass query-section"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <div className="query-inner">
          <h2>Have a Question?</h2>
          <p className="section-subtext">
            Feel free to reach out if you have any questions or want to discuss something.
          </p>

          <form className="query-form" onSubmit={handleSubmit}>
            <div className="query-row">
              <input type="text" placeholder="Your Name" required />
              <input type="email" placeholder="Your Email" required />
            </div>

            <textarea placeholder="Your Message" rows="4" required />

            <button type="submit">Send Message</button>
          </form>
        </div>
      </motion.section>

      {/* SUCCESS POPUP */}
      <AnimatePresence>
        {sent && (
          <motion.div
            className="sent-popup"
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20 }}
          >
            ✅ Message sent successfully!
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Query;

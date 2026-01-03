import { motion } from "framer-motion";

export default function BackgroundBlobs() {
  return (
    <div className="background-blobs">
      <motion.div
        className="background-blob blob-1"
        animate={{
          x: [0, 80, -60, 0],
          y: [0, -70, 60, 0],
          borderRadius: [
            "60% 40% 30% 70%",
            "30% 60% 70% 40%",
            "50% 40% 60% 50%",
            "60% 40% 30% 70%",
          ],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="background-blob blob-2"
        animate={{
          x: [0, -70, 60, 0],
          y: [0, 80, -60, 0],
        }}
        transition={{ duration: 40, repeat: Infinity, ease: "easeInOut" }}

      />
    </div>
  );
}

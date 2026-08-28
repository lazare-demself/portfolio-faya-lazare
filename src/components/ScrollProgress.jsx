import { motion, useScroll } from "framer-motion";

function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      className="fixed left-0 top-0 z-[10000] h-1 origin-left bg-gradient-to-r from-red-500 via-purple-500 to-red-500"
      style={{
        scaleX: scrollYProgress,
      }}
    />
  );
}

export default ScrollProgress;
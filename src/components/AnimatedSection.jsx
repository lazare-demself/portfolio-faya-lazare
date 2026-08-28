import { motion } from "framer-motion";
import { slideUp } from "../animations/variants";

function AnimatedSection({
  children,
  className = "",
  variant = slideUp,
}) {
  return (
    <motion.div
      variants={variant}
      initial="hidden"
      whileInView="visible"
      viewport={{
        once: true,
        amount: 0.15,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default AnimatedSection;
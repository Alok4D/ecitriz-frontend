import TechCard from "./TechCard";
import { techData } from "./techData";
import { motion, Variants } from "framer-motion";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, scale: 0.5 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 260,
      damping: 20,
    },
  },
};

export default function Tech() {
  return (
    <div className="max-w-7xl mx-auto">
      <div>
        <h2 className="text-[#F86502] text-5xl font-semibold font-manrope text-center pt-20 pb-15 ">
          39 Technical Parameters
        </h2>
      </div>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 pb-36"
      >
        {techData.map((item) => (
          <motion.div key={item.id} variants={itemVariants}>
            <TechCard
              id={item.id}
              title={item.title}
              image={item.image}
            />
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}

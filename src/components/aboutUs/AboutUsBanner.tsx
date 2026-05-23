"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const AboutUsBanner = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const textVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
      },
    },
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.9, x: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      x: 0,
      transition: {
        duration: 0.8,
      },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="
      flex flex-col-reverse md:flex-row 
      justify-between items-center 
      max-w-7xl mx-auto 
      gap-8 md:gap-13 
      my-8 md:my-15 
      px-4 md:px-0
    "
    >
      {/* Text Section */}
      <div className="flex flex-col w-full md:max-w-195">
        <motion.h2
          variants={textVariants}
          className="
          text-[#161616] 
          text-3xl sm:text-4xl md:text-5xl 
          font-semibold 
          mb-4 md:mb-6 
          leading-tight md:leading-15
        "
        >
          Welcome to your AI-powered Creativity & Innovation Lab
        </motion.h2>

        <motion.span
          variants={textVariants}
          className="
          text-[14px] sm:text-[15px] md:text-[16px] 
          text-[#6D6D6D] 
          mb-6 md:mb-8
        "
        >
          Innovation isn’t just about ideas—it’s about turning them into
          market-ready solutions. This platform combines AI assistance with
          proven, systematic methods like TRIZ to help you move from idea to
          insight, concept, and prototype with confidence, making innovation a
          repeatable process, not a matter of luck.
        </motion.span>
      </div>

      {/* Image Section */}
      <motion.div variants={imageVariants} className="w-full md:w-auto flex justify-center ">
        <Image
          src="/images/aboutUS-image/brain.png"
          alt="Hero Image"
          width={600}
          height={488}
          className="
             max-w-auto md:max-w-112.5 lg:max-w-112.5
            h-auto md:h-75 lg:h-75
            rounded-xl
          "
        />
      </motion.div>
    </motion.div>
  );
};

export default AboutUsBanner;

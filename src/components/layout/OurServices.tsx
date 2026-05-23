"use client";

import { motion } from "framer-motion";

const OurServices = () => {
  return (
    <div className="w-full py-8 sm:py-12 md:py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background Images */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none -z-10">
        <img 
          src="/images/home_service_image/top-image.png" 
          alt="" 
          className="absolute top-0 left-0 w-full object-cover opacity-80"
        />
        <img 
          src="/images/home_service_image/buttom-image.png" 
          alt="" 
          className="absolute bottom-0 left-0 w-full object-cover opacity-80"
        />
      </div>
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header Section */}
        <div className="text-center mb-8 sm:mb-12 md:mb-16">
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[#161616] mb-3 sm:mb-4 px-4">
            Ideal Users Of <span className="text-orange-500">Our Service</span>
          </h1>
          <p className="text-[#6D6D6D] text-sm sm:text-base md:text-lg max-w-3xl mx-auto px-4">
            Our platform is designed to make innovation practical, structured,
            and repeatable.
            <br className="hidden sm:block" />
            <span className="block sm:inline">
              {" "}
              By combining artificial intelligence with proven TRIZ
              methodologies
            </span>
          </p>
        </div>

        {/* First Row - Business Strategists (Image Left) */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 lg:grid-cols-5 gap-4 sm:gap-6 md:gap-8 mb-8 sm:mb-10 md:mb-12 items-stretch"
        >
          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="relative lg:col-span-2 order-1"
          >
            <img
              src="/images/home_service_image/one.jpg"
              alt="Business planning"
              className="w-full h-48 sm:h-56 md:h-64 lg:h-56.25 object-cover rounded-lg shadow-lg"
            />
          </motion.div>
          <motion.div 
            whileHover={{ y: -5 }}
            className="bg-[#F6F6F6] border border-[#E3E3E3] p-4 sm:p-6 md:p-8 rounded-lg lg:col-span-3 order-2 flex flex-col justify-center shadow-sm hover:shadow-md transition-shadow"
          >
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-2 sm:mb-3 md:mb-4">
              Business Strategists and Managers
            </h2>
            <p className="text-[#6D6D6D] text-sm sm:text-base leading-relaxed">
              Business Strategists and Managers use TRIZ Master Services to
              navigate complex business challenges with clarity and structure.
              By combining AI-driven insights with proven TRIZ methodologies,
              the platform helps identify hidden trade-offs, analyze strategic
              options, and resolve conflicts between cost
            </p>
          </motion.div>
        </motion.div>

        {/* Second Row - Business Strategists (Image Right) */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="grid grid-cols-1 lg:grid-cols-5 gap-4 sm:gap-6 md:gap-8 mb-8 sm:mb-10 md:mb-12 items-stretch"
        >
          <motion.div 
            whileHover={{ 
              y: -10,
              transition: { duration: 0.3, ease: "easeOut" }
            }}
            className="bg-[#F6F6F6] border border-[#E3E3E3] p-4 sm:p-6 md:p-8 rounded-lg lg:col-span-3 order-2 lg:order-1 flex flex-col justify-center shadow-sm hover:shadow-xl transition-shadow cursor-default"
          >
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#161616] mb-2 sm:mb-3 md:mb-4">
              Business Strategists and Managers
            </h2>
            <p className="text-[#6D6D6D] text-sm sm:text-base leading-relaxed">
              Business Strategists and Managers use TRIZ Master Services to
              navigate complex business challenges with clarity and structure.
              By combining AI-driven insights with proven TRIZ methodologies,
              the platform helps identify hidden trade-offs, analyze strategic
              options, and resolve conflicts between cost
            </p>
          </motion.div>
          <motion.div 
            whileHover={{ 
              y: -10,
              scale: 1.02,
              transition: { duration: 0.3, ease: "easeOut" }
            }}
            className="relative lg:col-span-2 order-1 lg:order-2 cursor-pointer"
          >
            <img
              src="/images/home_service_image/two.jpg"
              alt="Business meeting"
              className="w-full h-48 sm:h-56 md:h-64 lg:h-56.25 object-cover rounded-lg shadow-lg"
            />
          </motion.div>
        </motion.div>

        {/* Third Row - Educators & Researchers (Image Left) */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="grid grid-cols-1 lg:grid-cols-5 gap-4 sm:gap-6 md:gap-8 items-stretch"
        >
          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="relative lg:col-span-2 order-1"
          >
            <img
              src="/images/home_service_image/three.jpg"
              alt="Educators teaching"
              className="w-full h-48 sm:h-56 md:h-64 lg:h-56.25 object-cover rounded-lg shadow-lg"
            />
          </motion.div>
          <motion.div 
            whileHover={{ y: -5 }}
            className="bg-[#F6F6F6] border border-[#E3E3E3] p-4 sm:p-6 md:p-8 rounded-lg lg:col-span-3 order-2 flex flex-col justify-center shadow-sm hover:shadow-md transition-shadow"
          >
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#161616] mb-2 sm:mb-3 md:mb-4">
              Educators & Researchers
            </h2>
            <p className="text-[#6D6D6D] text-sm sm:text-base leading-relaxed">
              Educators and Researchers use TRIZ Master Services to teach,
              explore, and apply systematic innovation methods with greater
              depth and clarity. The platform supports structured problem
              analysis, contradiction resolution, and knowledge discovery—making
              complex concepts easier to explain, study, and validate.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default OurServices;

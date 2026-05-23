"use client";

import { CheckCircle2, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function PricingSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const headerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      className=" bg-[#f6f6f6] py-16 px-4"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div variants={headerVariants} className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            We Offer <span className="text-orange-500">Affordable Pricing</span>
          </h1>
          <p className="text-gray-600 text-lg">
            Start free today, Explore our platform & services. Then select the
            suitable
            <br />
            plan for you.
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <motion.div 
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end"
        >
          {/* Basic Plan */}
          <motion.div 
            variants={cardVariants}
            whileHover={{ y: -10, scale: 1.02 }}
            className="bg-white rounded-2xl shadow-sm p-8 h-[475px] flex flex-col"
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              Basic
            </h2>
            <div className="text-center mb-8">
              <span className="text-5xl font-bold text-orange-500">Free</span>
            </div>

            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Features
              </h3>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">
                    Access to AI-powered contradiction
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">
                    Explore basic TRIZ principles
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">
                    Create Unlimited contradiction
                  </span>
                </div>
              </div>
            </div>

            <button className="mt-auto w-full py-3 px-6 border-2 border-orange-500 text-orange-500 rounded-lg font-semibold hover:bg-orange-50 transition-colors flex items-center justify-center gap-2">
              Continue With Basic
              <ArrowRight className="w-5 h-5" />
            </button>
          </motion.div>

          {/* Standard Plan */}
          <motion.div 
            variants={cardVariants}
            whileHover={{ y: -10, scale: 1.02 }}
            className="bg-white rounded-2xl shadow-sm p-8 h-full flex flex-col"
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              Standard
            </h2>
            <div className="text-center mb-2">
              <span className="text-5xl font-bold text-orange-500">12$</span>
              <span className="text-gray-600 ml-2">Per month</span>
            </div>

            <div className="mb-8 mt-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Features
              </h3>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">All Basic Features</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">Create new project</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">
                    Create Unlimited contradiction
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">
                    Save project for further research
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">
                    Can edit project anytime you want
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">Training & consultation</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">
                    Advanced analytics & reporting
                  </span>
                </div>
              </div>
            </div>

            <button className="mt-auto w-full py-3 px-6 bg-orange-500 text-white rounded-lg font-semibold hover:bg-orange-600 transition-colors flex items-center justify-center gap-2">
              Continue With Standard
              <ArrowRight className="w-5 h-5" />
            </button>
          </motion.div>

          {/* Pro Plan */}
          <motion.div 
            variants={cardVariants}
            whileHover={{ y: -10, scale: 1.02 }}
            className="bg-white rounded-2xl shadow-sm p-8 h-[475px] flex flex-col"
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              Pro
            </h2>
            <div className="text-center mb-2">
              <span className="text-5xl font-bold text-orange-500">399$</span>
              <span className="text-gray-600 ml-2">Per year</span>
            </div>

            <div className="mb-8 mt-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Features
              </h3>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">All Standard features</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">Buy once for a year</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">
                    Get special discount on yearly plan
                  </span>
                </div>
              </div>
            </div>

            <button className="mt-auto w-full py-3 px-6 border-2 border-orange-500 text-orange-500 rounded-lg font-semibold hover:bg-orange-50 transition-colors flex items-center justify-center gap-2">
              Continue With Pro
              <ArrowRight className="w-5 h-5" />
            </button>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
}

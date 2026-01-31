"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Hero3D from "./components/Hero3D";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.5 },
  },
};

export default function Home() {
  return (
    <div className="min-h-screen bg-[#020617] text-white overflow-hidden selection:bg-blue-500/30">
      {/* Background Glows */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/10 rounded-full blur-[120px]" />
      </div>

      <Hero3D />

      <main className="relative z-10 container mx-auto px-6 pt-32 pb-20 flex flex-col items-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center max-w-4xl"
        >
          <motion.span 
            variants={itemVariants}
            className="px-4 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-sm font-medium mb-6 inline-block"
          >
            Trusted by 5,000+ Founders
          </motion.span>
          
          <motion.h1 
            variants={itemVariants}
            className="text-6xl md:text-8xl font-extrabold tracking-tight mb-8 leading-[1.1]"
          >
            Scale Faster with <br />
            <span className="bg-gradient-to-r from-blue-400 via-indigo-500 to-purple-600 bg-clip-text text-transparent">
              Exclusive SaaS Deals
            </span>
          </motion.h1>

          <motion.p 
            variants={itemVariants}
            className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed"
          >
            Stop overpaying for tools. Access $100k+ in credits for AWS, Stripe, Notion, and more. 
            Built for early-stage teams and indie hackers.
          </motion.p>

          <motion.div 
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Link href="/deals">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(59, 130, 246, 0.4)" }}
                whileTap={{ scale: 0.98 }}
                className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-xl font-bold text-lg transition-colors"
              >
                Explore All Deals
              </motion.button>
            </Link>
            
            <Link href="/login">
              <motion.button
                whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.05)" }}
                whileTap={{ scale: 0.98 }}
                className="border border-gray-700 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all"
              >
                Join the Platform
              </motion.button>
            </Link>
          </motion.div>
        </motion.div>

        {/* Feature Grid */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-32 grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-5xl"
        >
          {[
            { title: "Curated Benefits", desc: "Only high-quality tools that actually help you scale.", icon: "✨" },
            { title: "Verification System", desc: "Unlock premium restricted deals through our vetting process.", icon: "🔒" },
            { title: "One-Click Claim", desc: "No messy paperwork. Get your credits in minutes.", icon: "⚡" },
          ].map((feature, i) => (
            <div 
              key={i} 
              className="p-8 bg-gray-900/50 border border-gray-800 rounded-2xl hover:border-gray-700 transition-colors group"
            >
              <div className="text-3xl mb-4 group-hover:scale-110 transition-transform origin-left">{feature.icon}</div>
              <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
              <p className="text-gray-400">{feature.desc}</p>
            </div>
          ))}
        </motion.div>
      </main>

      {/* Footer Decoration */}
      <div className="mt-20 h-px w-full bg-gradient-to-r from-transparent via-gray-800 to-transparent" />
    </div>
  );
}

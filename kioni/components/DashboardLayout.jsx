import React from "react";
import { motion } from "framer-motion";
import Navbar from "./Navbar";

export default function DashboardLayout({ children }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white p-4 relative overflow-hidden">
      {/* Animated background elements */}
      <motion.div
        className="absolute top-0 right-0 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20"
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20"
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 10, repeat: Infinity, delay: 1 }}
      />

      <div className="relative z-10">
        <header className="mb-6">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <h1 className="text-6xl font-black text-center bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-400 bg-clip-text text-transparent tracking-tight">
              KIONI
            </h1>
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-center text-slate-300 mt-2 text-lg font-medium tracking-wide"
          >
            Intelligence for a Safer, Smarter Africa
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1 }}
            className="flex justify-center mt-3 gap-2"
          >
            <div className="px-3 py-1 rounded-full bg-blue-500 bg-opacity-20 border border-blue-400 text-blue-300 text-xs font-semibold">
              🧠 Contextual Intelligence
            </div>
            <div className="px-3 py-1 rounded-full bg-cyan-500 bg-opacity-20 border border-cyan-400 text-cyan-300 text-xs font-semibold">
              ⚡ Automation Enabled
            </div>
          </motion.div>
        </header>
        <Navbar />
        <main>{children}</main>
      </div>
    </div>
  );
}

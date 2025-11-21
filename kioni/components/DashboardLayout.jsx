import React from "react";
import { motion } from "framer-motion";
import Navbar from "./Navbar";

export default function DashboardLayout({ children }) {
  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-900 to-indigo-700 text-white p-4">
      <header className="mb-6">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-4xl font-bold text-center"
        >
          Kioni V2
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center text-blue-200 mt-2"
        >
          Your AI-powered SME Cybersecurity Autopilot
        </motion.p>
      </header>
      <Navbar />
      <main>{children}</main>
    </div>
  );
}

import React from "react";
import { motion } from "framer-motion";

export default function ScanCard({ title, status, riskScore }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(59,130,246,0.6)" }}
      className="bg-indigo-800 p-5 rounded-xl mb-4 pulse-glow"
    >
      <h2 className="text-xl font-semibold">{title}</h2>
      <p>Status: <span className="font-bold">{status}</span></p>
      <p>Risk Score: <span className="font-bold">{riskScore}</span>/100</p>
    </motion.div>
  );
}

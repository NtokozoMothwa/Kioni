import React from "react";
import { motion } from "framer-motion";

export default function RemediationCard({ issue, suggestion, severity }) {
  const severityColor = severity === "High" ? "bg-red-600" : severity === "Medium" ? "bg-yellow-500" : "bg-green-500";

  return (
    <motion.div
      whileHover={{ scale: 1.03, boxShadow: "0 0 25px rgba(59,130,246,0.7)" }}
      className={`p-4 rounded-lg ${severityColor} text-white mb-4 pulse-glow`}
    >
      <h3 className="font-bold text-lg">{issue}</h3>
      <p className="mt-1">{suggestion}</p>
      <p className="mt-2 font-semibold">Severity: {severity}</p>
    </motion.div>
  );
}

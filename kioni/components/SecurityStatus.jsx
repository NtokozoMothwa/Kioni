import React from "react";
import { motion } from "framer-motion";

export default function SecurityStatus({ status = "Protected", issues = 0 }) {
  const isSecure = status === "Protected";
  const bgColor = isSecure ? "from-green-600 to-emerald-700" : "from-red-600 to-rose-700";
  const textColor = isSecure ? "text-green-200" : "text-red-200";

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className={`bg-gradient-to-r ${bgColor} p-6 rounded-xl shadow-xl overflow-hidden relative`}
    >
      <motion.div
        className="absolute inset-0 opacity-30"
        animate={{
          backgroundPosition: ["0% 0%", "100% 100%"],
        }}
        transition={{ duration: 20, repeat: Infinity }}
        style={{
          backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
        }}
      />
      <div className="relative z-10">
        <motion.div
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="flex items-center gap-3 mb-2"
        >
          <motion.div
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-3 h-3 rounded-full bg-white"
          />
          <h3 className="text-white text-xl font-bold">{status}</h3>
        </motion.div>
        <p className={`${textColor} text-sm`}>
          {issues > 0 ? `${issues} issues detected` : "No security issues detected"}
        </p>
      </div>
    </motion.div>
  );
}

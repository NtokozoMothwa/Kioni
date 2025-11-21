import DashboardLayout from "../components/DashboardLayout";
import { useState } from "react";
import { motion } from "framer-motion";

export default function ScanPage() {
  const [target, setTarget] = useState("");
  const [scans, setScans] = useState([]);

  const handleScan = async () => {
    if (!target) return;
    // Placeholder API call
    const dummyScan = {
      title: target,
      status: "Scanning...",
      riskScore: Math.floor(Math.random() * 100),
    };
    setScans([dummyScan, ...scans]);
    setTarget("");
  };

  return (
    <DashboardLayout>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="max-w-md mx-auto mb-6"
      >
        <input
          type="text"
          placeholder="Enter website or server IP"
          value={target}
          onChange={(e) => setTarget(e.target.value)}
          className="w-full p-3 rounded-md text-black"
        />
        <button
          onClick={handleScan}
          className="mt-3 w-full bg-blue-500 hover:bg-blue-600 p-3 rounded-md font-bold text-white"
        >
          Start Scan
        </button>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {scans.map((scan, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2 }}
            className="bg-indigo-800 p-5 rounded-xl pulse-glow"
          >
            <h2 className="text-xl font-semibold">{scan.title}</h2>
            <p>Status: <span className="font-bold">{scan.status}</span></p>
            <p>Risk Score: <span className="font-bold">{scan.riskScore}</span>/100</p>
          </motion.div>
        ))}
      </div>
    </DashboardLayout>
  );
}

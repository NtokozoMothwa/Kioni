import DashboardLayout from "../components/DashboardLayout";
import { useState } from "react";
import { motion } from "framer-motion";

export default function ScanPage() {
  const [target, setTarget] = useState("");
  const [scans, setScans] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleScan = async () => {
    if (!target) {
      setError("Please enter a target IP or domain");
      return;
    }

    setLoading(true);
    setError("");

    try {
      // Call Next.js API route which bridges to Flask backend
      const response = await fetch("/api/scan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ target }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Scan failed");
      }

      // Add scan result to list
      setScans([
        {
          title: target,
          status: "Complete",
          riskScore: data.riskScore,
          openPorts: data.openPorts,
          timestamp: data.timestamp,
        },
        ...scans,
      ]);

      setTarget("");
    } catch (err) {
      setError(err.message || "An error occurred during the scan");
      console.error("Scan error:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !loading) {
      handleScan();
    }
  };

  return (
    <DashboardLayout>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="max-w-md mx-auto mb-6"
      >
        <h2 className="text-2xl font-bold mb-4">Network Security Scan</h2>
        
        <input
          type="text"
          placeholder="Enter website or server IP"
          value={target}
          onChange={(e) => setTarget(e.target.value)}
          onKeyPress={handleKeyPress}
          disabled={loading}
          className="w-full p-3 rounded-md text-black disabled:opacity-50"
        />

        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-3 p-3 bg-red-500 text-white rounded-md text-sm"
          >
            {error}
          </motion.div>
        )}

        <button
          onClick={handleScan}
          disabled={loading}
          className="mt-3 w-full bg-blue-500 hover:bg-blue-600 disabled:bg-gray-500 p-3 rounded-md font-bold text-white transition-all"
        >
          {loading ? "Scanning..." : "Start Scan"}
        </button>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {scans.map((scan, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2 }}
            className="bg-gradient-to-br from-indigo-800 to-indigo-900 p-5 rounded-xl pulse-glow border border-indigo-600"
          >
            <div className="flex justify-between items-start mb-3">
              <h2 className="text-xl font-semibold text-blue-300">{scan.title}</h2>
              <span className="text-xs bg-green-600 px-2 py-1 rounded">✓ {scan.status}</span>
            </div>
            <p className="mb-2">Open Ports: <span className="font-bold text-cyan-300">{scan.openPorts}</span></p>
            <p className="mb-3">Risk Score: <span className="font-bold text-orange-300">{scan.riskScore}</span>/100</p>
            <p className="text-xs text-gray-400">{new Date(scan.timestamp).toLocaleString()}</p>
          </motion.div>
        ))}
      </div>

      {scans.length === 0 && !loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12 text-gray-400"
        >
          <p>No scans performed yet. Enter a target above to begin.</p>
        </motion.div>
      )}
    </DashboardLayout>
  );
}

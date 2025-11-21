import DashboardLayout from "../components/DashboardLayout";
import LoadingSpinner from "../components/LoadingSpinner";
import Toast from "../components/Toast";
import ScanCard from "../components/ScanCard";
import { useScanHistory } from "../hooks/useScanHistory";
import { useState } from "react";
import { motion } from "framer-motion";

export default function ScanPage() {
  const [target, setTarget] = useState("");
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [toastType, setToastType] = useState("info");
  const { scans, isLoading, error, performScan, clearError } = useScanHistory();

  const showNotification = (message, type = "info") => {
    setToastMessage(message);
    setToastType(type);
    setShowToast(true);
  };

  const handleScan = async () => {
    if (!target.trim()) {
      showNotification("Please enter a target IP or domain", "error");
      return;
    }

    const success = await performScan(target);
    if (success) {
      showNotification(`✓ Scan of ${target} completed successfully`, "success");
      setTarget("");
    } else {
      showNotification(error || "Scan failed. Please try again.", "error");
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !isLoading) {
      handleScan();
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
  };

  return (
    <DashboardLayout>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-4xl mx-auto"
      >
        {/* Header */}
        <motion.div variants={itemVariants} className="mb-8">
          <h2 className="text-4xl font-bold text-transparent bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text mb-2">
            Network Security Scan
          </h2>
          <p className="text-slate-400">Perform comprehensive security scans on your targets</p>
        </motion.div>

        {/* Scan Input Card */}
        <motion.div
          variants={itemVariants}
          whileHover={{ scale: 1.01 }}
          className="bg-gradient-to-br from-slate-800 via-slate-900 to-slate-900 p-6 rounded-2xl border border-slate-700 hover:border-blue-500/50 transition-all duration-300 backdrop-blur-xl hover:shadow-2xl hover:shadow-blue-500/10 mb-8"
        >
          <label className="block text-sm font-semibold text-blue-300 mb-3">
            Target IP or Domain
          </label>
          <div className="flex gap-3">
            <input
              type="text"
              placeholder="e.g., example.com or 192.168.1.1"
              value={target}
              onChange={(e) => setTarget(e.target.value)}
              onKeyPress={handleKeyPress}
              disabled={isLoading}
              className="input-modern flex-1"
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleScan}
              disabled={isLoading}
              className="btn-primary px-8 flex items-center gap-2 min-w-fit"
            >
              {isLoading ? (
                <>
                  <LoadingSpinner size="sm" />
                  Scanning...
                </>
              ) : (
                "Start Scan"
              )}
            </motion.button>
          </div>
          {error && !isLoading && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 p-4 bg-red-500/20 border border-red-500/50 text-red-300 rounded-lg text-sm flex items-center justify-between"
            >
              <span>⚠️ {error}</span>
              <button
                onClick={clearError}
                className="text-red-300 hover:text-red-200 font-bold"
              >
                ✕
              </button>
            </motion.div>
          )}
        </motion.div>

        {/* Loading State */}
        {isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center py-12"
          >
            <LoadingSpinner size="lg" />
            <p className="mt-4 text-slate-400">Scanning target...</p>
            <p className="text-sm text-slate-500 mt-2">This may take a few moments</p>
          </motion.div>
        )}

        {/* Scan Results */}
        {!isLoading && scans.length > 0 && (
          <motion.div variants={itemVariants}>
            <h3 className="text-2xl font-bold text-white mb-4">Recent Scans</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {scans.map((scan, index) => (
                <motion.div
                  key={scan.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <ScanCard
                    title={scan.target}
                    status={scan.status}
                    riskScore={scan.riskScore}
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Empty State */}
        {!isLoading && scans.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <div className="text-4xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold text-white mb-2">No scans performed yet</h3>
            <p className="text-slate-400">Enter a target above to begin your first security scan</p>
          </motion.div>
        )}
      </motion.div>

      {/* Toast Notification */}
      {showToast && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed bottom-6 right-6 z-50"
        >
          <Toast
            message={toastMessage}
            type={toastType}
            duration={4000}
            onClose={() => setShowToast(false)}
          />
        </motion.div>
      )}
    </DashboardLayout>
  );
}

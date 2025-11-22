import DashboardLayout from "../components/DashboardLayout";
import ScanChart from "../components/ScanChart";
import RemediationCard from "../components/RemediationCard";
import TrustBadge from "../components/TrustBadge";
import SecurityStatus from "../components/SecurityStatus";
import VerificationIndicator from "../components/VerificationIndicator";
import ActivityLog from "../components/ActivityLog";
import { motion } from "framer-motion";

export default function Home() {
  const aiIssues = [
    { issue: "Open Ports Detected", suggestion: "Close unused ports and enable firewall", severity: "High" },
    { issue: "Outdated SSL", suggestion: "Renew SSL certificate", severity: "Medium" },
    { issue: "Weak Password Policy", suggestion: "Enforce strong password rules", severity: "Low" },
  ];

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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <DashboardLayout>
      {/* Trust Section */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="mb-8"
      >
        <motion.div variants={itemVariants} className="flex justify-center mb-8">
          <TrustBadge level="High" percentage={94} />
        </motion.div>

        <motion.div variants={itemVariants} className="mb-6">
          <SecurityStatus status="Protected" issues={0} />
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8"
        >
          <motion.div
            whileHover={{ scale: 1.05, y: -5 }}
            className="group bg-gradient-to-br from-slate-800 via-slate-900 to-slate-900 p-6 rounded-2xl border border-slate-700 hover:border-blue-500/50 transition-all duration-300 backdrop-blur-xl hover:shadow-2xl hover:shadow-blue-500/20"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-blue-300 font-semibold">System Health</h3>
              <span className="text-2xl">💚</span>
            </div>
            <p className="text-4xl font-bold text-white mb-1">98%</p>
            <p className="text-blue-200 text-sm">All systems operational</p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05, y: -5 }}
            className="group bg-gradient-to-br from-slate-800 via-slate-900 to-slate-900 p-6 rounded-2xl border border-slate-700 hover:border-green-500/50 transition-all duration-300 backdrop-blur-xl hover:shadow-2xl hover:shadow-green-500/20"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-green-300 font-semibold">Compliance</h3>
              <span className="text-2xl">✅</span>
            </div>
            <p className="text-4xl font-bold text-white mb-1">100%</p>
            <p className="text-green-200 text-sm">Industry standards met</p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05, y: -5 }}
            className="group bg-gradient-to-br from-slate-800 via-slate-900 to-slate-900 p-6 rounded-2xl border border-slate-700 hover:border-purple-500/50 transition-all duration-300 backdrop-blur-xl hover:shadow-2xl hover:shadow-purple-500/20"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-purple-300 font-semibold">Last Scan</h3>
              <span className="text-2xl">📊</span>
            </div>
            <p className="text-4xl font-bold text-white mb-1">2h ago</p>
            <p className="text-purple-200 text-sm">Scan completed successfully</p>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Charts & Activity Section */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="mb-8"
      >
        <motion.h2 variants={itemVariants} className="text-4xl font-bold mb-6 text-transparent bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text">
          Security Intelligence
        </motion.h2>
        <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div className="bg-gradient-to-br from-slate-800 via-slate-900 to-slate-900 backdrop-blur-xl p-6 rounded-2xl border border-slate-700 hover:border-blue-500/50 transition-all duration-300">
            <ScanChart scanName="Website Risk Score" />
          </div>
          <div className="bg-gradient-to-br from-slate-800 via-slate-900 to-slate-900 backdrop-blur-xl p-6 rounded-2xl border border-slate-700 hover:border-blue-500/50 transition-all duration-300">
            <ScanChart scanName="Server Risk Score" />
          </div>
        </motion.div>
        <motion.div variants={itemVariants}>
          <ActivityLog />
        </motion.div>
      </motion.div>

      {/* Remediations Section */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.h2 variants={itemVariants} className="text-4xl font-bold mb-6 text-transparent bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text">
          AI-Powered Recommendations
        </motion.h2>
        <motion.div variants={itemVariants} className="space-y-4">
          {aiIssues.map((issue, idx) => (
            <RemediationCard
              key={idx}
              issue={issue.issue}
              suggestion={issue.suggestion}
              severity={issue.severity}
            />
          ))}
        </motion.div>
      </motion.div>
    </DashboardLayout>
  );
}

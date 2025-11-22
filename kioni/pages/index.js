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
          className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8"
        >
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-slate-800 bg-opacity-50 backdrop-blur-md p-6 rounded-xl border border-blue-500 border-opacity-30 hover:border-opacity-100 transition-all"
          >
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-blue-300 font-semibold">System Health</h3>
              <VerificationIndicator verified={true} />
            </div>
            <p className="text-3xl font-bold text-white">98%</p>
            <p className="text-blue-200 text-sm">All systems operational</p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-slate-800 bg-opacity-50 backdrop-blur-md p-6 rounded-xl border border-green-500 border-opacity-30 hover:border-opacity-100 transition-all"
          >
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-green-300 font-semibold">Compliance</h3>
              <VerificationIndicator verified={true} />
            </div>
            <p className="text-3xl font-bold text-white">100%</p>
            <p className="text-green-200 text-sm">Industry standards met</p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-slate-800 bg-opacity-50 backdrop-blur-md p-6 rounded-xl border border-purple-500 border-opacity-30 hover:border-opacity-100 transition-all"
          >
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-purple-300 font-semibold">Last Scan</h3>
              <VerificationIndicator verified={true} />
            </div>
            <p className="text-3xl font-bold text-white">2h ago</p>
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
        <motion.h2 variants={itemVariants} className="text-3xl font-bold mb-6 text-transparent bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text">
          Security Intelligence
        </motion.h2>
        <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div className="bg-slate-800 bg-opacity-50 backdrop-blur-md p-6 rounded-xl border border-blue-500 border-opacity-20">
            <ScanChart scanName="Website Risk Score" />
          </div>
          <div className="bg-slate-800 bg-opacity-50 backdrop-blur-md p-6 rounded-xl border border-blue-500 border-opacity-20">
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
        <motion.h2 variants={itemVariants} className="text-3xl font-bold mb-6 text-transparent bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text">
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

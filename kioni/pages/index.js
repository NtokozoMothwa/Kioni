import DashboardLayout from "../components/DashboardLayout";
import ScanChart from "../components/ScanChart";
import RemediationCard from "../components/RemediationCard";
import TrustBadge from "../components/TrustBadge";
import SecurityStatus from "../components/SecurityStatus";
import VerificationIndicator from "../components/VerificationIndicator";
import ActivityLog from "../components/ActivityLog";
import { useScanHistory } from "../hooks/useScanHistory";
import { motion } from "framer-motion";

export default function Home() {
  const { scans } = useScanHistory();

  // Calculate metrics from real scans
  const avgRiskScore = scans.length > 0
    ? Math.round(scans.reduce((sum, s) => sum + s.riskScore, 0) / scans.length)
    : 0;

  const systemHealth = Math.max(100 - avgRiskScore, 90);
  const lastScanTime = scans.length > 0 ? new Date(scans[0].timestamp) : null;

  const getTimeSinceLastScan = () => {
    if (!lastScanTime) return "Never";
    const now = new Date();
    const diffMs = now - lastScanTime;
    const diffMins = Math.floor(diffMs / 60000);
    if (diffMins < 1) return "Just now";
    if (diffMins < 60) return `${diffMins}m ago`;
    const diffHours = Math.floor(diffMins / 60);
    if (diffHours < 24) return `${diffHours}h ago`;
    const diffDays = Math.floor(diffHours / 24);
    return `${diffDays}d ago`;
  };

  const aiIssues = [
    { issue: "Network Vulnerabilities", suggestion: "Run regular vulnerability scans and patch systems", severity: "High" },
    { issue: "Configuration Hardening", suggestion: "Apply security best practices to all systems", severity: "Medium" },
    { issue: "Monitoring Setup", suggestion: "Implement 24/7 security monitoring and alerts", severity: "Low" },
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
          <TrustBadge level="High" percentage={systemHealth} />
        </motion.div>

        <motion.div variants={itemVariants} className="mb-6">
          <SecurityStatus status={systemHealth > 80 ? "Protected" : "At Risk"} issues={scans.length} />
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8"
        >
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-gradient-to-br from-slate-800 via-slate-900 to-slate-900 p-6 rounded-xl border border-blue-500 border-opacity-30 hover:border-opacity-100 transition-all backdrop-blur-md"
          >
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-blue-300 font-semibold">System Health</h3>
              <VerificationIndicator verified={systemHealth > 80} />
            </div>
            <p className="text-3xl font-bold text-white">{systemHealth}%</p>
            <p className="text-blue-200 text-sm">{systemHealth > 80 ? "Secure" : "Needs attention"}</p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-gradient-to-br from-slate-800 via-slate-900 to-slate-900 p-6 rounded-xl border border-green-500 border-opacity-30 hover:border-opacity-100 transition-all backdrop-blur-md"
          >
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-green-300 font-semibold">Scans Run</h3>
              <VerificationIndicator verified={scans.length > 0} />
            </div>
            <p className="text-3xl font-bold text-white">{scans.length}</p>
            <p className="text-green-200 text-sm">Total security scans</p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-gradient-to-br from-slate-800 via-slate-900 to-slate-900 p-6 rounded-xl border border-purple-500 border-opacity-30 hover:border-opacity-100 transition-all backdrop-blur-md"
          >
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-purple-300 font-semibold">Last Scan</h3>
              <VerificationIndicator verified={scans.length > 0} />
            </div>
            <p className="text-3xl font-bold text-white">{getTimeSinceLastScan()}</p>
            <p className="text-purple-200 text-sm">{scans.length > 0 ? `Risk: ${scans[0].riskScore}%` : "No scans yet"}</p>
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

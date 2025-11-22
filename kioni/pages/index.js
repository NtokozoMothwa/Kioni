import DashboardLayout from "../components/DashboardLayout";
import ScanChart from "../components/ScanChart";
import RemediationCard from "../components/RemediationCard";
import TrustBadge from "../components/TrustBadge";
import SecurityStatus from "../components/SecurityStatus";
import VerificationIndicator from "../components/VerificationIndicator";
import ActivityLog from "../components/ActivityLog";
import SEOHead from "../components/SEOHead";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { useToast } from "../context/ToastContext";

export default function Home() {
  const [latestScans, setLatestScans] = useState([]);
  const { addToast } = useToast();

  useEffect(() => {
    // Fetch latest scans from localStorage
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("latestScans");
      if (stored) {
        try {
          setLatestScans(JSON.parse(stored));
        } catch (e) {
          console.error("Failed to parse scans from localStorage", e);
        }
      }
    }
  }, []);

  // Generate dynamic AI suggestions based on scan risk scores
  const aiIssues = latestScans.length > 0 
    ? latestScans.map((scan) => ({
        issue: `${scan.title} - Security Assessment`,
        suggestion: scan.riskScore > 50 
          ? `⚠️ High Risk: Close unused ports (${scan.openPorts} detected), enable firewall, review access policies` 
          : `✅ System Safe: Current risk level manageable. Continue monitoring (${scan.openPorts} ports open)`,
        severity: scan.riskScore > 70 ? "High" : scan.riskScore > 40 ? "Medium" : "Low"
      }))
    : [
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

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "Kioni V2",
    "description": "AI-powered cybersecurity platform for SMEs with real-time vulnerability scanning and security intelligence",
    "url": "https://kioni-security.com",
    "applicationCategory": "SecurityApplication",
    "offers": {
      "@type": "Offer",
      "priceCurrency": "USD",
      "price": "0"
    }
  };

  return (
    <>
      <SEOHead
        title="Dashboard - Kioni V2"
        description="Monitor your security posture with real-time risk assessment, compliance status, and AI-powered security recommendations."
        structuredData={structuredData}
        url="https://kioni-security.com"
      />
      <DashboardLayout>
      {/* Trust Section */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="mb-8"
      >
        <motion.div variants={itemVariants} className="mb-6 text-center">
          <h2 className="text-3xl font-bold text-white mb-1">Your Security Dashboard</h2>
          <p className="text-slate-400 text-base">Real-time monitoring and AI-powered risk assessment</p>
        </motion.div>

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
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-blue-300 font-semibold text-sm uppercase tracking-wide">System Health</h3>
              <span className="text-2xl">💚</span>
            </div>
            <p className="text-4xl font-bold text-white mb-2">98%</p>
            <p className="text-slate-400 text-sm">All systems running smoothly</p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05, y: -5 }}
            className="group bg-gradient-to-br from-slate-800 via-slate-900 to-slate-900 p-6 rounded-2xl border border-slate-700 hover:border-green-500/50 transition-all duration-300 backdrop-blur-xl hover:shadow-2xl hover:shadow-green-500/20"
          >
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-green-300 font-semibold text-sm uppercase tracking-wide">Compliance Status</h3>
              <span className="text-2xl">✅</span>
            </div>
            <p className="text-4xl font-bold text-white mb-2">100%</p>
            <p className="text-slate-400 text-sm">Meeting security standards</p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05, y: -5 }}
            className="group bg-gradient-to-br from-slate-800 via-slate-900 to-slate-900 p-6 rounded-2xl border border-slate-700 hover:border-purple-500/50 transition-all duration-300 backdrop-blur-xl hover:shadow-2xl hover:shadow-purple-500/20"
          >
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-purple-300 font-semibold text-sm uppercase tracking-wide">Latest Scan</h3>
              <span className="text-2xl">📊</span>
            </div>
            {latestScans.length > 0 ? (
              <>
                <p className="text-4xl font-bold text-white mb-2">
                  {Math.floor((Date.now() - new Date(latestScans[0].timestamp).getTime()) / 60000)}m ago
                </p>
                <p className="text-slate-400 text-sm truncate">{latestScans[0].title}</p>
              </>
            ) : (
              <>
                <p className="text-4xl font-bold text-white mb-2">Never</p>
                <p className="text-slate-400 text-sm">Start your first scan</p>
              </>
            )}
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
        <motion.div variants={itemVariants} className="mb-6">
          <h2 className="text-3xl font-bold text-white mb-1">Security Intelligence</h2>
          <p className="text-slate-400 text-base">Monitor risk trends and security metrics across your targets</p>
        </motion.div>
        <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div className="bg-gradient-to-br from-slate-800 via-slate-900 to-slate-900 backdrop-blur-xl p-6 rounded-2xl border border-slate-700 hover:border-blue-500/50 transition-all duration-300">
            <ScanChart scan={latestScans[0]} scanName={latestScans[0]?.title || "Website Risk Score"} />
          </div>
          <div className="bg-gradient-to-br from-slate-800 via-slate-900 to-slate-900 backdrop-blur-xl p-6 rounded-2xl border border-slate-700 hover:border-blue-500/50 transition-all duration-300">
            <ScanChart scan={latestScans[1]} scanName={latestScans[1]?.title || "Server Risk Score"} />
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
        <motion.div variants={itemVariants} className="mb-6">
          <h2 className="text-3xl font-bold text-white mb-1">Security Recommendations</h2>
          <p className="text-slate-400 text-base">AI-powered insights and actionable remediation steps</p>
        </motion.div>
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
    </>
  );
}

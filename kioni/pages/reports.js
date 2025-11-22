import DashboardLayout from "../components/DashboardLayout";
import SEOHead from "../components/SEOHead";
import { motion } from "framer-motion";

const dummyReports = [
  { name: "Website Scan - 21 Nov 2025", riskScore: 12, type: "security" },
  { name: "Server Scan - 20 Nov 2025", riskScore: 45, type: "infrastructure" },
];

export default function Reports() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "name": "Security Reports",
    "description": "Comprehensive scan reports with security findings and historical data"
  };

  return (
    <>
      <SEOHead
        title="Intelligence Reports - KIONI"
        description="Comprehensive threat intelligence reports with contextual analysis, risk assessments, and automated remediation guidance."
        structuredData={structuredData}
        url="https://kioni-security.com/reports"
      />
      <DashboardLayout>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-2xl mx-auto"
      >
        <motion.div variants={itemVariants} className="mb-8">
          <h2 className="text-3xl font-bold text-white mb-2">Intelligence Reports</h2>
          <p className="text-slate-400 text-base">Contextual threat analysis reports with automated remediation workflows</p>
        </motion.div>

        <div className="space-y-4">
          {dummyReports.map((report, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              whileHover={{ scale: 1.02, y: -3 }}
              className="group bg-gradient-to-br from-slate-800 via-slate-900 to-slate-900 p-6 rounded-2xl border border-slate-700 hover:border-blue-500/50 transition-all duration-300 backdrop-blur-xl hover:shadow-2xl hover:shadow-blue-500/20 flex justify-between items-center"
            >
              <div className="flex items-center gap-4">
                <div className="p-3 bg-blue-500/20 rounded-xl">
                  <span className="text-xl">📊</span>
                </div>
                <div>
                  <h3 className="font-semibold text-white">{report.name}</h3>
                  <p className="text-sm text-slate-400 capitalize mt-1">
                    <span className="inline-block bg-slate-700/50 px-2 py-1 rounded">{report.type} scan</span>
                    <span className="ml-2 text-blue-400 font-medium">Risk: {report.riskScore}%</span>
                  </p>
                </div>
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary text-sm"
              >
                Download
              </motion.button>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </DashboardLayout>
    </>
  );
}

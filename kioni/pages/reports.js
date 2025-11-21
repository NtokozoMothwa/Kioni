import DashboardLayout from "../components/DashboardLayout";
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

  return (
    <DashboardLayout>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-2xl mx-auto"
      >
        <motion.div variants={itemVariants} className="mb-8">
          <h2 className="text-4xl font-bold text-transparent bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text mb-2">
            Security Reports
          </h2>
          <p className="text-slate-400">Download and review your security scan reports</p>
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
                  <h3 className="font-bold text-white">{report.name}</h3>
                  <p className="text-sm text-slate-400 capitalize">{report.type} scan</p>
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
  );
}

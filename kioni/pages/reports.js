import DashboardLayout from "../components/DashboardLayout";
import { motion } from "framer-motion";

const dummyReports = [
  { name: "Website Scan - 21 Nov 2025", riskScore: 12 },
  { name: "Server Scan - 20 Nov 2025", riskScore: 45 },
];

export default function Reports() {
  return (
    <DashboardLayout>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="max-w-lg mx-auto"
      >
        <h2 className="text-2xl font-bold mb-4">Reports</h2>
        <div className="space-y-4">
          {dummyReports.map((report, idx) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.02 }}
              className="bg-indigo-800 p-4 rounded-lg flex justify-between items-center pulse-glow"
            >
              <span>{report.name}</span>
              <button className="bg-blue-500 hover:bg-blue-600 p-2 rounded-md font-bold text-white">
                Download
              </button>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </DashboardLayout>
  );
}

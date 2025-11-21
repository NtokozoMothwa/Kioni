import DashboardLayout from "../components/DashboardLayout";
import { motion } from "framer-motion";

export default function Settings() {
  return (
    <DashboardLayout>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="max-w-md mx-auto space-y-6"
      >
        <h2 className="text-2xl font-bold">Subscription & Settings</h2>

        <div className="bg-indigo-800 p-4 rounded-lg pulse-glow">
          <p className="mb-2">Current Plan: Free</p>
          <button className="w-full bg-blue-500 hover:bg-blue-600 p-3 rounded-md text-white font-bold">
            Upgrade to Pro
          </button>
        </div>

        <div className="bg-indigo-800 p-4 rounded-lg pulse-glow">
          <p>Notifications</p>
          <button className="w-full mt-2 bg-blue-500 hover:bg-blue-600 p-2 rounded-md text-white font-bold">
            Manage
          </button>
        </div>
      </motion.div>
    </DashboardLayout>
  );
}

import DashboardLayout from "../components/DashboardLayout";
import { motion } from "framer-motion";

export default function Settings() {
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
            Settings & Subscription
          </h2>
          <p className="text-slate-400">Manage your account and preferences</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Plan Card */}
          <motion.div
            variants={itemVariants}
            whileHover={{ scale: 1.02 }}
            className="group bg-gradient-to-br from-slate-800 via-slate-900 to-slate-900 p-6 rounded-2xl border border-slate-700 hover:border-blue-500/50 transition-all duration-300 backdrop-blur-xl hover:shadow-2xl hover:shadow-blue-500/20"
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="text-3xl">💎</span>
              <h3 className="text-lg font-bold text-white">Current Plan</h3>
            </div>
            <p className="text-slate-300 mb-4">You're on the <span className="font-semibold text-blue-300">Free Plan</span></p>
            <p className="text-sm text-slate-400 mb-6">Upgrade to unlock advanced features and priority support</p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full btn-primary"
            >
              Upgrade to Pro
            </motion.button>
          </motion.div>

          {/* Notifications Card */}
          <motion.div
            variants={itemVariants}
            whileHover={{ scale: 1.02 }}
            className="group bg-gradient-to-br from-slate-800 via-slate-900 to-slate-900 p-6 rounded-2xl border border-slate-700 hover:border-blue-500/50 transition-all duration-300 backdrop-blur-xl hover:shadow-2xl hover:shadow-blue-500/20"
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="text-3xl">🔔</span>
              <h3 className="text-lg font-bold text-white">Notifications</h3>
            </div>
            <p className="text-slate-300 mb-4">Receive alerts for security issues and system updates</p>
            <p className="text-sm text-slate-400 mb-6">Stay informed about your security status</p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full btn-secondary"
            >
              Manage Notifications
            </motion.button>
          </motion.div>

          {/* Security Card */}
          <motion.div
            variants={itemVariants}
            whileHover={{ scale: 1.02 }}
            className="group bg-gradient-to-br from-slate-800 via-slate-900 to-slate-900 p-6 rounded-2xl border border-slate-700 hover:border-blue-500/50 transition-all duration-300 backdrop-blur-xl hover:shadow-2xl hover:shadow-blue-500/20"
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="text-3xl">🔐</span>
              <h3 className="text-lg font-bold text-white">Security</h3>
            </div>
            <p className="text-slate-300 mb-4">Manage authentication and security settings</p>
            <p className="text-sm text-slate-400 mb-6">2FA, passwords, and API keys</p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full btn-secondary"
            >
              Security Settings
            </motion.button>
          </motion.div>

          {/* API Keys Card */}
          <motion.div
            variants={itemVariants}
            whileHover={{ scale: 1.02 }}
            className="group bg-gradient-to-br from-slate-800 via-slate-900 to-slate-900 p-6 rounded-2xl border border-slate-700 hover:border-blue-500/50 transition-all duration-300 backdrop-blur-xl hover:shadow-2xl hover:shadow-blue-500/20"
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="text-3xl">🔑</span>
              <h3 className="text-lg font-bold text-white">API Keys</h3>
            </div>
            <p className="text-slate-300 mb-4">Manage your API credentials and integrations</p>
            <p className="text-sm text-slate-400 mb-6">Create and revoke API tokens</p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full btn-secondary"
            >
              Manage Keys
            </motion.button>
          </motion.div>
        </div>
      </motion.div>
    </DashboardLayout>
  );
}

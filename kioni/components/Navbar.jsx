import Link from "next/link";
import { motion } from "framer-motion";
import { useRouter } from "next/router";

export default function Navbar() {
  const router = useRouter();
  const navItems = [
    { label: "Dashboard", href: "/" },
    { label: "Scan", href: "/scan" },
    { label: "Reports", href: "/reports" },
    { label: "Settings", href: "/settings" },
  ];

  return (
    <motion.nav
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-r from-slate-900/80 via-slate-800/80 to-slate-900/80 backdrop-blur-xl border border-slate-700/50 p-4 flex justify-center gap-2 rounded-xl mb-6"
    >
      {navItems.map((item, idx) => {
        const isActive = router.pathname === item.href;
        return (
          <motion.div
            key={idx}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link
              href={item.href}
              className={`relative px-4 py-2 rounded-lg font-semibold transition-all duration-300 ${
                isActive
                  ? "text-blue-300 bg-blue-500/20 border border-blue-500/50"
                  : "text-slate-300 hover:text-white hover:bg-slate-700/50"
              }`}
            >
              {item.label}
              {isActive && (
                <motion.div
                  layoutId="underline"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-400 to-cyan-400"
                />
              )}
            </Link>
          </motion.div>
        );
      })}
    </motion.nav>
  );
}

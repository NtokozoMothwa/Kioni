import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Navbar() {
  const navItems = [
    { name: "Home", href: "/" },
    { name: "Scan", href: "/scan" },
    { name: "Reports", href: "/reports" },
    { name: "Settings", href: "/settings" },
  ];

  return (
    <nav className="bg-blue-950 p-4 mb-6 rounded-lg flex justify-center gap-6">
      {navItems.map((item, idx) => (
        <motion.div
          key={idx}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <Link href={item.href}>
            <span className="text-white font-semibold hover:text-blue-300 cursor-pointer transition-colors">
              {item.name}
            </span>
          </Link>
        </motion.div>
      ))}
    </nav>
  );
}

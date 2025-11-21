import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function Toast({ message, type = 'info', duration = 4000, onClose }) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      onClose?.();
    }, duration);

    return () => clearTimeout(timer);
  }, [duration, onClose]);

  const typeConfig = {
    success: { bg: 'bg-green-500/20', border: 'border-green-500/50', icon: '✓', text: 'text-green-300' },
    error: { bg: 'bg-red-500/20', border: 'border-red-500/50', icon: '✕', text: 'text-red-300' },
    info: { bg: 'bg-blue-500/20', border: 'border-blue-500/50', icon: 'ℹ', text: 'text-blue-300' },
  };

  const config = typeConfig[type] || typeConfig.info;

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : -20 }}
      exit={{ opacity: 0, y: -20 }}
      className={`${config.bg} border ${config.border} rounded-lg p-4 flex items-center gap-3 backdrop-blur-md`}
    >
      <span className={`text-lg font-bold ${config.text}`}>{config.icon}</span>
      <p className="text-white text-sm">{message}</p>
    </motion.div>
  );
}

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import WarningAmberOutlinedIcon from "@mui/icons-material/WarningAmberOutlined";
import CloseIcon from "@mui/icons-material/Close";

export default function AlertBox({
  open,
  type = "info", // success | error | warning | info
  message = "",
  onClose,
  autoHide = 4000,
}) {
  const iconMap = {
    success: <CheckCircleOutlineIcon className="text-green-500" />,
    error: <ErrorOutlineIcon className="text-red-500" />,
    warning: <WarningAmberOutlinedIcon className="text-yellow-500" />,
    info: <InfoOutlinedIcon className="text-blue-500" />,
  };

  React.useEffect(() => {
    if (open && autoHide) {
      const timer = setTimeout(() => {
        onClose?.();
      }, autoHide);
      return () => clearTimeout(timer);
    }
  }, [open, autoHide, onClose]);

  const bgMap = {
    success: "bg-green-50 border-green-400",
    error: "bg-red-50 border-red-400",
    warning: "bg-yellow-50 border-yellow-400",
    info: "bg-blue-50 border-blue-400",
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 30 }}
          transition={{ duration: 0.3 }}
          className={`fixed bottom-6 right-6 min-w-[300px] border-l-4 shadow-lg rounded-xl p-4 flex items-center gap-3 ${bgMap[type]} backdrop-blur-md`}
        >
          <div>{iconMap[type]}</div>
          <div className="flex-1 text-gray-800 text-sm font-medium">{message}</div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-700 transition-colors"
          >
            <CloseIcon fontSize="small" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

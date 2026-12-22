"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowBigUp } from "lucide-react";
import { useEffect, useState } from "react";

export default function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="fixed bottom-6 right-6 z-50 cursor-pointer rounded-md border border-blue-200 bg-white/90 p-3 text-blue-700 shadow-lg shadow-slate-300/50 backdrop-blur transition hover:bg-blue-50 dark:border-blue-400/30 dark:bg-slate-900/90 dark:text-blue-100 dark:shadow-black/30 dark:hover:bg-blue-400/10"
          onClick={scrollToTop}
          initial={{ opacity: 0, scale: 0.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.1 }}
          transition={{ duration: 0.2 }}
          whileHover={{ scale: 1.1 }}
        >
          <ArrowBigUp className="" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

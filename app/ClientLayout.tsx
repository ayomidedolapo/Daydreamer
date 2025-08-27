"use client"; // This directive makes this component a Client Component

import { motion } from "framer-motion";
import type React from "react";

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // motion.div is used here for the page load animation
    <motion.div
      initial={{ opacity: 0, y: 20 }} // Start invisible and slightly below
      animate={{ opacity: 1, y: 0 }} // Animate to full opacity and original position
      transition={{ duration: 0.7, ease: "easeOut" }} // Animation duration and easing
    >
      {children}
    </motion.div>
  );
}

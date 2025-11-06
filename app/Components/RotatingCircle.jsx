"use client";
import { motion } from "framer-motion";

export const RotatingCircle = ({
  size = 100,
  color = "#3b82f6",
  speed = 4, // seconds per rotation
}) => {
  return (
    <motion.div
      animate={{ rotate: 360 }}
      transition={{
        repeat: Infinity,
        ease: "linear",
        duration: speed,
      }}
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        border: `5px solid ${color}`,
        borderTopColor: "transparent",
      }}
    />
  );
};

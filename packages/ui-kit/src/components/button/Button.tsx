import { motion, HTMLMotionProps } from "framer-motion";
import React from "react";

type AnimationType = "fade" | "scale" | "slide";

export interface ButtonProps extends HTMLMotionProps<"button"> {
  animation?: AnimationType;
  variant?: "filled" | "outline" | "ghost";
  children: React.ReactNode;
}

const animations = {
  fade: { initial: { opacity: 0 }, animate: { opacity: 1 } },
  scale: { initial: { scale: 0.95 }, animate: { scale: 1 } },
  slide: { initial: { y: 10, opacity: 0 }, animate: { y: 0, opacity: 1 } },
};

export const Button: React.FC<ButtonProps> = ({
  animation = "fade",
  variant = "filled",
  children,
  className = "",
  ...props
}) => {
  const anim = animations[animation];

  const baseStyles = {
    filled: "bg-black text-white",
    outline: "border border-black text-black",
    ghost: "text-black bg-transparent",
  };

  return (
    <motion.button
      {...anim}
      transition={{ duration: 0.3 }}
      className={`px-4 py-2 rounded-xl font-medium ${baseStyles[variant]} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
};

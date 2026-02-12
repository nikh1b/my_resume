"use client";

import { useRef, useState } from "react";
import { motion, useMotionTemplate, useMotionValue } from "framer-motion";

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  href?: string;
  onClick?: () => void;
  as?: "button" | "a";
}

export function MagneticButton({ children, className = "", href, onClick, as = "button" }: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement | HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const distanceX = e.clientX - centerX;
    const distanceY = e.clientY - centerY;
    const moveX = distanceX * 0.2;
    const moveY = distanceY * 0.2;
    x.set(moveX);
    y.set(moveY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setIsHovered(false);
  };

  const handleMouseEnter = () => setIsHovered(true);

  const transform = useMotionTemplate`translate(${x}px, ${y}px)`;

  const baseClass =
    "inline-flex items-center justify-center rounded-lg px-5 py-2.5 font-medium transition-all duration-200 " +
    "bg-green-neon/15 border border-green-neon/30 text-green-neon " +
    "hover:bg-green-neon/25 hover:shadow-[0_0_30px_rgba(0,255,65,0.2)] " +
    className;

  const content = (
    <motion.span
      style={{ transform }}
      className="inline-flex items-center gap-2"
    >
      {children}
    </motion.span>
  );

  if (as === "a" && href) {
    return (
      <motion.a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        className={baseClass}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onMouseEnter={handleMouseEnter}
        whileTap={{ scale: 0.98 }}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      ref={ref as React.RefObject<HTMLButtonElement>}
      type="button"
      className={baseClass}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={handleMouseEnter}
      onClick={onClick}
      whileTap={{ scale: 0.98 }}
    >
      {content}
    </motion.button>
  );
}

"use client";
import { motion } from "framer-motion";
import React, { useEffect, useRef } from "react";

interface Props {
  startingGap?:      number;
  Breathing?:        boolean;
  gradientColors?:   string[];
  gradientStops?:    number[];
  animationSpeed?:   number;
  breathingRange?:   number;
  containerStyle?:   React.CSSProperties;
  containerClassName?: string;
  topOffset?:        number;
}

const AnimatedGradientBackground: React.FC<Props> = ({
  startingGap    = 125,
  Breathing      = false,
  gradientColors = ["#05050A", "#0D0820", "#05050A", "#0A1505", "#05050A"],
  gradientStops  = [25, 45, 60, 80, 100],
  animationSpeed = 0.015,
  breathingRange = 8,
  containerStyle = {},
  topOffset      = 0,
  containerClassName = "",
}) => {
  if (gradientColors.length !== gradientStops.length) {
    throw new Error("gradientColors and gradientStops must have the same length.");
  }

  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let animationFrame: number;
    let width = startingGap;
    let dir   = 1;

    const animate = () => {
      if (width >= startingGap + breathingRange) dir = -1;
      if (width <= startingGap - breathingRange) dir =  1;
      if (!Breathing) dir = 0;
      width += dir * animationSpeed;

      const stops    = gradientStops.map((s, i) => `${gradientColors[i]} ${s}%`).join(", ");
      const gradient = `radial-gradient(${width}% ${width + topOffset}% at 50% 20%, ${stops})`;

      if (containerRef.current) containerRef.current.style.background = gradient;
      animationFrame = requestAnimationFrame(animate);
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [startingGap, Breathing, gradientColors, gradientStops, animationSpeed, breathingRange, topOffset]);

  return (
    <motion.div
      key="agb"
      initial={{ opacity: 0, scale: 1.5 }}
      animate={{ opacity: 1, scale: 1, transition: { duration: 2, ease: [0.25, 0.1, 0.25, 1] } }}
      className={`absolute inset-0 overflow-hidden ${containerClassName}`}
    >
      <div ref={containerRef} style={containerStyle} className="absolute inset-0" />
    </motion.div>
  );
};

export default AnimatedGradientBackground;

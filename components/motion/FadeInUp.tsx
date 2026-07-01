"use client";

import { motion, useReducedMotion, type HTMLMotionProps } from "framer-motion";
import { type ComponentPropsWithoutRef, type ReactNode } from "react";

import { fadeInUp, fadeInUpTransition } from "@/lib/motion";

type FadeInUpProps = HTMLMotionProps<"div"> & {
  delay?: number;
};

export function FadeInUp({
  children,
  delay = 0,
  className,
  viewport,
  transition,
  ...props
}: FadeInUpProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return (
      <div className={className} {...(props as ComponentPropsWithoutRef<"div">)}>
        {children as ReactNode}
      </div>
    );
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={viewport ?? { once: true, margin: "-60px" }}
      variants={fadeInUp}
      transition={{ ...fadeInUpTransition, delay, ...transition }}
      className={className}
      {...props}
    >
      {children as ReactNode}
    </motion.div>
  );
}

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface BounceCardProps {
  className?: string;
  children: React.ReactNode;
}

interface CardTitleProps {
  children: React.ReactNode;
}

export const BounceCard = ({ className, children }: BounceCardProps) => {
  return (
    <motion.div
      whileHover={{ scale: 0.95, rotate: "-1deg" }}
      className={cn(
        "group relative min-h-[300px] cursor-pointer overflow-hidden rounded-2xl bg-card border border-border p-8",
        className
      )}
    >
      {children}
    </motion.div>
  );
};

export const CardTitle = ({ children }: CardTitleProps) => {
  return (
    <h3 className="mx-auto text-center text-3xl font-semibold text-foreground">
      {children}
    </h3>
  );
};

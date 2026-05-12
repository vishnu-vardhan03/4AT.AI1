import React from "react";
import { motion } from "framer-motion";
import { Folder, HeartHandshake, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

interface DatabaseWithRestApiProps {
  className?: string;
  circleText?: string;
  badgeTexts?: {
    first: string;
    second: string;
    third: string;
    fourth: string;
  };
  buttonTexts?: {
    first: string;
    second: string;
  };
  title?: string;
  lightColor?: string;
}

const DatabaseWithRestApi = ({
  className,
  circleText,
  badgeTexts,
  buttonTexts,
  title,
  lightColor,
}: DatabaseWithRestApiProps) => {
  const color = lightColor || "hsl(192, 75%, 48%)";

  return (
    <div className={cn("relative w-full max-w-md mx-auto", className)}>
      {/* SVG Paths & Animation */}
      <svg
        viewBox="0 0 200 90"
        fill="none"
        className="w-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Connection paths */}
        <path
          d="M 31 10 v 15 q 0 5 5 5 h 59 q 5 0 5 5 v 25"
          stroke="hsl(var(--border))"
          strokeWidth="0.5"
        />
        <path
          d="M 77 10 v 10 q 0 5 5 5 h 13 q 5 0 5 5 v 25"
          stroke="hsl(var(--border))"
          strokeWidth="0.5"
        />
        <path
          d="M 124 10 v 10 q 0 5 -5 5 h -14 q -5 0 -5 5 v 25"
          stroke="hsl(var(--border))"
          strokeWidth="0.5"
        />
        <path
          d="M 170 10 v 15 q 0 5 -5 5 h -60 q -5 0 -5 5 v 25"
          stroke="hsl(var(--border))"
          strokeWidth="0.5"
        />

        {/* Animated path stroke */}
        <motion.path
          d="M 31 10 v 15 q 0 5 5 5 h 59 q 5 0 5 5 v 25"
          stroke={color}
          strokeWidth="1"
          strokeDasharray="8 92"
          animate={{ strokeDashoffset: [100, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
        />

        {/* Animated light circles */}
        <circle r="4" className="database db-light-1" fill={color} opacity="0.8">
          <animate attributeName="opacity" values="0.4;1;0.4" dur="4s" repeatCount="indefinite" />
        </circle>
        <circle r="4" className="database db-light-2" fill={color} opacity="0.8">
          <animate attributeName="opacity" values="0.4;1;0.4" dur="4s" repeatCount="indefinite" begin="0.5s" />
        </circle>
        <circle r="4" className="database db-light-3" fill={color} opacity="0.8">
          <animate attributeName="opacity" values="0.4;1;0.4" dur="4s" repeatCount="indefinite" begin="1s" />
        </circle>
        <circle r="4" className="database db-light-4" fill={color} opacity="0.8">
          <animate attributeName="opacity" values="0.4;1;0.4" dur="4s" repeatCount="indefinite" begin="1.5s" />
        </circle>

        {/* HTTP Method buttons */}
        <g transform="translate(16, 65)">
          <rect x="0" y="0" width="36" height="14" rx="4" fill="hsl(var(--secondary))" stroke="hsl(var(--border))" strokeWidth="0.5" />
          <circle cx="8" cy="7" r="2.5" fill="#22c55e" />
          <text x="22" y="10" textAnchor="middle" fill="hsl(var(--foreground))" fontSize="5.5" fontFamily="sans-serif" fontWeight="600">
            {badgeTexts?.first || "GET"}
          </text>
        </g>
        <g transform="translate(58, 65)">
          <rect x="0" y="0" width="36" height="14" rx="4" fill="hsl(var(--secondary))" stroke="hsl(var(--border))" strokeWidth="0.5" />
          <circle cx="8" cy="7" r="2.5" fill="#3b82f6" />
          <text x="22" y="10" textAnchor="middle" fill="hsl(var(--foreground))" fontSize="5.5" fontFamily="sans-serif" fontWeight="600">
            {badgeTexts?.second || "POST"}
          </text>
        </g>
        <g transform="translate(100, 65)">
          <rect x="0" y="0" width="36" height="14" rx="4" fill="hsl(var(--secondary))" stroke="hsl(var(--border))" strokeWidth="0.5" />
          <circle cx="8" cy="7" r="2.5" fill="#f59e0b" />
          <text x="22" y="10" textAnchor="middle" fill="hsl(var(--foreground))" fontSize="5.5" fontFamily="sans-serif" fontWeight="600">
            {badgeTexts?.third || "PUT"}
          </text>
        </g>
        <g transform="translate(142, 65)">
          <rect x="0" y="0" width="42" height="14" rx="4" fill="hsl(var(--secondary))" stroke="hsl(var(--border))" strokeWidth="0.5" />
          <circle cx="8" cy="7" r="2.5" fill="#ef4444" />
          <text x="26" y="10" textAnchor="middle" fill="hsl(var(--foreground))" fontSize="5.5" fontFamily="sans-serif" fontWeight="600">
            {badgeTexts?.fourth || "DELETE"}
          </text>
        </g>

        {/* Database icons */}
        <DatabaseIcon x="22" y="0" />
        <DatabaseIcon x="68" y="0" />
        <DatabaseIcon x="115" y="0" />
        <DatabaseIcon x="161" y="0" />

        {/* Gradient defs */}
        <defs>
          <linearGradient id="dbGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={color} stopOpacity="0" />
            <stop offset="50%" stopColor={color} stopOpacity="0.5" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>

      {/* Main Box */}
      <div className="relative border border-border rounded-xl p-5 bg-card mt-2">
        <div className="absolute -bottom-3 left-6 right-6 h-6 bg-card/30 rounded-b-xl blur-md" />
        <div className="flex items-center gap-2 mb-4">
          <Sparkles className="size-4 text-primary" />
          <span className="text-sm font-medium text-foreground font-sans">
            {title || "Data exchange using a customized REST API"}
          </span>
        </div>
        <div className="w-14 h-14 rounded-full border-2 border-primary/50 flex items-center justify-center text-xs font-bold text-primary mb-4 font-sans">
          {circleText || "API"}
        </div>
        <div className="flex items-center gap-3 flex-wrap">
          <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-secondary text-xs font-sans text-foreground">
            <Folder className="size-3" />
            {buttonTexts?.first || "4AT.AI"}
          </span>
          <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-secondary text-xs font-sans text-foreground">
            <HeartHandshake className="size-3" />
            {buttonTexts?.second || "v2_api"}
          </span>
          <div className="flex gap-1 ml-auto">
            <div className="w-2 h-2 rounded-full bg-primary/60" />
            <div className="w-2 h-2 rounded-full bg-primary/40" />
            <div className="w-2 h-2 rounded-full bg-primary/25" />
            <div className="w-2 h-2 rounded-full bg-primary/10" />
          </div>
        </div>
      </div>
    </div>
  );
};

const DatabaseIcon = ({ x = "0", y = "0" }: { x: string; y: string }) => {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <ellipse cx="9" cy="3" rx="9" ry="3" fill="hsl(var(--secondary))" stroke="hsl(var(--border))" strokeWidth="0.5" />
      <rect x="0" y="3" width="18" height="8" fill="hsl(var(--secondary))" />
      <line x1="0" y1="3" x2="0" y2="11" stroke="hsl(var(--border))" strokeWidth="0.5" />
      <line x1="18" y1="3" x2="18" y2="11" stroke="hsl(var(--border))" strokeWidth="0.5" />
      <ellipse cx="9" cy="11" rx="9" ry="3" fill="hsl(var(--secondary))" stroke="hsl(var(--border))" strokeWidth="0.5" />
    </g>
  );
};

export default DatabaseWithRestApi;

"use client" 

import * as React from "react"

import { motion } from "framer-motion";
 
interface ShiningTextProps {
  text: string;
}

export function ShiningText({ text }: ShiningTextProps) {
  return (
    <motion.h1
      className="bg-[linear-gradient(110deg,#404040,35%,#fff,50%,#404040,75%,#404040)] bg-[length:200%_100%] bg-clip-text text-xs font-recursive text-transparent"
      initial={{ backgroundPosition: "200% 0" }}
      animate={{ backgroundPosition: "-200% 0" }}
      transition={{
        repeat: Infinity,
        duration: 2.5,
        ease: "linear",
      }}
    >
      <div className="flex flex-row items-center justify-center gap-1 mt-[2px]">
        {text}
      </div>
    </motion.h1>
  );
}
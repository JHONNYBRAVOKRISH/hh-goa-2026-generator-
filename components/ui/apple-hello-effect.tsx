"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";

const initialProps: any = {
  pathLength: 0,
  opacity: 0,
};

const animateProps: any = {
  pathLength: 1,
  opacity: 1,
};

type Props = React.ComponentProps<typeof motion.svg> & {
  speed?: number;
  onAnimationComplete?: () => void;
  onClick?: () => void;
  isDark?: boolean;
};

// Multilingual Greetings Dataset
const GREETINGS = [
  { lang: "English", text: "hello", script: "Hello", type: "svg-hello" },
  { lang: "Hindi", text: "नमस्ते", script: "Namaste", type: "text" },
  { lang: "Japanese", text: "こんにちは", script: "Konnichiwa", type: "text" },
  { lang: "Chinese", text: "你好", script: "Nǐ Hǎo", type: "text" },
  { lang: "Korean", text: "안녕하세요", script: "Annyeong", type: "text" },
  { lang: "Vietnamese", text: "xin chào", script: "Xin Chào", type: "text" },
  { lang: "French", text: "bonjour", script: "Bonjour", type: "text" },
  { lang: "Spanish", text: "hola", script: "Hola", type: "text" },
  { lang: "Italian", text: "ciao", script: "Ciao", type: "text" },
  { lang: "Portuguese", text: "olá", script: "Olá", type: "text" }
];

export function AppleHelloEnglishEffect({
  className,
  speed = 1,
  onAnimationComplete,
  onClick,
  isDark = true,
  ...props
}: Props) {
  const [index, setIndex] = useState(0);

  // Rotate greeting every 3.2 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % GREETINGS.length);
    }, 3200);
    return () => clearInterval(timer);
  }, []);

  const current = GREETINGS[index];
  const calc = (x: number) => x * speed;

  return (
    <div
      onClick={onClick}
      className={cn(
        "w-full h-full flex flex-col items-center justify-center cursor-pointer select-none relative group overflow-hidden px-2 sm:px-4",
        className
      )}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, scale: 0.92, y: 10 }}
          animate={{ opacity: 1, scale: 1.05, y: 0 }}
          exit={{ opacity: 0, scale: 1.15, y: -10 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="flex flex-col items-center justify-center w-full h-full"
        >
          {current.type === "svg-hello" ? (
            <motion.svg
              className="w-full h-full max-w-[95vw] md:max-w-[1150px] mx-auto drop-shadow-[0_0_40px_rgba(255,255,255,0.25)]"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 638 200"
              fill="none"
              stroke={`url(#rgb-gradient-${isDark ? "dark" : "light"})`}
              strokeWidth="16"
            >
              <defs>
                <linearGradient id={`rgb-gradient-${isDark ? "dark" : "light"}`} x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor={isDark ? "#ffffff" : "#191919"} />
                  <stop offset="50%" stopColor="#FF007F" />
                  <stop offset="100%" stopColor="#F6D040" />
                </linearGradient>
              </defs>
              <title>hello</title>
              {/* @ts-ignore: framer-motion union type too complex */}
              <motion.path
                d="M8.69214 166.553C36.2393 151.239 61.3409 131.548 89.8191 98.0295C109.203 75.1488 119.625 49.0228 120.122 31.0026C120.37 17.6036 113.836 7.43883 101.759 7.43883C88.3598 7.43883 79.9231 17.6036 74.7122 40.9363C69.005 66.5793 64.7866 96.0036 54.1166 190.356"
                style={{ strokeLinecap: "round" }}
                initial={initialProps}
                animate={animateProps}
                transition={{ duration: calc(0.8), ease: "linear" }}
              />
              {/* @ts-ignore: framer-motion union type too complex */}
              <motion.path
                d="M55.1624 181.135C60.6251 133.114 81.4118 98.0479 107.963 98.0479C123.844 98.0479 133.937 110.703 131.071 128.817C129.457 139.487 127.587 150.405 125.408 163.06C122.869 178.941 130.128 191.348 152.122 191.348C184.197 191.348 219.189 173.523 237.097 145.915C243.198 136.509 245.68 128.073 245.928 119.884C246.176 104.996 237.739 93.8296 222.851 93.8296C203.992 93.8296 189.6 115.17 189.6 142.465C189.6 171.745 205.481 192.341 239.208 192.341C285.066 192.341 335.86 137.292 359.199 75.8585C365.788 58.513 368.26 42.4065 368.26 31.1512C368.26 17.8057 364.042 7.55823 352.131 7.55823C340.469 7.55823 332.777 16.6141 325.829 30.9129C317.688 47.4967 311.667 71.4162 309.203 98.4549C303 166.301 316.896 191.348 349.936 191.348C390 191.348 434.542 135.534 457.286 75.6686C463.803 58.513 466.275 42.4065 466.275 31.1512C466.275 17.8057 462.057 7.55823 450.146 7.55823C438.484 7.55823 430.792 16.6141 423.844 30.9129C415.703 47.4967 409.682 71.4162 407.218 98.4549C401.015 166.301 414.911 191.348 444.416 191.348C473.874 191.348 489.877 165.67 499.471 138.402C508.955 111.447 520.618 94.8221 544.935 94.8221C565.035 94.8221 580.916 109.71 580.916 137.75C580.916 168.768 560.792 192.093 535.362 192.341C512.984 192.589 498.285 174.475 499.774 147.179C501.511 116.907 519.873 94.8221 543.943 94.8221C557.839 94.8221 569.51 100.999 578.682 107.725C603.549 125.866 622.709 114.656 630.047 96.7186"
                style={{ strokeLinecap: "round" }}
                initial={initialProps}
                animate={animateProps}
                transition={{ duration: calc(2.4), ease: "linear", delay: calc(0.6) }}
              />
            </motion.svg>
          ) : (
            <div className="flex flex-col items-center justify-center text-center py-2 sm:py-4">
              <span className={`text-[68px] sm:text-[140px] md:text-[220px] font-black tracking-tighter leading-none bg-clip-text text-transparent bg-gradient-to-r ${
                isDark 
                  ? "from-white via-zinc-400 to-[#FF007F]" 
                  : "from-[#191919] via-[#8B877F] to-[#FF007F]"
              } drop-shadow-[0_0_60px_rgba(255,255,255,0.3)]`}>
                {current.text}
              </span>
              <span className={`font-mono text-xs sm:text-base font-bold tracking-[0.25em] sm:tracking-[0.3em] uppercase mt-2 px-3 sm:px-5 py-1 sm:py-1.5 rounded-full border shadow-xl ${
                isDark ? "text-zinc-200 border-zinc-700 bg-black/90" : "text-[#191919] border-[#D6D3CB] bg-[#F5F3EF]/90"
              }`}>
                {current.lang} • {current.script}
              </span>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

"use client";

import React, { useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";

interface NeonCoconutTreeProps {
  sequenceState: "idle" | "tree-drawing" | "coconut-falling" | "form-revealed";
  onTreeDrawn: () => void;
  onCoconutExited: () => void;
}

export function NeonCoconutTree({
  sequenceState,
  onTreeDrawn,
  onCoconutExited,
}: NeonCoconutTreeProps) {
  const isDrawing = sequenceState === "tree-drawing";
  const isFalling = sequenceState === "coconut-falling";
  const isVisible = isDrawing || isFalling;

  // Fail-safe timers for guaranteed progression
  useEffect(() => {
    if (isDrawing) {
      const timer = setTimeout(() => {
        onTreeDrawn();
      }, 1400);
      return () => clearTimeout(timer);
    }
  }, [isDrawing, onTreeDrawn]);

  useEffect(() => {
    if (isFalling) {
      const timer = setTimeout(() => {
        onCoconutExited();
      }, 1100);
      return () => clearTimeout(timer);
    }
  }, [isFalling, onCoconutExited]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-40 pointer-events-none flex items-center justify-between px-1 sm:px-4 md:px-6 overflow-hidden"
        >
          {/* 1. LEFT SIDE STACKED-BARK PALM TREE */}
          <div className="w-[180px] sm:w-[320px] md:w-[460px] h-[360px] sm:h-[540px] md:h-[640px] relative">
            <svg
              className="w-full h-full drop-shadow-[0_0_24px_#00FF88]"
              viewBox="0 0 500 700"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <linearGradient id="neon-bark-grad-left" x1="0%" y1="100%" x2="0%" y2="0%">
                  <stop offset="0%" stopColor="#FF007F" />
                  <stop offset="50%" stopColor="#F6D040" />
                  <stop offset="100%" stopColor="#00F0FF" />
                </linearGradient>

                <filter id="neon-glow-left" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="6" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* PALM TREE BODY (FADES OUT WHEN COCONUT FALLS) */}
              <motion.g
                animate={{ opacity: isFalling ? 0 : 1 }}
                transition={{ duration: 0.4 }}
              >
                {/* Island Base left */}
                <motion.path
                  d="M 20 640 Q 200 570 380 640 C 300 665 100 665 20 640 Z"
                  stroke="#F6D040"
                  strokeWidth="5"
                  fill="rgba(246, 208, 64, 0.08)"
                  filter="url(#neon-glow-left)"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.8 }}
                />

                {/* Left Trunk Spine */}
                <motion.path
                  d="M 170 610 C 150 500 210 380 230 250"
                  stroke="url(#neon-bark-grad-left)"
                  strokeWidth="6"
                  strokeLinecap="round"
                  filter="url(#neon-glow-left)"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.2, ease: "easeInOut" }}
                />

                {/* Bark Triangles Left */}
                {[
                  { d: "M 160 610 L 180 610 L 172 580 Z", delay: 0.2 },
                  { d: "M 154 580 L 172 580 L 165 550 Z", delay: 0.3 },
                  { d: "M 150 550 L 167 550 L 160 510 Z", delay: 0.4 },
                  { d: "M 152 510 L 170 510 L 162 470 Z", delay: 0.5 },
                  { d: "M 160 470 L 178 470 L 168 420 Z", delay: 0.6 },
                  { d: "M 172 420 L 188 420 L 178 370 Z", delay: 0.7 },
                  { d: "M 185 370 L 200 370 L 188 320 Z", delay: 0.8 },
                  { d: "M 200 320 L 213 320 L 201 270 Z", delay: 0.9 },
                ].map((bark, idx) => (
                  <motion.path
                    key={`left-bark-${idx}`}
                    d={bark.d}
                    stroke="#F6D040"
                    strokeWidth="3"
                    fill="rgba(246, 208, 64, 0.15)"
                    filter="url(#neon-glow-left)"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.4, delay: bark.delay }}
                  />
                ))}

                {/* Notched Fronds Left */}
                <motion.path
                  d="M 230 250 C 210 150 270 90 310 60 L 290 110 L 270 90 L 260 140 L 240 120 Z"
                  stroke="#00FF88"
                  strokeWidth="4.5"
                  fill="rgba(0, 255, 136, 0.12)"
                  filter="url(#neon-glow-left)"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.7, delay: 0.7 }}
                />
                <motion.path
                  d="M 230 250 C 150 210 80 240 50 310 L 100 280 L 120 310 L 160 270 L 180 295 Z"
                  stroke="#00F0FF"
                  strokeWidth="4.5"
                  fill="rgba(0, 240, 255, 0.12)"
                  filter="url(#neon-glow-left)"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.7, delay: 0.75 }}
                />
                <motion.path
                  d="M 230 250 C 180 300 150 370 160 430 L 185 380 L 200 410 L 215 365 L 225 385 Z"
                  stroke="#00FF88"
                  strokeWidth="4.5"
                  fill="rgba(0, 255, 136, 0.12)"
                  filter="url(#neon-glow-left)"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.7, delay: 0.8 }}
                />
                <motion.path
                  d="M 230 250 C 290 230 360 270 390 330 L 350 305 L 330 330 L 300 290 Z"
                  stroke="#F6D040"
                  strokeWidth="4.5"
                  fill="rgba(246, 208, 64, 0.12)"
                  filter="url(#neon-glow-left)"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.7, delay: 0.85 }}
                />

                {/* Static Coconuts */}
                <circle cx="216" cy="256" r="14" fill="#F6D040" stroke="#171717" strokeWidth="3" filter="url(#neon-glow-left)" />
                <circle cx="238" cy="260" r="14" fill="#FF007F" stroke="#00F0FF" strokeWidth="3" filter="url(#neon-glow-left)" />
              </motion.g>

              {/* FALLING COCONUT LEFT - REMAINS VISIBLE & DROPS DOWN SCREEN */}
              <motion.g
                initial={{ y: 0 }}
                animate={isFalling ? { y: 1250 } : { y: 0 }}
                transition={isFalling ? { duration: 1.1, ease: [0.42, 0, 0.58, 1] } : { duration: 0 }}
              >
                <circle cx="228" cy="250" r="22" fill="#00F0FF" stroke="#FF007F" strokeWidth="4" filter="url(#neon-glow-left)" />
                <circle cx="222" cy="245" r="3.5" fill="#FFFFFF" />
                <circle cx="234" cy="245" r="3.5" fill="#FFFFFF" />
                <circle cx="228" cy="255" r="3.5" fill="#FFFFFF" />
              </motion.g>
            </svg>
          </div>

          {/* 2. RIGHT SIDE STACKED-BARK PALM TREE */}
          <div className="w-[180px] sm:w-[320px] md:w-[460px] h-[360px] sm:h-[540px] md:h-[640px] relative">
            <svg
              className="w-full h-full drop-shadow-[0_0_30px_#00FF88]"
              viewBox="0 0 500 700"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <linearGradient id="neon-bark-grad-right" x1="0%" y1="100%" x2="0%" y2="0%">
                  <stop offset="0%" stopColor="#FF007F" />
                  <stop offset="50%" stopColor="#F6D040" />
                  <stop offset="100%" stopColor="#00F0FF" />
                </linearGradient>

                <filter id="neon-glow-right" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="6" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* PALM TREE BODY (FADES OUT WHEN COCONUT FALLS) */}
              <motion.g
                animate={{ opacity: isFalling ? 0 : 1 }}
                transition={{ duration: 0.4 }}
              >
                {/* Island Base right */}
                <motion.path
                  d="M 120 640 Q 300 570 480 640 C 400 665 200 665 120 640 Z"
                  stroke="#F6D040"
                  strokeWidth="5"
                  fill="rgba(246, 208, 64, 0.08)"
                  filter="url(#neon-glow-right)"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.8 }}
                />

                {/* Right Trunk Spine */}
                <motion.path
                  d="M 310 610 C 330 480 270 340 240 190"
                  stroke="url(#neon-bark-grad-right)"
                  strokeWidth="6"
                  strokeLinecap="round"
                  filter="url(#neon-glow-right)"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.2, ease: "easeInOut" }}
                />

                {/* Bark Triangles Right */}
                {[
                  { d: "M 300 610 L 320 610 L 312 575 Z", delay: 0.2 },
                  { d: "M 308 575 L 326 575 L 318 535 Z", delay: 0.3 },
                  { d: "M 316 535 L 334 535 L 328 495 Z", delay: 0.4 },
                  { d: "M 326 495 L 344 495 L 338 445 Z", delay: 0.5 },
                  { d: "M 336 445 L 354 445 L 348 395 Z", delay: 0.6 },
                  { d: "M 346 395 L 366 395 L 358 345 Z", delay: 0.7 },
                  { d: "M 326 345 L 348 345 L 340 290 Z", delay: 0.8 },
                  { d: "M 288 290 L 312 290 L 304 235 Z", delay: 0.9 },
                ].map((bark, idx) => (
                  <motion.path
                    key={`right-bark-${idx}`}
                    d={bark.d}
                    stroke="#FF007F"
                    strokeWidth="3"
                    fill="rgba(255, 0, 127, 0.15)"
                    filter="url(#neon-glow-right)"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.4, delay: bark.delay }}
                  />
                ))}

                {/* Notched Fronds Right */}
                <motion.path
                  d="M 240 190 C 270 80 330 20 360 0 L 330 55 L 320 35 L 300 90 L 280 70 Z"
                  stroke="#00FF88"
                  strokeWidth="5"
                  fill="rgba(0, 255, 136, 0.15)"
                  filter="url(#neon-glow-right)"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.7, delay: 0.75 }}
                />
                <motion.path
                  d="M 240 190 C 340 160 430 180 470 230 L 420 220 L 425 250 L 375 225 L 370 250 Z"
                  stroke="#FF007F"
                  strokeWidth="5"
                  fill="rgba(255, 0, 127, 0.15)"
                  filter="url(#neon-glow-right)"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.7, delay: 0.8 }}
                />
                <motion.path
                  d="M 240 190 C 320 260 360 360 350 450 L 330 390 L 315 420 L 290 365 L 280 390 Z"
                  stroke="#00F0FF"
                  strokeWidth="5"
                  fill="rgba(0, 240, 255, 0.15)"
                  filter="url(#neon-glow-right)"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.7, delay: 0.85 }}
                />
                <motion.path
                  d="M 240 190 C 150 120 60 140 20 190 L 70 185 L 80 210 L 120 185 L 130 205 Z"
                  stroke="#00FF88"
                  strokeWidth="5"
                  fill="rgba(0, 255, 136, 0.15)"
                  filter="url(#neon-glow-right)"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.7, delay: 0.9 }}
                />

                {/* Static Coconuts */}
                <circle cx="226" cy="198" r="16" fill="#F6D040" stroke="#171717" strokeWidth="3" filter="url(#neon-glow-right)" />
                <circle cx="254" cy="202" r="16" fill="#FF007F" stroke="#00FF88" strokeWidth="3" filter="url(#neon-glow-right)" />
              </motion.g>

              {/* FALLING COCONUT RIGHT - REMAINS VISIBLE & DROPS DOWN SCREEN */}
              <motion.g
                initial={{ y: 0 }}
                animate={isFalling ? { y: 1250 } : { y: 0 }}
                transition={isFalling ? { duration: 1.1, ease: [0.42, 0, 0.58, 1] } : { duration: 0 }}
              >
                <circle cx="242" cy="216" r="24" fill="#FF007F" stroke="#F6D040" strokeWidth="4" filter="url(#neon-glow-right)" />
                <circle cx="235" cy="210" r="3.5" fill="#FFFFFF" />
                <circle cx="249" cy="210" r="3.5" fill="#FFFFFF" />
                <circle cx="242" cy="222" r="3.5" fill="#FFFFFF" />
              </motion.g>
            </svg>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

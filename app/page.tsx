"use client";

import React, { useState, useEffect, useRef } from "react";
import { Twitter, Instagram, Download, Share2, Upload, X, Sun, Moon, Sparkles, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { AppleHelloEnglishEffect } from "@/components/ui/apple-hello-effect";
import { NeonCoconutTree } from "@/components/ui/neon-coconut-tree";

const AI_STACKS = [
  "PyTorch", "TensorFlow", "OpenAI", "LangChain",
  "LlamaIndex", "HuggingFace", "CUDA", "VectorDB",
  "FastAPI", "Pandas"
];

interface BuilderClass {
  id: number;
  title: string;
  description: string;
  icon: string;
  color: string;
}

export default function GeneratorPage() {
  // Theme State (Dark Mode default)
  const [isDark, setIsDark] = useState(true);

  // Easter Egg Sequence State: 'idle' | 'tree-drawing' | 'coconut-falling' | 'form-revealed'
  const [sequenceState, setSequenceState] = useState<"idle" | "tree-drawing" | "coconut-falling" | "form-revealed">("idle");

  // Blank Initial Form State (No Pre-selected Values)
  const [userName, setUserName] = useState("");
  const [twitterHandle, setTwitterHandle] = useState("");
  const [instaHandle, setInstaHandle] = useState("");
  const [selectedStacks, setSelectedStacks] = useState<string[]>([]);
  const [customStack, setCustomStack] = useState("");
  
  // Validation Error State
  const [formErrors, setFormErrors] = useState<{ name?: string; stack?: string }>({});

  // Image Upload State
  const [userImage, setUserImage] = useState<HTMLImageElement | null>(null);
  const [thumbUrl, setThumbUrl] = useState<string>("");
  const [fileName, setFileName] = useState<string>("");
  const [isDragOver, setIsDragOver] = useState(false);

  // Builder Class & Canvas State
  const [builderClass, setBuilderClass] = useState<BuilderClass>({
    id: 1,
    title: "Code Wizard",
    description: "Architect of neural networks and autonomous AI pipelines",
    icon: "🧙‍♂️",
    color: "#FF007F"
  });
  const [serialNumber, setSerialNumber] = useState("HHG-2026-0001");
  const [isGenerating, setIsGenerating] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Trigger Neon Goa Sequence
  const triggerNeonSequence = () => {
    if (sequenceState === "idle") {
      setSequenceState("tree-drawing");
    } else if (sequenceState === "form-revealed") {
      scrollToGenerator();
    }
  };

  // Smooth Scroll to Generator Section
  const scrollToGenerator = () => {
    const el = document.getElementById("generator");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Real-time viewport scroll tracking as coconut falls
  useEffect(() => {
    if (sequenceState === "coconut-falling") {
      scrollToGenerator();
    }
  }, [sequenceState]);

  // Sync selected AI stack pills to custom stack string & clear stack validation errors
  const toggleStack = (stack: string) => {
    let updated: string[];
    if (selectedStacks.includes(stack)) {
      updated = selectedStacks.filter(s => s !== stack);
    } else {
      if (selectedStacks.length < 3) {
        updated = [...selectedStacks, stack];
      } else {
        updated = selectedStacks;
      }
    }
    setSelectedStacks(updated);
    const joined = updated.join(" • ");
    setCustomStack(joined);

    if (updated.length > 0) {
      setFormErrors(prev => ({ ...prev, stack: undefined }));
      handleGenerateClassWithData(userName, joined);
    }
  };

  // Handle Photo Select
  const handleFileChange = (file: File | undefined) => {
    if (!file || !file.type.startsWith("image/")) return;
    setFileName(file.name);
    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target?.result as string;
      setThumbUrl(dataUrl);
      const img = new Image();
      img.onload = () => {
        setUserImage(img);
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  };

  const removePhoto = () => {
    setUserImage(null);
    setThumbUrl("");
    setFileName("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  // Backend API Call for Class Assignment
  const handleGenerateClassWithData = async (nameVal: string, stackVal: string) => {
    if (!nameVal.trim() || !stackVal.trim()) return;
    setIsGenerating(true);
    try {
      const res = await fetch("/api/badges/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: nameVal, techStack: stackVal })
      });
      const data = await res.json();
      if (data.success && data.badge) {
        setBuilderClass(data.badge.builderClass);
        setSerialNumber(data.badge.serialNumber);
      }
    } catch (e) {
      console.warn("Using default class:", e);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleNameBlur = () => {
    if (userName.trim()) {
      setFormErrors(prev => ({ ...prev, name: undefined }));
      handleGenerateClassWithData(userName, customStack);
    }
  };

  // Form Validation Check (Mandatory Name and Stack selection)
  const validateForm = () => {
    const errors: { name?: string; stack?: string } = {};
    if (!userName.trim()) {
      errors.name = "Name is required.";
    }
    if (selectedStacks.length === 0 && !customStack.trim()) {
      errors.stack = "Please select or type at least 1 AI stack item.";
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // HTML5 Canvas Compositing Engine (1080x1080 High-DPI Sharp Output)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const W = canvas.width;  // 1080
    const H = canvas.height; // 1080

    // 1. Background: Warm Off-White (#F5F3EF) with Grid Pattern
    ctx.fillStyle = "#F5F3EF";
    ctx.fillRect(0, 0, W, H);

    ctx.strokeStyle = "rgba(214, 211, 203, 0.4)";
    ctx.lineWidth = 1;
    const gridSize = 40;
    for (let x = 0; x < W; x += gridSize) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, H);
      ctx.stroke();
    }
    for (let y = 0; y < H; y += gridSize) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
    }

    // Outer framing border
    ctx.strokeStyle = "#171717";
    ctx.lineWidth = 16;
    ctx.strokeRect(8, 8, W - 16, H - 16);

    // Header Branding Bar
    ctx.fillStyle = "#171717";
    ctx.fillRect(40, 40, W - 80, 70);

    ctx.fillStyle = "#F5F3EF";
    ctx.font = 'bold 24px "Plus Jakarta Sans", sans-serif';
    ctx.fillText("HH GOA 2026", 70, 82);

    ctx.font = '500 16px "JetBrains Mono", monospace';
    ctx.fillStyle = "rgba(245, 243, 239, 0.7)";
    ctx.textAlign = "right";
    ctx.fillText("OFFICIAL HACKER HOUSE ID PASS", W - 70, 82);
    ctx.textAlign = "left";

    // 2. Circular Avatar Parameters
    const cx = W / 2;
    const cy = 410;
    const radius = 240;

    // A. Dark Green Background Circle (#116839)
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.fillStyle = "#116839";
    ctx.fill();

    // B. Auto-Crop User Photo into Center of Green Circle (object-fit: cover)
    if (userImage) {
      ctx.clip();
      const imgW = userImage.naturalWidth || userImage.width;
      const imgH = userImage.naturalHeight || userImage.height;
      const diameter = radius * 2;
      const scale = Math.max(diameter / imgW, diameter / imgH);
      const renderW = imgW * scale;
      const renderH = imgH * scale;
      const offsetX = cx - renderW / 2;
      const offsetY = cy - renderH / 2;
      ctx.drawImage(userImage, offsetX, offsetY, renderW, renderH);
    } else {
      ctx.clip();
      ctx.fillStyle = "#164a38";
      ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);
      ctx.fillStyle = "rgba(245, 243, 239, 0.25)";
      ctx.beginPath();
      ctx.arc(cx, cy - 40, 70, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(cx, cy + 180, 140, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // C. Dashed Magenta Border (#FF007F)
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, radius + 4, 0, Math.PI * 2);
    ctx.setLineDash([18, 14]);
    ctx.strokeStyle = "#FF007F";
    ctx.lineWidth = 7;
    ctx.stroke();
    ctx.restore();

    // D. Yellow Palm Tree Pin (#F6D040)
    const pinAngle = -Math.PI / 4;
    const pinX = cx + (radius + 4) * Math.cos(pinAngle);
    const pinY = cy + (radius + 4) * Math.sin(pinAngle);
    const pinRadius = 38;

    ctx.save();
    ctx.beginPath();
    ctx.arc(pinX, pinY, pinRadius, 0, Math.PI * 2);
    ctx.fillStyle = "#F6D040";
    ctx.fill();
    ctx.strokeStyle = "#171717";
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.translate(pinX, pinY);
    ctx.strokeStyle = "#171717";
    ctx.lineWidth = 2.5;
    ctx.lineCap = "round";

    ctx.beginPath();
    ctx.moveTo(0, 16);
    ctx.lineTo(0, -2);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, -2); ctx.quadraticCurveTo(-12, -10, -16, -2);
    ctx.moveTo(0, -2); ctx.quadraticCurveTo(12, -10, 16, -2);
    ctx.moveTo(0, -2); ctx.quadraticCurveTo(-10, -18, -4, -20);
    ctx.moveTo(0, -2); ctx.quadraticCurveTo(10, -18, 4, -20);
    ctx.stroke();
    ctx.restore();

    // 3. Digital "Builder ID" Badge Overlay
    const badgeX = 80;
    const badgeY = 670;
    const badgeW = W - 160;
    const badgeH = 340;

    ctx.save();
    ctx.fillStyle = "#FAF9F6";
    ctx.shadowColor = "rgba(0, 0, 0, 0.12)";
    ctx.shadowBlur = 24;
    ctx.shadowOffsetY = 12;
    drawRoundedRect(ctx, badgeX, badgeY, badgeW, badgeH, 24);
    ctx.fill();
    ctx.shadowColor = "transparent";
    ctx.strokeStyle = "#171717";
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.restore();

    // Green Accent Bar on left
    ctx.fillStyle = "#116839";
    drawRoundedRect(ctx, badgeX + 16, badgeY + 16, 8, badgeH - 32, 4);
    ctx.fill();

    // User Name (Placeholder if blank)
    const displayName = userName.trim() ? userName.trim() : "YOUR NAME HERE";
    ctx.fillStyle = userName.trim() ? "#171717" : "#8B877F";
    ctx.font = '800 44px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(displayName, badgeX + 44, badgeY + 68);

    // Builder Class Pill
    const classText = userName.trim() && customStack.trim()
      ? `${builderClass.icon} ${builderClass.title.toUpperCase()}`
      : "⚡ CHOOSE STACK & NAME";
    ctx.font = '700 16px "Plus Jakarta Sans", sans-serif';
    const pillWidth = ctx.measureText(classText).width + 36;

    ctx.fillStyle = userName.trim() && customStack.trim() ? (builderClass.color || "#FF007F") : "#8B877F";
    drawRoundedRect(ctx, badgeX + 44, badgeY + 92, pillWidth, 36, 18);
    ctx.fill();

    ctx.fillStyle = "#FFFFFF";
    ctx.fillText(classText, badgeX + 62, badgeY + 116);

    // Tech Stack (Placeholder if blank)
    ctx.font = '600 18px "JetBrains Mono", monospace';
    ctx.fillStyle = "#8B877F";
    ctx.fillText("STACK:", badgeX + 44, badgeY + 172);

    const displayStack = customStack.trim() ? customStack.trim() : "SELECT YOUR AI STACK";
    ctx.fillStyle = customStack.trim() ? "#171717" : "#8B877F";
    ctx.font = '600 20px "JetBrains Mono", monospace';
    ctx.fillText(displayStack, badgeX + 130, badgeY + 172);

    // Divider Line
    ctx.strokeStyle = "#D6D3CB";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(badgeX + 44, badgeY + 204);
    ctx.lineTo(badgeX + badgeW - 200, badgeY + 204);
    ctx.stroke();

    // Metadata Footer with Twitter Handle
    ctx.font = '600 14px "JetBrains Mono", monospace';
    ctx.fillStyle = "#8B877F";
    ctx.fillText(`ID: ${serialNumber}`, badgeX + 44, badgeY + 236);

    const handleText = twitterHandle.trim() ? `@${twitterHandle.trim()}` : "@yourhandle";
    ctx.fillText(`X: ${handleText}`, badgeX + 280, badgeY + 236);

    ctx.font = '700 13px "Plus Jakarta Sans", sans-serif';
    ctx.fillStyle = "#116839";
    ctx.fillText("VERIFIED PARTICIPANT • 2026", badgeX + 44, badgeY + 286);

    // QR Code Graphic
    drawQRCodeGraphic(ctx, badgeX + badgeW - 160, badgeY + 180, 120, 120);

  }, [userName, customStack, twitterHandle, builderClass, serialNumber, userImage]);

  function drawRoundedRect(ctx: CanvasRenderingContext2D, x: number, y: number, width: number, height: number, radius: number) {
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + width - radius, y);
    ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
    ctx.lineTo(x + width, y + height - radius);
    ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
    ctx.lineTo(x + radius, y + height);
    ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
    ctx.closePath();
  }

  function drawQRCodeGraphic(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number) {
    ctx.save();
    ctx.fillStyle = "#171717";
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = "#FAF9F6";
    const size = w / 6;
    ctx.fillRect(x + 8, y + 8, size * 1.5, size * 1.5);
    ctx.fillRect(x + w - 8 - size * 1.5, y + 8, size * 1.5, size * 1.5);
    ctx.fillRect(x + 8, y + h - 8 - size * 1.5, size * 1.5, size * 1.5);
    ctx.fillRect(x + size * 2.5, y + size * 1.2, size, size);
    ctx.fillRect(x + size * 1.5, y + size * 3.5, size * 1.2, size * 1.2);
    ctx.fillRect(x + size * 3.5, y + size * 3.5, size * 1.5, size * 1.2);
    ctx.fillRect(x + size * 3.2, y + size * 2.2, size, size);
    ctx.restore();
  }

  // 1-Click Download PNG (With Mandatory Validation)
  const downloadCanvasImage = () => {
    if (!validateForm()) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement("a");
    const safeName = (userName || "Builder").replace(/[^a-z0-9]/gi, "_");
    link.download = `HH_Goa_2026_ID_${safeName}.png`;
    link.href = canvas.toDataURL("image/png", 1.0);
    link.click();
  };

  // Share to X Web Intent (With Mandatory Validation)
  const shareToXIntent = () => {
    if (!validateForm()) return;
    const handle = twitterHandle ? `@${twitterHandle}` : "";
    const tweetText = `Just generated my official HH Goa 2026 Builder Pass! ${handle}\nAssigned Class: ${builderClass.icon} ${builderClass.title}\nStack: ${customStack}\n\nReady to build in Goa! 🌴🚀\n\n#FrameInGoa #HHGoa2026`;
    const shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(tweetText)}`;
    window.open(shareUrl, "_blank");
  };

  return (
    <div className={`w-full min-h-screen font-sans transition-colors duration-300 ${
      isDark
        ? "bg-black text-white selection:bg-white selection:text-black"
        : "bg-[#F5F3EF] text-[#191919] selection:bg-[#191919] selection:text-[#F5F3EF]"
    }`}>
      {/* NEON GOA DUAL PALM TREE EASTER EGG */}
      <NeonCoconutTree
        sequenceState={sequenceState}
        onTreeDrawn={() => setSequenceState("coconut-falling")}
        onCoconutExited={() => setSequenceState("form-revealed")}
      />

      <div className={`page-container transition-colors duration-300 ${
        isDark ? "bg-black" : "bg-[#F5F3EF]"
      }`}>

        {/* 1. RESPONSIVE FLOATING NAVBAR */}
        <header className="fixed top-4 sm:top-5 left-0 right-0 z-50 flex justify-center pointer-events-none px-3">
          <nav className={`pointer-events-auto w-[calc(100%-24px)] max-w-[420px] h-[50px] sm:h-[54px] rounded-full flex items-center justify-between px-3.5 sm:px-4 border shadow-xl relative transition-all duration-300 ${
            isDark
              ? "bg-black/90 border-white/10 text-white backdrop-blur-md"
              : "bg-[#F5F3EF]/90 border-[#D6D3CB] text-[#191919] backdrop-blur-md"
          }`}>
            {/* Empty Spacer on Left */}
            <div className="w-8 sm:w-9"></div>

            {/* CENTERED LOGO */}
            <div className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center transition-transform hover:scale-110 cursor-pointer ${
              isDark ? "bg-white text-black" : "bg-[#171717] text-[#F5F3EF]"
            }`} onClick={triggerNeonSequence} title="HH Goa 2026 - Click to Launch Neon Sequence">
              <svg width="18" height="18" className="sm:w-5 sm:h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22v-9"/>
                <path d="M12 13c-2-3-6-3-9 0 3-4 7-4 9 0z"/>
                <path d="M12 13c2-3 6-3 9 0-3-4-7-4-9 0z"/>
                <path d="M12 10c-3-2-4-6-1-9 0 4 2 7 1 9z"/>
                <path d="M12 10c3-2 4-6 1-9 0 4-2 7-1 9z"/>
              </svg>
            </div>

            {/* RIGHT SIDE: DARK/LIGHT THEME TOGGLE BUTTON */}
            <button
              onClick={() => setIsDark(!isDark)}
              className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center border transition-all ${
                isDark
                  ? "border-zinc-800 text-zinc-300 hover:text-white hover:border-zinc-500 bg-zinc-900"
                  : "border-[#D6D3CB] text-[#191919] hover:bg-[#E8E7E2] bg-white"
              }`}
              title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {isDark ? <Sun size={16} className="sm:w-[18px] sm:h-[18px]" /> : <Moon size={16} className="sm:w-[18px] sm:h-[18px]" />}
            </button>
          </nav>
        </header>

        {/* 2. RESPONSIVE HERO SECTION */}
        <section className={`w-full max-w-[1728px] min-h-[85vh] sm:min-h-screen pt-24 sm:pt-32 pb-12 flex flex-col items-center justify-center text-center relative overflow-hidden transition-colors duration-300 ${
          isDark ? "bg-black text-white" : "bg-[#F5F3EF] text-[#191919]"
        }`} id="hero">
          
          {/* HIGH VISIBILITY BACKGROUND HELLO SVG LAYER */}
          <div
            onClick={triggerNeonSequence}
            className="absolute inset-0 z-0 flex items-center justify-center pointer-events-auto opacity-85 hover:opacity-100 transition-opacity cursor-pointer px-2"
            title="Click Hero background to launch Neon Goa Easter Egg"
          >
            <AppleHelloEnglishEffect
              speed={1.2}
              isDark={isDark}
              className="w-full h-full max-w-[95vw] md:max-w-[1300px] object-contain"
            />
          </div>

          {/* OVERLAPPING HERO TEXT FOREGROUND LAYER */}
          <motion.div
            animate={
              sequenceState === "idle"
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: -40 }
            }
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="flex flex-col items-center w-full px-4 sm:px-8 relative z-10 pointer-events-none"
          >
            <h3 className={`font-mono text-[10px] sm:text-xs font-semibold tracking-[0.18em] sm:tracking-[0.2em] uppercase mb-4 sm:mb-5 backdrop-blur-[2px] px-3.5 py-1.5 rounded-full border transition-colors duration-300 flex items-center gap-1.5 ${
              isDark ? "text-zinc-300/80 bg-black/60 border-white/10" : "text-[#8B877F] bg-[#F5F3EF]/60 border-[#D6D3CB]"
            }`}>
              <Sparkles size={12} className="text-[#FF007F]" />
              HH GOA 2026 • HACKER HOUSE IDENTITY
            </h3>

            {/* RESPONSIVE HEADLINE */}
            <h1 className={`text-[38px] sm:text-[68px] md:text-[84px] lg:text-[90px] font-extrabold leading-[0.98] sm:leading-[0.9] tracking-tighter max-w-[1000px] mx-auto drop-shadow-xl transition-all duration-300 ${
              isDark
                ? "text-white/40 hover:text-white/80"
                : "text-[#191919]/45 hover:text-[#191919]/80"
            }`}>
              The identity layer for<br />HH Goa 2026.
            </h1>

            <p className={`text-base sm:text-lg md:text-xl max-w-[90vw] sm:max-w-[680px] mx-auto mt-4 sm:mt-6 leading-relaxed backdrop-blur-[2px] px-4 sm:px-6 py-2 rounded-2xl transition-colors duration-300 ${
              isDark ? "text-zinc-300/60 bg-black/30" : "text-[#191919]/65 bg-[#F5F3EF]/30"
            }`}>
              Turn your name and stack into a verifiable builder class. Generate your frame, claim your spot on the ladder, and join the network.
            </p>

            <span
              onClick={triggerNeonSequence}
              className={`text-[10px] sm:text-xs font-mono tracking-widest uppercase mt-6 sm:mt-8 block pointer-events-auto cursor-pointer hover:underline border px-3.5 py-1.5 rounded-full transition-all ${
                isDark ? "text-zinc-400/80 border-zinc-800 bg-black/60 hover:text-white" : "text-[#8B877F] border-[#D6D3CB] bg-[#F5F3EF]/60 hover:text-black"
              }`}
            >
              🌴 Click background to launch Neon Goa Easter Egg 🌴
            </span>
          </motion.div>
        </section>

        {/* 3. RESPONSIVE GENERATOR INTERFACE */}
        <motion.section
          initial={{ opacity: 0, y: sequenceState === "form-revealed" ? 0 : 80 }}
          animate={
            sequenceState === "form-revealed" || sequenceState === "idle"
              ? { opacity: 1, y: 0 }
              : { opacity: 0.3, y: 40 }
          }
          transition={{ duration: 0.8, ease: "easeOut" }}
          className={`w-full max-w-[1728px] min-h-auto md:min-h-[1120px] px-4 sm:px-8 md:px-[94px] pb-16 sm:pb-20 flex flex-col items-center relative transition-colors duration-300 ${
            isDark ? "bg-black" : "bg-[#F5F3EF]"
          }`}
          id="generator"
        >
          <div className={`self-start font-mono text-[10px] sm:text-xs font-semibold tracking-[0.12em] mb-4 sm:mb-6 transition-colors duration-300 ${
            isDark ? "text-zinc-500" : "text-[#8B877F]"
          }`}>
            01 / THE BUILDER FRAME GENERATOR
          </div>

          <div className={`w-full max-w-[1540px] border rounded-[24px] sm:rounded-[36px] flex flex-col-reverse lg:flex-row overflow-hidden relative shadow-2xl transition-colors duration-300 ${
            isDark
              ? "bg-[#121212] border-white/10"
              : "bg-[#E8E7E2] border-[#D6D3CB]"
          }`}>
            {/* Top gradient glow line */}
            <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>

            {/* LEFT COLUMN: FORM INPUTS */}
            <div className={`w-full lg:w-1/2 p-6 sm:p-10 md:p-14 flex flex-col justify-start border-b lg:border-b-0 lg:border-r transition-colors duration-300 ${
              isDark ? "border-zinc-800" : "border-[#D6D3CB]"
            }`}>
              <h2 className={`text-2xl sm:text-3xl font-bold tracking-tight mb-2 ${
                isDark ? "text-white" : "text-[#191919]"
              }`}>Enter your details</h2>
              <p className={`text-xs sm:text-sm mb-6 sm:mb-8 ${
                isDark ? "text-zinc-400" : "text-[#8B877F]"
              }`}>Provide your information to render your HH Goa 2026 badge frame and claim your builder class.</p>

              <form onSubmit={(e) => e.preventDefault()} className="space-y-5 sm:space-y-6">
                {/* NAME INPUT (BLANK INITIALLY & MANDATORY) */}
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <label className={`text-xs font-bold tracking-wider uppercase ${
                      isDark ? "text-zinc-400" : "text-[#191919]"
                    }`}>Enter your Name <span className="text-[#FF007F]">*</span></label>
                    {formErrors.name && (
                      <span className="text-xs text-[#FF007F] font-semibold flex items-center gap-1">
                        <AlertCircle size={12} /> {formErrors.name}
                      </span>
                    )}
                  </div>
                  <input
                    type="text"
                    value={userName}
                    onChange={(e) => {
                      setUserName(e.target.value);
                      if (e.target.value.trim()) setFormErrors(prev => ({ ...prev, name: undefined }));
                    }}
                    onBlur={handleNameBlur}
                    placeholder="Enter your full name..."
                    className={`w-full h-[48px] sm:h-[52px] border rounded-xl px-4 text-sm sm:text-base focus:outline-none transition-colors ${
                      formErrors.name
                        ? "border-[#FF007F] bg-[#FF007F]/10 text-white"
                        : (isDark
                            ? "bg-black border-zinc-800 text-white focus:border-white"
                            : "bg-[#FAF9F6] border-[#D6D3CB] text-[#191919] focus:border-[#191919]")
                    }`}
                  />
                </div>

                {/* SOCIAL LINKS (TWITTER & INSTAGRAM - BLANK INITIALLY) */}
                <div className="flex flex-col sm:flex-row gap-4 sm:gap-5">
                  <div className="flex-1 flex flex-col gap-2">
                    <label className={`flex items-center gap-2 text-xs font-bold tracking-wider uppercase ${
                      isDark ? "text-zinc-400" : "text-[#9A643B]"
                    }`}>
                      <Twitter size={14} /> Twitter
                    </label>
                    <div className={`rounded-xl px-4 h-[48px] sm:h-[52px] flex items-center gap-2 border transition-colors ${
                      isDark
                        ? "bg-black border-zinc-800 focus-within:border-white"
                        : "bg-[#FAF9F6] border-[#D6D3CB] focus-within:border-[#191919]"
                    }`}>
                      <span className={`font-mono text-sm sm:text-base ${isDark ? "text-zinc-600" : "text-[#BCB8AF]"}`}>@</span>
                      <input
                        type="text"
                        value={twitterHandle}
                        onChange={(e) => setTwitterHandle(e.target.value)}
                        placeholder="your_handle"
                        className={`bg-transparent border-none outline-none text-sm sm:text-base w-full ${
                          isDark ? "text-white placeholder:text-zinc-700" : "text-[#191919] placeholder:text-[#BCB8AF]"
                        }`}
                      />
                    </div>
                  </div>

                  <div className="flex-1 flex flex-col gap-2">
                    <label className={`flex items-center gap-2 text-xs font-bold tracking-wider uppercase ${
                      isDark ? "text-zinc-400" : "text-[#9A643B]"
                    }`}>
                      <Instagram size={14} /> Instagram
                    </label>
                    <div className={`rounded-xl px-4 h-[48px] sm:h-[52px] flex items-center gap-2 border transition-colors ${
                      isDark
                        ? "bg-black border-zinc-800 focus-within:border-white"
                        : "bg-[#FAF9F6] border-[#D6D3CB] focus-within:border-[#191919]"
                    }`}>
                      <span className={`font-mono text-base ${isDark ? "text-zinc-600" : "text-[#BCB8AF]"}`}>@</span>
                      <input
                        type="text"
                        value={instaHandle}
                        onChange={(e) => setInstaHandle(e.target.value)}
                        placeholder="your_handle"
                        className={`bg-transparent border-none outline-none text-sm sm:text-base w-full ${
                          isDark ? "text-white placeholder:text-zinc-700" : "text-[#191919] placeholder:text-[#BCB8AF]"
                        }`}
                      />
                    </div>
                  </div>
                </div>

                {/* AI STACK SELECTOR (NO PRE-SELECTION & MANDATORY) */}
                <div className={`border rounded-2xl p-4 sm:p-5 transition-colors duration-300 ${
                  formErrors.stack
                    ? "border-[#FF007F] bg-[#FF007F]/5"
                    : (isDark ? "bg-black border-zinc-800" : "bg-[#FAF9F6] border-[#D6D3CB]")
                }`}>
                  <div className="flex items-center justify-between mb-3 sm:mb-4">
                    <div className="flex items-center gap-2">
                      <h3 className={`text-lg sm:text-xl font-bold tracking-tight ${isDark ? "text-[#FF007F]" : "text-[#191919]"}`}>AI Track Stack <span className="text-[#FF007F]">*</span></h3>
                    </div>
                    <div className={`border rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                      isDark ? "border-zinc-800 text-zinc-400 bg-black" : "border-[#D6D3CB] text-[#9A643B] bg-[#F5F3EF]"
                    }`}>
                      <span className={selectedStacks.length > 0 ? (isDark ? "text-white" : "text-[#191919]") : ""}>{selectedStacks.length}</span>/3
                    </div>
                  </div>

                  {formErrors.stack && (
                    <div className="mb-3 text-xs text-[#FF007F] font-semibold flex items-center gap-1">
                      <AlertCircle size={13} /> {formErrors.stack}
                    </div>
                  )}

                  <div className="flex flex-wrap gap-2 sm:gap-2.5">
                    {AI_STACKS.map((stack) => {
                      const isSelected = selectedStacks.includes(stack);
                      return (
                        <button
                          key={stack}
                          type="button"
                          onClick={() => toggleStack(stack)}
                          className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-semibold border transition-all ${
                            isSelected
                              ? (isDark
                                  ? "bg-white text-black border-transparent shadow-[0_0_24px_rgba(255,255,255,0.25)] scale-105"
                                  : "bg-[#191919] text-[#F5F3EF] border-[#191919] scale-105")
                              : (isDark
                                  ? "bg-black text-zinc-400 border-zinc-800 hover:border-zinc-500 hover:text-white"
                                  : "bg-[#F5F3EF] text-[#5C5C5C] border-[#D9C4A9] hover:border-[#191919]")
                          }`}
                        >
                          {stack}
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex flex-col gap-2 mt-4">
                    <label className={`text-xs font-bold tracking-wider uppercase ${
                      isDark ? "text-zinc-400" : "text-[#8B877F]"
                    }`}>Custom Stack</label>
                    <input
                      type="text"
                      value={customStack}
                      onChange={(e) => {
                        setCustomStack(e.target.value);
                        if (e.target.value.trim()) setFormErrors(prev => ({ ...prev, stack: undefined }));
                      }}
                      onBlur={() => handleGenerateClassWithData(userName, customStack)}
                      placeholder="e.g. OpenAI • LangChain • PyTorch"
                      className={`w-full h-[44px] border rounded-xl px-4 text-xs sm:text-sm focus:outline-none transition-colors ${
                        isDark
                          ? "bg-[#121212] border-zinc-800 text-white focus:border-white"
                          : "bg-white border-[#D6D3CB] text-[#191919] focus:border-[#191919]"
                      }`}
                    />
                  </div>
                </div>

                {/* UPLOAD PHOTO DROPZONE */}
                <div className="flex flex-col gap-2">
                  <label className={`text-xs font-bold tracking-wider uppercase ${
                    isDark ? "text-zinc-400" : "text-[#191919]"
                  }`}>Upload Photo</label>
                  <div
                    onClick={() => fileInputRef.current?.click()}
                    onDragOver={(e) => { e.preventDefault(); setIsDragOver(true); }}
                    onDragLeave={() => setIsDragOver(false)}
                    onDrop={(e) => {
                      e.preventDefault();
                      setIsDragOver(false);
                      if (e.dataTransfer.files?.[0]) handleFileChange(e.dataTransfer.files[0]);
                    }}
                    className={`w-full h-[110px] sm:h-[120px] border-2 dashed rounded-2xl flex items-center justify-center cursor-pointer transition-colors p-4 ${
                      isDark
                        ? (isDragOver ? "bg-zinc-900 border-white" : "bg-black border-zinc-800 hover:border-zinc-500")
                        : (isDragOver ? "bg-white border-[#191919]" : "bg-[#FAF9F6] border-[#D6D3CB] hover:border-[#191919]")
                    }`}
                  >
                    <input
                      type="file"
                      ref={fileInputRef}
                      accept="image/*"
                      onChange={(e) => handleFileChange(e.target.files?.[0])}
                      className="hidden"
                    />
                    {!thumbUrl ? (
                      <div className="flex flex-col items-center text-center pointer-events-none">
                        <div className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center mb-1 ${
                          isDark ? "bg-zinc-900 text-white" : "bg-[#EFEEE9] text-[#191919]"
                        }`}>
                          <Upload size={16} className="sm:w-[18px] sm:h-[18px]" />
                        </div>
                        <span className={`text-xs sm:text-sm font-medium ${isDark ? "text-white" : "text-[#191919]"}`}>
                          Drag & drop portrait, or <strong className="underline">browse file</strong>
                        </span>
                        <span className={`text-[10px] sm:text-xs mt-0.5 ${isDark ? "text-zinc-500" : "text-[#8B877F]"}`}>
                          Auto-centers into circle • Max 10MB
                        </span>
                      </div>
                    ) : (
                      <div className={`flex items-center gap-3 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full ${
                        isDark ? "bg-zinc-900" : "bg-[#EFEEE9]"
                      }`} onClick={(e) => e.stopPropagation()}>
                        <img src={thumbUrl} alt="Preview" className="w-8 h-8 sm:w-9 sm:h-9 rounded-full object-cover" />
                        <span className={`text-xs sm:text-sm font-semibold truncate max-w-[150px] ${isDark ? "text-white" : "text-[#191919]"}`}>{fileName}</span>
                        <button type="button" onClick={removePhoto} className="text-zinc-400 hover:text-white ml-1">
                          <X size={14} />
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* ASSIGNED BUILDER CLASS */}
                <div className={`p-3.5 sm:p-4 border rounded-xl flex items-center justify-between ${
                  isDark ? "bg-black border-zinc-800" : "bg-[#FAF9F6] border-[#D6D3CB]"
                }`}>
                  <span className={`text-[10px] sm:text-xs font-bold tracking-widest uppercase ${
                    isDark ? "text-zinc-500" : "text-[#8B877F]"
                  }`}>BUILDER CLASS</span>
                  <div className="flex items-center gap-1.5 font-bold text-sm sm:text-base text-[#116839]">
                    <span>{builderClass.icon}</span>
                    <span style={{ color: builderClass.color }}>{builderClass.title}</span>
                  </div>
                </div>
              </form>
            </div>

            {/* RIGHT COLUMN: OUTPUT CANVAS PREVIEW */}
            <div className={`w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-10 md:p-12 relative transition-colors duration-300 ${
              isDark ? "bg-[#121215]" : "bg-[#EFEEE9]"
            }`}>
              <div className="w-[300px] h-[300px] sm:w-[480px] sm:h-[480px] md:w-[600px] md:h-[600px] rounded-2xl sm:rounded-3xl overflow-hidden shadow-[0_20px_48px_rgba(0,0,0,0.4)] bg-white relative">
                <canvas ref={canvasRef} width={1080} height={1080} className="w-full h-full block" />
                {isGenerating && (
                  <div className="absolute inset-0 bg-black/80 backdrop-blur-sm flex flex-col items-center justify-center gap-3 text-white font-semibold text-xs sm:text-sm">
                    <div className="w-8 h-8 border-3 border-zinc-700 border-t-[#FF007F] rounded-full animate-spin"></div>
                    <span>Generating Badge...</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* ACTION BUTTONS BELOW CARD */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-5 mt-8 sm:mt-10 w-full sm:w-auto px-4">
            <button
              onClick={downloadCanvasImage}
              className={`w-full sm:w-auto h-[50px] sm:h-[54px] px-8 sm:px-9 font-bold text-sm sm:text-base rounded-xl flex items-center justify-center gap-2.5 shadow-lg transition-all hover:-translate-y-0.5 ${
                isDark
                  ? "bg-white text-black hover:bg-zinc-200"
                  : "bg-[#171717] text-[#F5F3EF] hover:bg-black"
              }`}
            >
              <Download size={18} className="sm:w-[20px] sm:h-[20px]" />
              1-Click Download
            </button>

            <button
              onClick={shareToXIntent}
              className={`w-full sm:w-auto h-[50px] sm:h-[54px] px-8 sm:px-9 font-bold text-sm sm:text-base border rounded-xl flex items-center justify-center gap-2.5 transition-all hover:-translate-y-0.5 ${
                isDark
                  ? "bg-transparent text-white border-white/20 hover:bg-white/10"
                  : "bg-transparent text-[#171717] border-[#171717] hover:bg-[#171717] hover:text-[#F5F3EF]"
              }`}
            >
              <Share2 size={16} className="sm:w-[18px] sm:h-[18px]" />
              Share to X
            </button>
          </div>
        </motion.section>

        {/* 4. RESPONSIVE MANIFESTO */}
        <section className={`w-full max-w-[1728px] h-auto min-h-[380px] py-16 px-4 sm:px-8 relative flex items-center justify-center overflow-hidden transition-colors duration-300 ${
          isDark ? "bg-black text-white" : "bg-[#F5F3EF] text-[#191919]"
        }`} id="manifesto">
          <div className={`hidden lg:block absolute left-[60px] top-[140px] w-[220px] h-[280px] border rounded-3xl p-4 shadow-2xl -rotate-6 opacity-75 hover:opacity-100 hover:scale-105 transition-all ${
            isDark ? "bg-[#121212] border-white/10" : "bg-[#E8E7E2] border-[#D6D3CB]"
          }`}>
            <div className={`w-full h-full rounded-2xl flex items-end p-4 ${
              isDark ? "bg-zinc-900" : "bg-gradient-to-br from-[#e2dfd7] to-[#d8d4c9]"
            }`}>
              <span className={`font-mono text-xs font-bold px-2 py-1 rounded ${
                isDark ? "text-[#FF007F] bg-black" : "text-[#191919] bg-[#FAF9F6]"
              }`}>GOA • 2026</span>
            </div>
          </div>

          <div className={`hidden lg:block absolute right-[60px] top-[180px] w-[220px] h-[280px] border rounded-3xl p-4 shadow-2xl rotate-8 opacity-75 hover:opacity-100 hover:scale-105 transition-all ${
            isDark ? "bg-[#121212] border-white/10" : "bg-[#E8E7E2] border-[#D6D3CB]"
          }`}>
            <div className={`w-full h-full rounded-2xl flex items-end p-4 ${
              isDark ? "bg-zinc-900" : "bg-gradient-to-br from-[#e2dfd7] to-[#d8d4c9]"
            }`}>
              <span className={`font-mono text-xs font-bold px-2 py-1 rounded ${
                isDark ? "text-white bg-black" : "text-[#191919] bg-[#FAF9F6]"
              }`}>NETWORK • PROOF</span>
            </div>
          </div>

          <div className="w-full max-w-[900px] text-center relative z-10 px-4">
            <p className={`text-[24px] sm:text-[36px] md:text-[49px] font-extrabold leading-[1.18] sm:leading-[1.12] tracking-tighter ${
              isDark ? "text-white" : "text-[#191919]"
            }`}>
              "Great builders don't just write code; they build ecosystems. Your HH Goa ID is more than a frame—it is your cryptographic proof of participation in the defining hackathon of 2026."
            </p>
          </div>
        </section>

        {/* 5. RESPONSIVE FOOTER */}
        <footer className={`w-full max-w-[1728px] h-auto min-h-[400px] px-6 sm:px-12 md:px-[94px] py-12 sm:py-16 flex flex-col justify-between items-center relative border-t transition-colors duration-300 ${
          isDark ? "bg-black text-white border-white/10" : "bg-[#171717] text-[#F5F3EF] border-[#27272a]"
        }`}>
          <div className="flex flex-col items-center my-4">
            <div className="w-[120px] h-[120px] sm:w-[170px] sm:h-[170px] border border-white/20 rounded-full flex items-center justify-center hover:border-white transition-all hover:scale-105 cursor-pointer" onClick={triggerNeonSequence}>
              <svg width="60" height="60" className="sm:w-[84px] sm:h-[84px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22v-9"/>
                <path d="M12 13c-2-3-6-3-9 0 3-4 7-4 9 0z"/>
                <path d="M12 13c2-3 6-3 9 0-3-4-7-4-9 0z"/>
                <path d="M12 10c-3-2-4-6-1-9 0 4 2 7 1 9z"/>
                <path d="M12 10c3-2 4-6 1-9 0 4-2 7-1 9z"/>
              </svg>
            </div>
            <div className="text-2xl sm:text-3xl font-bold tracking-tight text-white mt-6 sm:mt-9">See you in Goa.</div>
          </div>

          <div className="w-full flex flex-col sm:flex-row items-center justify-between border-t border-white/10 pt-6 gap-4 text-center">
            <span className="text-xs opacity-60">© 2026 HH Goa Hacker House. All rights reserved.</span>
            <div className="flex items-center gap-6 sm:gap-8 text-xs sm:text-sm opacity-70">
              <a href="#" className="hover:opacity-100 transition-opacity">Rules</a>
              <a href="#" className="hover:opacity-100 transition-opacity">Privacy</a>
              <a href="https://x.com" target="_blank" rel="noopener" className="hover:opacity-100 transition-opacity">X (Twitter)</a>
              <a href="https://github.com" target="_blank" rel="noopener" className="hover:opacity-100 transition-opacity">Github</a>
            </div>
          </div>
        </footer>

      </div>
    </div>
  );
}

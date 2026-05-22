import { useRef, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "motion/react";
import { ArrowDown, HelpCircle, Sparkles } from "lucide-react";
import { SIGNATURE_FRAGRANCES } from "../data";
import { Fragrance } from "../types";
import aetherEspritImg from "@/assets/Perfume_bottle_on_frozen_moss_202605222336.jpeg";
import santalNuitImg from "@/assets/Perfume_bottle_with_walnut_wood_202605222336.jpeg";
import vertDesertImg from "@/assets/Perfume_bottle_in_desert_sand_202605222336.jpeg";
import epineNoireImg from "@/assets/Perfume_bottle_with_roses_202605222336.jpeg";
import santalAmbreImg from "@/assets/Luxury_perfume_bottle_SANTAL_AMBRÉ_202605222336.jpeg";
import auraEsmeraldaImg from "@/assets/Perfume_bottle_with_fig_leaves_202605222336.jpeg";
import aetherPurImg from "@/assets/Luxury_perfume_bottle_AETHER_PUR_202605222336.jpeg";

interface HeroProps {
  onSelectProduct: (fragrance: Fragrance) => void;
}

export default function Hero({ onSelectProduct }: HeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  
  // Track scroll activity specifically over this hero canvas container section
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  // Calculate distinct layered translation scales for deep 3D perspective
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-40%"]);
  const bottleY = useTransform(scrollYProgress, [0, 1], ["0%", "-18%"]);
  const bottleScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const bottleRotate = useTransform(scrollYProgress, [0, 1], [0, 6]);
  const headerOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const uiOverlayY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  const handleScrollToNext = () => {
    const el = document.getElementById("collections");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const HERO_FAN_BOTTLES = [
    {
      id: "left-3",
      name: "SANTAL AMBRÉ",
      year: "2023",
      imageSrc: santalAmbreImg,
      targetId: "santal-ambre",
      offsetX: -480,
      translateY: 85,
      rotate: -36,
      zIndex: 10,
      quote: "Nocturnal Honey & Aged Cask"
    },
    {
      id: "left-2",
      name: "VERT DÉSERT",
      year: "2025",
      imageSrc: vertDesertImg,
      targetId: "vert-desert",
      offsetX: -320,
      translateY: 40,
      rotate: -22,
      zIndex: 15,
      quote: "Juniper and Desert Clay"
    },
    {
      id: "left-1",
      name: "SANTAL NUIT",
      year: "2023",
      imageSrc: santalNuitImg,
      targetId: "santal-nuit",
      offsetX: -160,
      translateY: 10,
      rotate: -10,
      zIndex: 20,
      quote: "Smoked Walnut & Spice"
    },
    {
      id: "center-0",
      name: "AURA ESMERALDA",
      year: "2024",
      imageSrc: auraEsmeraldaImg,
      targetId: "aura-esmeralda",
      offsetX: 0,
      translateY: -20,
      rotate: 0,
      zIndex: 30,
      quote: "The Signature Damask Rose"
    },
    {
      id: "right-1",
      name: "L'ÉPINE NOIRE",
      year: "2024",
      imageSrc: epineNoireImg,
      targetId: "epine-noire",
      offsetX: 160,
      translateY: 10,
      rotate: 10,
      zIndex: 20,
      quote: "Drunk Rose & Smoked Oud"
    },
    {
      id: "right-2",
      name: "AETHER ESPRIT",
      year: "2024",
      imageSrc: aetherEspritImg,
      targetId: "aether",
      offsetX: 320,
      translateY: 40,
      rotate: 22,
      zIndex: 15,
      quote: "Cold Ozone & Glacial Mint"
    },
    {
      id: "right-3",
      name: "AETHER PUR",
      year: "2024",
      imageSrc: aetherPurImg,
      targetId: "aether-pur",
      offsetX: 480,
      translateY: 85,
      rotate: 36,
      zIndex: 10,
      quote: "Crisp Botanical Mineral"
    }
  ];

  const handleBottleClick = (targetId: string) => {
    const matchedFrag = SIGNATURE_FRAGRANCES.find(f => f.id === targetId);
    if (matchedFrag) {
      onSelectProduct(matchedFrag);
    }
  };

  return (
    <section
      ref={containerRef}
      id="hero-container"
      className="relative h-[115vh] md:h-[135vh] w-full overflow-hidden bg-[#0c0b0a] flex items-center justify-center select-none"
    >
      {/* 1. Deepest Layer: Cinematic Background Ambient Gradient */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-stone-900 via-neutral-950 to-[#070606] opacity-100 flex items-center justify-center pointer-events-none"
      >
        {/* Ambient subtle light orb */}
        <div className="absolute w-[600px] h-[600px] rounded-full bg-amber-500/5 blur-[120px] mix-blend-screen animate-pulse" style={{ animationDuration: "12s" }} />
        <div className="absolute top-1/4 left-1/3 w-[450px] h-[450px] rounded-full bg-stone-300/3 blur-[140px] mix-blend-screen" />
      </motion.div>

      {/* 2. Middle Layer: Grand Luxury Typography (Sits behind product) */}
      <div className="absolute inset-x-0 inset-y-0 flex flex-col justify-center items-center pointer-events-none select-none z-10">
        <motion.div
          style={{ y: textY, opacity: headerOpacity }}
          className="text-center px-4"
        >
          <span className="block font-mono text-[10px] tracking-[0.6em] text-amber-100/40 uppercase mb-4">
            E S T A B L I S H E D • I N • G R A S S E
          </span>
          <h1 className="font-serif text-[12vw] leading-none tracking-[0.1em] text-[#e8e2d5]/15 uppercase font-light">
            IMMATERIAL
          </h1>
          <h2 className="font-serif text-[6.5vw] italic leading-none text-amber-200/5 tracking-widest mt-2">
            La Poétique de l'Odorat
          </h2>
        </motion.div>
      </div>

      {/* 3. Immersive Middle Layer: The Interactive Money-Spread Perfume Fan and Monolithe pedestal */}
      <motion.div
        style={{ y: bottleY, scale: bottleScale, rotate: bottleRotate }}
        className="relative z-20 flex flex-col items-center justify-center mt-[-10vh]"
      >
        {/* Soft, dramatic glow directly behind the perfume container */}
        <div className="absolute w-[360px] h-[360px] bg-gradient-to-t from-amber-900/10 to-amber-200/5 rounded-full blur-[70px] -translate-y-8 pointer-events-none" />

        {/* Perfume Bottle Spread Container */}
        <div 
          className="relative py-8 h-[520px] md:h-[640px] w-[400px] md:w-[560px] flex items-center justify-center cursor-pointer"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => {
            setIsHovered(false);
            setHoveredIndex(null);
          }}
        >
          {HERO_FAN_BOTTLES.map((bot, idx) => {
            const isTargetCenter = bot.id === "center-0";
            const isCurrentlyHoveredCard = hoveredIndex === idx;

            // Compute dynamic coordinate offsets
            const xOffset = isHovered ? bot.offsetX : (idx - 3) * 6;
            const yOffset = isHovered ? bot.translateY : 0;
            const rotAngle = isHovered ? bot.rotate : (idx - 3) * 1.5;
            const zIdx = isCurrentlyHoveredCard ? 80 : (isTargetCenter ? 40 : bot.zIndex);
            
            return (
              <motion.div
                key={bot.id}
                animate={{
                  x: xOffset,
                  y: yOffset,
                  rotate: rotAngle,
                  scale: isCurrentlyHoveredCard ? 1.15 : (isHovered ? 1.02 : 1),
                  filter: isHovered && !isCurrentlyHoveredCard ? "brightness(0.55) blur(1px)" : "brightness(1) blur(0px)"
                }}
                transition={{
                  type: "spring",
                  damping: 18,
                  stiffness: 110,
                  mass: 0.8
                }}
                onClick={() => handleBottleClick(bot.targetId)}
                onMouseEnter={() => isHovered && setHoveredIndex(idx)}
                className="absolute w-[260px] md:w-[310px] aspect-[4/5]"
                style={{ zIndex: zIdx }}
              >
                {/* Visual Card Vessel */}
                <div className="relative w-full h-full p-2 bg-black/45 border border-white/5 group hover:border-amber-500/20 shadow-2xl overflow-hidden pointer-events-auto select-none transition-colors duration-300">
                  {/* Subtle depth lighting overlay */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/0 opacity-40" />

                  {/* Bottle highlight background */}
                  <div className="absolute inset-x-2 top-2 bottom-8 h-10 bg-black/80 blur-lg rounded-full scale-75 opacity-80" />

                  <img
                    src={bot.imageSrc}
                    alt={bot.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain filter drop-shadow-[0_15px_30px_rgba(0,0,0,0.85)]"
                  />

                  {/* Overlay name and tag on hover */}
                  <AnimatePresence>
                    {isHovered && (
                      <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.2 }}
                        className="absolute bottom-2 inset-x-2 bg-black/90 border border-white/10 p-2 text-center pointer-events-none"
                      >
                        <p className="font-serif text-[10px] text-white tracking-widest uppercase leading-none truncate">{bot.name}</p>
                        <p className="font-mono text-[6px] tracking-wider text-amber-500/80 uppercase mt-1 truncate">{bot.quote}</p>
                        <p className="font-mono text-[5px] text-white/30 uppercase mt-0.5 tracking-widest">{bot.year} Allocation • Explore &darr;</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Monolithe Base Representation */}
        <div className="w-[180px] md:w-[220px] h-[160px] relative z-0 mt-[-40px] opacity-95">
          {/* Top textured light-reflection face */}
          <div className="absolute top-0 inset-x-0 h-4 bg-gradient-to-r from-stone-800 to-stone-900 rounded-lg skew-x-12 border-t border-stone-700/40" />
          {/* Column structure */}
          <div className="absolute inset-y-2 inset-x-2 bg-gradient-to-b from-stone-900 via-stone-950 to-[#0e0d0c] rounded-md border-x border-stone-800/80 shadow-2xl flex flex-col items-center justify-center">
            {/* Fine line grid on column */}
            <div className="w-full h-[1px] bg-stone-800/80 my-4" />
            <span className="font-mono text-[8px] tracking-[0.4em] text-amber-100/25">MONOLITHE NO. 17</span>
            <div className="flex items-center space-x-1.5 mt-2">
              <span className="font-mono text-[6.5px] tracking-widest text-amber-500/40 uppercase">Interactive Fan Mode</span>
              <div className="w-1.5 h-1.5 rounded-full border border-stone-700 bg-amber-500/10 animate-ping" style={{ animationDuration: "3s" }} />
            </div>
          </div>
        </div>
      </motion.div>

      {/* 4. Fine Marginal Line Tick Annotations & Architectural Details (Apple level minimal) */}
      <motion.div
        style={{ opacity: headerOpacity, y: uiOverlayY }}
        className="absolute inset-0 z-30 pointer-events-none p-10 flex flex-col justify-between"
      >
        {/* Top coordinate header margins */}
        <div className="flex justify-between items-start w-full">
          {/* Left indicator */}
          <div className="flex items-center space-x-3 text-stone-500">
            <span className="h-[1px] w-6 bg-stone-800" />
            <span className="font-mono text-[8px] tracking-[0.25em]">ALT. 1280m • LAT 43.66</span>
          </div>
          {/* Right indicator */}
          <div className="flex items-center space-x-3 text-stone-500">
            <span className="font-mono text-[8px] tracking-[0.25em]">PRIVATE ATELIER ED. I</span>
            <span className="h-[1px] w-6 bg-stone-800" />
          </div>
        </div>

        {/* Bottom coordinate footer margins */}
        <div className="flex justify-between items-end w-full">
          {/* Left corner details */}
          <div className="text-left max-w-xs space-y-2">
            <span className="block font-serif italic text-stone-400 text-sm leading-relaxed tracking-wider">
              “Smell is a word, perfume is literature.”
            </span>
            <span className="block font-mono text-[8.5px] tracking-[0.2em] text-stone-600 uppercase">
              Jean-Claude Ellena • Master Perfumer
            </span>
          </div>

          {/* Right corner indicators */}
          <div className="hidden lg:block text-right font-mono text-[8px] text-stone-600 leading-normal tracking-widest uppercase">
            <p>100% ORGANIC ALCOHOL BASE</p>
            <p>HANDMADE IN PRIVATE LOTS</p>
            <p>CRUELTY-FREE BOTANICALS</p>
          </div>
        </div>
      </motion.div>

      {/* 5. Cinematic Centered Bottom Discovery Anchor / Bounding Chevron */}
      <motion.div
        style={{ opacity: headerOpacity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-40 flex flex-col items-center cursor-pointer group"
        onClick={handleScrollToNext}
      >
        <span className="font-mono text-[9px] tracking-[0.45em] text-stone-400 group-hover:text-amber-100 transition-colors uppercase mb-3">
          Enter The Atelier
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
          className="p-3.5 rounded-full border border-stone-800/80 bg-neutral-950/70 backdrop-blur-md group-hover:border-amber-200/40 group-hover:bg-neutral-900 transition-all shadow-xl"
        >
          <ArrowDown className="w-3.5 h-3.5 text-stone-400 group-hover:text-amber-100 transition-colors" />
        </motion.div>
      </motion.div>
    </section>
  );
}


import { useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Plus, Eye, Sparkles, Volume2, Info, Check, ShoppingBag } from "lucide-react";
import { Fragrance } from "../types";

interface ScentCardProps {
  fragrance: Fragrance;
  onAddToCart: (fragrance: Fragrance, volume: string, price: number) => void;
  onSelectProduct?: (fragrance: Fragrance) => void;
}

interface ScentMistParticle {
  id: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  scale: number;
  opacity: number;
  color: string;
}

export default function ScentCard({ fragrance, onAddToCart, onSelectProduct }: ScentCardProps) {
  const [activeSize, setActiveSize] = useState<"50ml" | "100ml">("100ml");
  const [showStoryDetail, setShowStoryDetail] = useState(false);
  const [particles, setParticles] = useState<ScentMistParticle[]>([]);
  const [addedAnimation, setAddedAnimation] = useState(false);
  
  const sprayContainerRef = useRef<HTMLDivElement>(null);

  // Dynamic pricing calculation
  const calculatedPrice = activeSize === "100ml" ? fragrance.price : Math.round(fragrance.price * 0.65);

  // Trigger Scent Sprayer particles
  const handleTriggerSpray = () => {
    const freshParticles: ScentMistParticle[] = [];
    const color = fragrance.id === "aether" ? "rgba(220, 235, 255, 0.4)" :
                  fragrance.id === "santal-nuit" ? "rgba(235, 190, 110, 0.4)" :
                  fragrance.id === "vert-desert" ? "rgba(180, 225, 170, 0.4)" :
                  "rgba(255, 120, 150, 0.4)";

    for (let i = 0; i < 28; i++) {
      freshParticles.push({
        id: `sc-part-${Date.now()}-${i}-${Math.random()}`,
        // Start position is near the nozzle (top center of the card item)
        x: 0,
        y: -140,
        // Velocity vectors (spraying outward and fading up)
        vx: (Math.random() - 0.5) * 5.2,
        vy: -2 - Math.random() * 4.8,
        scale: 6 + Math.random() * 14,
        opacity: 0.82,
        color: color
      });
    }

    setParticles(freshParticles);

    // Dynamic physics updater loop
    let startTime = Date.now();
    const tick = () => {
      const elapsed = Date.now() - startTime;
      if (elapsed > 1600) {
        setParticles([]);
      } else {
        setParticles((prev) =>
          prev.map((p) => ({
            ...p,
            x: p.x + p.vx,
            y: p.y + p.vy,
            vy: p.vy * 0.96, // Drag factor
            vx: p.vx * 0.94, // Drag factor
            opacity: Math.max(0, p.opacity - 0.012),
            scale: p.scale + 0.35 // Dispersion rate
          }))
        );
        requestAnimationFrame(tick);
      }
    };
    requestAnimationFrame(tick);
  };

  const handleAddToCartClicked = () => {
    onAddToCart(fragrance, activeSize, calculatedPrice);
    setAddedAnimation(true);
    setTimeout(() => setAddedAnimation(false), 2000);
  };

  return (
    <div
      id={`scent-card-${fragrance.id}`}
      className="group relative bg-[#111111] border border-white/5 rounded-none overflow-hidden transition-all duration-500 hover:border-white/10 hover:bg-[#151515] shadow-2xl flex flex-col h-full"
    >
      {/* 1. Interactive Scent Spray Particle Arena Canvas */}
      <div 
        ref={sprayContainerRef}
        className="absolute inset-0 z-40 pointer-events-none overflow-hidden flex items-center justify-center"
      >
        <AnimatePresence>
          {particles.map((p) => (
            <span
              key={p.id}
              className="absolute rounded-full blur-[4px] mix-blend-screen"
              style={{
                transform: `translate3d(${p.x}px, ${p.y}px, 0px) scale(${p.scale / 10})`,
                opacity: p.opacity,
                backgroundColor: p.color,
                width: "20px",
                height: "20px"
              }}
            />
          ))}
        </AnimatePresence>
      </div>

      {/* 2. Headline Collection Flag */}
      <div className="absolute top-4 left-4 z-20 flex flex-col space-y-1">
        <span className="font-mono text-[8px] tracking-[0.35em] text-white/40 uppercase">
          {fragrance.collection}
        </span>
        <span className="font-serif text-[10px] italic text-amber-500/50">
          {fragrance.year} Release
        </span>
      </div>

      {/* 3. Pure Image Frame Window */}
      <div 
        onClick={() => onSelectProduct && onSelectProduct(fragrance)}
        className="relative aspect-[4/5] bg-[#0A0A0A] overflow-hidden flex items-center justify-center p-8 group border-b border-white/5 cursor-pointer"
      >
        {/* Slow scaling background asset */}
        <img
          src={fragrance.imageSrc}
          alt={fragrance.name}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover opacity-25 mix-blend-luminosity filter blur-sm group-hover:scale-110 transition-transform duration-[3.5s] ease-out"
        />

        {/* Floating bottle layout (Foreground focus) */}
        <div className="relative z-10 transition-transform duration-[2.2s] ease-out group-hover:scale-105 group-hover:translate-y-[-8px]">
          <div className="absolute inset-x-0 bottom-4 h-12 bg-black/60 blur-xl rounded-full scale-75 opacity-70 group-hover:scale-90 transition-all duration-1000" />
          <img
            src={fragrance.imageSrc}
            alt={fragrance.name}
            referrerPolicy="no-referrer"
            className="w-[180px] md:w-[210px] h-[240px] md:h-[280px] object-contain drop-shadow-2xl z-10 relative"
          />
        </div>

        {/* Ambient colored shadow box representing liquid depth */}
        <div
          className="absolute inset-0 opacity-10 pointer-events-none mix-blend-color transition-opacity group-hover:opacity-20 duration-[2.2s]"
          style={{ backgroundColor: fragrance.fluidColor }}
        />

        {/* Spray Overlay Trigger Prompt */}
        <button
          onClick={handleTriggerSpray}
          className="absolute bottom-4 right-4 z-30 bg-black/95 hover:bg-[#1A1A1A] text-white p-2.5 rounded-none border border-white/10 backdrop-blur-md flex items-center justify-center focus:outline-none transition-all hover:scale-105 shadow-xl cursor-pointer group/spray font-mono text-[9px] tracking-[0.2em] uppercase"
          title="Spray virtual scent profile"
        >
          <Sparkles className="w-3.5 h-3.5 text-amber-500/80 group-hover/spray:text-amber-500 transition-colors mr-1.5" />
          <span className="pr-1">Spray Vibe</span>
        </button>
      </div>

      {/* 4. Luxury Body Content Editorial */}
      <div className="p-6 md:p-8 flex-grow flex flex-col justify-between bg-[#111111]">
        <div className="space-y-4">
          <div className="flex justify-between items-baseline">
            <h3 
              onClick={() => onSelectProduct && onSelectProduct(fragrance)}
              className="font-serif text-xl tracking-[0.1em] text-white uppercase font-light cursor-pointer hover:text-amber-450 transition-colors"
            >
              {fragrance.name}
            </h3>
            <span className="font-mono text-sm tracking-wider text-amber-500/80">
              £{calculatedPrice}
            </span>
          </div>

          <p className="font-mono text-[10px] tracking-wide text-white/40 font-light leading-relaxed h-[36px] line-clamp-2">
            {fragrance.tagline}
          </p>

          {/* Scent Accord Ingredients Badges */}
          <div className="py-2.5 flex flex-col space-y-1.5 border-y border-white/5">
            <div className="flex items-center text-[10px]">
              <span className="font-mono text-white/40 w-16 uppercase tracking-[0.1em]">Top:</span>
              <span className="font-sans text-white/60 tracking-wide font-light line-clamp-1">{fragrance.topNotes.join(" • ")}</span>
            </div>
            <div className="flex items-center text-[10px]">
              <span className="font-mono text-white/40 w-16 uppercase tracking-[0.1em]">Heart:</span>
              <span className="font-sans text-white/60 tracking-wide font-light line-clamp-1">{fragrance.heartNotes.join(" • ")}</span>
            </div>
            <div className="flex items-center text-[10px]">
              <span className="font-mono text-white/40 w-16 uppercase tracking-[0.1em]">Base:</span>
              <span className="font-sans text-white/60 tracking-wide font-light line-clamp-1">{fragrance.baseNotes.join(" • ")}</span>
            </div>
          </div>
        </div>

        {/* 5. Pricing Selectors & Buy Matrix Actions */}
        <div className="mt-6 space-y-4">
          <div className="flex items-center justify-between">
            {/* Volume toggle buttons */}
            <div className="flex p-0.5 rounded-none border border-white/5 bg-[#0A0A0A]">
              <button
                onClick={() => setActiveSize("50ml")}
                className={`px-3 py-1 font-mono text-[9px] tracking-widest uppercase rounded-none transition-all cursor-pointer ${
                  activeSize === "50ml"
                    ? "bg-white/10 text-white"
                    : "text-white/40 hover:text-white"
                }`}
              >
                50 ML
              </button>
              <button
                onClick={() => setActiveSize("100ml")}
                className={`px-3 py-1 font-mono text-[9px] tracking-widest uppercase rounded-none transition-all cursor-pointer ${
                  activeSize === "100ml"
                    ? "bg-white/10 text-white"
                    : "text-white/40 hover:text-white"
                }`}
              >
                100 ML
              </button>
            </div>

            {/* Scent concentration badge */}
            <span className="font-mono text-[8px] tracking-[0.2em] border border-white/5 text-white/40 px-2 py-1 uppercase rounded-none bg-[#0A0A0A]">
              {fragrance.concentration}
            </span>
          </div>

          {/* Action buttons (Detail Overlay vs Direct Add to Cart) */}
          <div className="flex space-x-3 pt-1">
            <button
              onClick={() => onSelectProduct ? onSelectProduct(fragrance) : setShowStoryDetail(true)}
              className="flex-1 border border-white/5 hover:border-white/20 bg-transparent text-white py-3 rounded-none text-xs tracking-widest uppercase font-mono hover:bg-white/5 transition-all focus:outline-none flex items-center justify-center cursor-pointer group/story"
            >
              <Info className="w-3.5 h-3.5 text-white/30 group-hover/story:text-white mr-1.5 transition-colors" />
              Details
            </button>
            
            <button
              onClick={handleAddToCartClicked}
              className={`flex-1 flex items-center justify-center py-3 rounded-none text-xs tracking-widest uppercase font-mono transition-all focus:outline-none cursor-pointer border ${
                addedAnimation
                  ? "bg-emerald-600/15 border-emerald-500/30 text-emerald-400"
                  : "bg-white border-transparent text-black hover:bg-white/95"
              }`}
            >
              {addedAnimation ? (
                <>
                  <Check className="w-3.5 h-3.5 mr-1.5" />
                  Added
                </>
              ) : (
                <>
                  <Plus className="w-3.5 h-3.5 mr-1.5" />
                  Add
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* 6. IMMERSIVE SLIDE DOOR STORY BOARD (The Detailed Modal Drawer) */}
      <AnimatePresence>
        {showStoryDetail && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            id={`scent-story-modal-${fragrance.id}`}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md"
          >
            {/* Modal outer tap-to-dismiss shield */}
            <div className="absolute inset-0" onClick={() => setShowStoryDetail(false)} />

            <motion.div
              initial={{ scale: 0.95, y: 30, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 30, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 220 }}
              className="relative w-full max-w-3xl bg-[#0A0A0A] border border-white/10 rounded-none overflow-hidden shadow-2xl z-10 max-h-[90vh] flex flex-col md:flex-row"
            >
              <button
                onClick={() => setShowStoryDetail(false)}
                className="absolute top-4 right-4 z-20 p-2.5 rounded-none border border-white/10 bg-black text-[#E5E5E5] hover:bg-[#111111] transition-colors focus:outline-none cursor-pointer"
              >
                ✕
              </button>

              {/* Cover Column */}
              <div className="w-full md:w-5/12 relative min-h-[250px] md:min-h-full">
                <img
                  src={fragrance.imageSrc}
                  alt={fragrance.name}
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover opacity-85"
                />
                <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-[#0A0A0A] via-black/20 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <span className="font-mono text-[8px] tracking-[0.4em] text-amber-500 uppercase">
                    THE ARCHITECTURAL RATIOS
                  </span>
                  <h4 className="font-serif text-2xl text-white tracking-wider uppercase mt-1">
                    {fragrance.name}
                  </h4>
                </div>
              </div>

              {/* Data Content Column */}
              <div className="w-full md:w-7/12 p-8 md:p-10 overflow-y-auto max-h-[60vh] md:max-h-[90vh] space-y-6">
                <div>
                  <span className="font-mono text-[8.5px] tracking-widest text-white/40 uppercase">
                    THE HERITAGE & ORIGIN
                  </span>
                  <p className="font-serif text-lg italic text-[#E5E5E5] mt-2 leading-relaxed">
                    {fragrance.editorialQuote}
                  </p>
                </div>

                <div className="space-y-3">
                  <span className="font-mono text-[8.5px] tracking-widest text-white/40 uppercase">
                    The Story Development
                  </span>
                  <p className="font-sans text-xs text-white/60 leading-relaxed font-light">
                    {fragrance.story}
                  </p>
                </div>

                <div className="space-y-4">
                  <span className="font-mono text-[8.5px] tracking-widest text-white/40 uppercase">
                    Olfactory Composition & Accord Mapping
                  </span>

                  {/* Notes mapping grids */}
                  <div className="grid grid-cols-1 gap-3 font-sans text-xs">
                    <div className="flex justify-between items-start border-l-2 border-sky-450/45 pl-3">
                      <div>
                        <p className="font-mono text-[9px] text-[#E5E5E5] tracking-wider uppercase">TOP (Immediate Aura)</p>
                        <p className="text-white/60 font-light mt-0.5">{fragrance.topNotes.join(" • ")}</p>
                      </div>
                      <span className="font-mono text-[9px] text-white/40 uppercase">30% Volume</span>
                    </div>

                    <div className="flex justify-between items-start border-l-2 border-amber-450/45 pl-3">
                      <div>
                        <p className="font-mono text-[9px] text-[#E5E5E5] tracking-wider uppercase">HEART (The Core Core)</p>
                        <p className="text-white/60 font-light mt-0.5">{fragrance.heartNotes.join(" • ")}</p>
                      </div>
                      <span className="font-mono text-[9px] text-white/40 uppercase">40% Volume</span>
                    </div>

                    <div className="flex justify-between items-start border-l-2 border-rose-450/45 pl-3">
                      <div>
                        <p className="font-mono text-[9px] text-[#E5E5E5] tracking-wider uppercase">BASE (Sillage Trail)</p>
                        <p className="text-white/60 font-light mt-0.5">{fragrance.baseNotes.join(" • ")}</p>
                      </div>
                      <span className="font-mono text-[9px] text-white/40 uppercase">30% Volume</span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/5 flex justify-between items-center text-xs text-white/40 font-mono">
                  <div>
                    <p className="text-[9px] text-white/40 uppercase tracking-widest">Scent Sillage</p>
                    <p className="text-white mt-0.5">{fragrance.intensity}</p>
                  </div>
                  <div>
                    <p className="text-[9px] text-white/40 uppercase tracking-widest">Pricing Model</p>
                    <p className="text-white mt-0.5">£{calculatedPrice} for {activeSize}</p>
                  </div>
                </div>

                <button
                  onClick={() => {
                    handleAddToCartClicked();
                    setShowStoryDetail(false);
                  }}
                  className="w-full bg-white hover:bg-neutral-100 text-black py-3.5 rounded-none font-mono text-xs tracking-widest uppercase transition-all flex items-center justify-center cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4 mr-2" />
                  Acquire This Selection
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

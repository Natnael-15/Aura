import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowLeft, Sparkles, Check, ShoppingBag, Eye, Heart, Info, Clock, Shield, HelpCircle, Wind, Award, Zap } from "lucide-react";
import { Fragrance } from "../types";

interface ProductPageProps {
  fragrance: Fragrance;
  onClose: () => void;
  onAddToCart: (fragrance: Fragrance, volume: string, price: number) => void;
  allProducts: Fragrance[];
  onSelectProduct: (fragrance: Fragrance) => void;
  onSprayScent?: (fragrance: Fragrance) => void;
  onCartOpen: () => void;
  cartCount: number;
}

interface MistParticle {
  id: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  scale: number;
  opacity: number;
  color: string;
}

export default function ProductPage({
  fragrance,
  onClose,
  onAddToCart,
  allProducts,
  onSelectProduct,
  onSprayScent,
  onCartOpen,
  cartCount
}: ProductPageProps) {
  const [activeSize, setActiveSize] = useState<"50ml" | "100ml">("100ml");
  const [particles, setParticles] = useState<MistParticle[]>([]);
  const [addedAnimation, setAddedAnimation] = useState(false);
  const [activeTab, setActiveTab] = useState<"composition" | "story" | "provenance">("composition");

  const calculatedPrice = activeSize === "100ml" ? fragrance.price : Math.round(fragrance.price * 0.65);

  // Auto-scroll to top when a product loads
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [fragrance]);

  // Virtual spray atomizer routine
  const triggerAtomizer = () => {
    const freshParticles: MistParticle[] = [];
    const color = fragrance.fluidColor; // Use fluid color directly!

    for (let i = 0; i < 35; i++) {
       freshParticles.push({
        id: `pp-part-${Date.now()}-${i}-${Math.random()}`,
        x: 0,
        y: -150,
        vx: (Math.random() - 0.5) * 5.6,
        vy: -2.5 - Math.random() * 4.8,
        scale: 8 + Math.random() * 14,
        opacity: 0.8,
        color: color
      });
    }

    setParticles(freshParticles);

    // Call the global spray handler if provided
    if (onSprayScent) {
      onSprayScent(fragrance);
    }

    let startTime = Date.now();
    const tick = () => {
      const elapsed = Date.now() - startTime;
      if (elapsed > 1800) {
        setParticles([]);
      } else {
        setParticles((prev) =>
          prev.map((p) => ({
            ...p,
            x: p.x + p.vx,
            y: p.y + p.vy,
            vy: p.vy * 0.95, // air friction resistance
            vx: p.vx * 0.94,
            opacity: Math.max(0, p.opacity - 0.01),
            scale: p.scale + 0.55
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
    setTimeout(() => {
      setAddedAnimation(false);
      onCartOpen();
    }, 850);
  };

  const remainingProducts = allProducts.filter(p => p.id !== fragrance.id);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-[#0A0A0A] text-[#E5E5E5] font-sans antialiased pb-24 relative z-50 pt-20"
    >
      {/* Dynamic Background Ambiance Portal */}
      <div 
        className="absolute top-0 inset-x-0 h-[60vh] opacity-20 pointer-events-none filter blur-[140px] mix-blend-screen transition-all duration-1000"
        style={{
          background: `radial-gradient(circle at center, ${fragrance.fluidColor} 0%, transparent 70%)`
        }}
      />

      {/* Internal Custom Header */}
      <div className="border-b border-white/5 bg-[#0A0A0A]/80 backdrop-blur-md fixed top-0 inset-x-0 z-50 h-16 flex items-center justify-between px-6 md:px-12">
        <button
          onClick={onClose}
          className="flex items-center space-x-2 text-white/50 hover:text-white transition-colors uppercase font-mono text-[9px] tracking-[0.25em] cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Exit To Catalogue</span>
        </button>
        <span className="font-serif text-sm tracking-[0.4em] uppercase text-white/95">IMMATERIAL • ATELIER</span>
        
        <div className="flex items-center space-x-4">
          <button
            onClick={onCartOpen}
            className="relative flex items-center justify-center text-stone-300 hover:text-white transition-colors w-8 h-8 border border-white/10 hover:border-white/20 cursor-pointer focus:outline-none"
            title="Open cart drawer"
          >
            <ShoppingBag className="w-4 h-4 transition-transform duration-300 hover:scale-110" />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-amber-500 text-black font-mono text-[8px] w-4 h-4 rounded-full flex items-center justify-center font-bold border border-black/25">
                {cartCount}
              </span>
            )}
          </button>
          
          <button 
            onClick={onClose} 
            className="w-8 h-8 rounded-none border border-white/10 hover:border-white/20 transition-colors flex items-center justify-center font-mono text-xs cursor-pointer text-white/60 hover:text-white"
            title="Exit to catalogue"
          >
            ✕
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 mt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Visual Slabs & Monolith Bottle Vessel with Mist Atomizer */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
            <div className="relative aspect-[4/5] bg-[#111111] border border-white/5 flex flex-col items-center justify-center p-8 overflow-hidden group shadow-2xl">
              
              {/* Virtual Atomizer Canvas Screen */}
              <div className="absolute inset-0 z-20 pointer-events-none overflow-hidden flex items-center justify-center">
                <AnimatePresence>
                  {particles.map((p) => (
                    <span
                      key={p.id}
                      className="absolute rounded-full pointer-events-none mix-blend-screen"
                      style={{
                        transform: `translate3d(${p.x}px, ${p.y}px, 0px) scale(${p.scale / 10})`,
                        opacity: p.opacity,
                        background: `radial-gradient(circle, ${p.color} 0%, transparent 70%)`,
                        width: "50px",
                        height: "50px",
                        filter: "blur(6px)"
                      }}
                    />
                  ))}
                </AnimatePresence>
              </div>

              {/* Scent highlight pool */}
              <div 
                className="absolute inset-0 opacity-10 mix-blend-color pointer-events-none transition-all duration-700 hover:opacity-15"
                style={{ backgroundColor: fragrance.fluidColor }}
              />

              {/* Full-bleed luxury photography */}
              <motion.div 
                className="absolute inset-0 w-full h-full"
                layoutId={`product-image-${fragrance.id}`}
              >
                <img
                  src={fragrance.imageSrc}
                  alt={fragrance.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </motion.div>

              {/* Subtle overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20 opacity-60 pointer-events-none" />

              {/* Virtual Atomizer trigger button */}
              <button
                onClick={triggerAtomizer}
                className="absolute bottom-6 right-6 z-30 bg-black/95 hover:bg-[#1A1A1A] text-white px-4 py-2.5 border border-white/10 backdrop-blur-md flex items-center space-x-2 transition-all hover:scale-105 shadow-xl cursor-pointer group/atomize text-[9px] font-mono tracking-widest uppercase rounded-none"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-500/80 animate-pulse" />
                <span>Spray Virtual Scent Aura</span>
              </button>

              <div className="absolute bottom-6 left-6 flex items-center space-x-2 text-[7px] font-mono tracking-widest text-white/30 uppercase">
                <span>MATURED IN WALNUT</span>
                <span className="w-1.5 h-1.5 bg-amber-500/50 rounded-full animate-ping" />
              </div>
            </div>

            {/* Quality specifications sheet */}
            <div className="border border-white/5 p-6 bg-[#111111] grid grid-cols-2 gap-4 font-mono text-[9px] text-white/50 tracking-wider uppercase">
              <div className="space-y-1">
                <span className="text-white/30 block">Origin Location</span>
                <span className="text-[#E5E5E5] font-light">Grasse Atelier • France</span>
              </div>
              <div className="space-y-1">
                <span className="text-white/30 block">Concentration</span>
                <span className="text-[#E5E5E5] font-light">{fragrance.concentration}</span>
              </div>
              <div className="space-y-1">
                <span className="text-white/30 block">Organic Base</span>
                <span className="text-[#E5E5E5] font-light">100% Organic Alcohol</span>
              </div>
              <div className="space-y-1">
                <span className="text-white/30 block">Cask Maturity</span>
                <span className="text-[#E5E5E5] font-light">French Walnut, 10 Months</span>
              </div>
            </div>
          </div>

          {/* Right Column: High Editorial parameters */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Title block */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-[8.5px] tracking-[0.35em] text-amber-500 uppercase bg-amber-500/10 border border-amber-500/20 px-3 py-1 font-medium">
                  {fragrance.collection}
                </span>
                <span className="font-mono text-[8.5px] tracking-[0.2em] text-white/40 uppercase">
                  BATCH NO. LOT-{fragrance.year}-092
                </span>
              </div>
              <h1 className="font-serif text-3xl md:text-5xl tracking-[0.08em] text-white uppercase font-light leading-tight">
                {fragrance.name}
              </h1>
              <p className="font-serif italic text-base text-white/80 leading-relaxed font-light border-l border-white/15 pl-4 py-1">
                {fragrance.editorialQuote}
              </p>
            </div>

            {/* Interactive Sizing Block & Primary Buy Button */}
            <div className="border border-white/10 bg-[#111111] p-6 md:p-8 space-y-6 shadow-xl">
              <div className="flex items-center justify-between">
                <div>
                  <span className="block font-mono text-[8px] tracking-[0.25em] text-white/30 uppercase score-label">
                    SELECT QUANTITY & VOLUME LEVEL
                  </span>
                  
                  {/* Sizing toggles - UK Spelt */}
                  <div className="flex p-0.5 rounded-none border border-white/5 bg-black mt-2">
                    <button
                      onClick={() => setActiveSize("50ml")}
                      className={`px-4 py-2 font-mono text-[10px] tracking-widest uppercase transition-all cursor-pointer ${
                        activeSize === "50ml"
                          ? "bg-white text-black"
                          : "text-white/40 hover:text-white"
                      }`}
                    >
                      50 ML (Vial)
                    </button>
                    <button
                      onClick={() => setActiveSize("100ml")}
                      className={`px-4 py-2 font-mono text-[10px] tracking-widest uppercase transition-all cursor-pointer ${
                        activeSize === "100ml"
                          ? "bg-white text-black"
                          : "text-white/40 hover:text-white"
                      }`}
                    >
                      100 ML (Signature)
                    </button>
                  </div>
                </div>

                <div className="text-right">
                  <span className="block font-mono text-[8px] tracking-[0.25em] text-white/30 uppercase">
                    ACQUISITION VALUE
                  </span>
                  <span className="block font-serif text-2xl md:text-3xl tracking-wider text-amber-500/90 font-medium mt-2">
                    £{calculatedPrice}
                  </span>
                  <span className="block font-mono text-[8px] text-white/30 uppercase mt-1">
                    Complimentary Premium Courier Shipping
                  </span>
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <button
                  onClick={handleAddToCartClicked}
                  className={`flex-grow py-4 rounded-none font-mono text-xs tracking-[0.25em] uppercase transition-all flex items-center justify-center cursor-pointer border ${
                    addedAnimation
                      ? "bg-emerald-600/15 border-emerald-500/40 text-emerald-400"
                      : "bg-white border-transparent text-black hover:bg-neutral-100 shadow-xl"
                  }`}
                >
                  {addedAnimation ? (
                    <>
                      <Check className="w-4 h-4 mr-2 animate-pulse" />
                      Allocated In Atelier Bag
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4 mr-2" />
                      Acquire and Seal Lot Allocation
                    </>
                  )}
                </button>
              </div>

              {/* Quality markers footer */}
              <div className="grid grid-cols-3 gap-2 font-mono text-[8px] text-white/40 tracking-wider uppercase text-center pt-4 border-t border-white/5">
                <span className="flex items-center justify-center"><Wind className="w-3 h-3 text-amber-500/60 mr-1" /> British Handbuilt Shipping</span>
                <span className="flex items-center justify-center"><Award className="w-3 h-3 text-amber-500/60 mr-1" /> Matured Botanicals Only</span>
                <span className="flex items-center justify-center"><Shield className="w-3 h-3 text-amber-500/60 mr-1" /> Untouched Sillage Guard</span>
              </div>
            </div>

            {/* Content Tabs (Composition, Story, Provenance) */}
            <div className="space-y-6">
              {/* Tab Selector Nav */}
              <div className="flex border-b border-white/5 font-mono text-[10px] tracking-widest uppercase">
                <button
                  onClick={() => setActiveTab("composition")}
                  className={`pb-3 pr-6 relative cursor-pointer ${
                    activeTab === "composition" ? "text-white" : "text-white/40 hover:text-white"
                  }`}
                >
                  <span>Scent Ratios Blueprint</span>
                  {activeTab === "composition" && (
                    <motion.div className="absolute bottom-0 inset-x-0 h-[2px] bg-amber-500" layoutId="activeTabIndicator" />
                  )}
                </button>
                <button
                  onClick={() => setActiveTab("story")}
                  className={`pb-3 px-6 relative cursor-pointer ${
                    activeTab === "story" ? "text-white" : "text-white/40 hover:text-white"
                  }`}
                >
                  <span>Chamber Chronicle</span>
                  {activeTab === "story" && (
                    <motion.div className="absolute bottom-0 inset-x-0 h-[2px] bg-amber-500" layoutId="activeTabIndicator" />
                  )}
                </button>
                <button
                  onClick={() => setActiveTab("provenance")}
                  className={`pb-3 px-6 relative cursor-pointer ${
                    activeTab === "provenance" ? "text-white" : "text-white/40 hover:text-white"
                  }`}
                >
                  <span>Subconscious Accord</span>
                  {activeTab === "provenance" && (
                    <motion.div className="absolute bottom-0 inset-x-0 h-[2px] bg-amber-500" layoutId="activeTabIndicator" />
                  )}
                </button>
              </div>

              {/* Tab Contents */}
              <AnimatePresence mode="wait">
                {activeTab === "composition" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-6"
                    key="composition-tab"
                  >
                    <p className="font-sans text-xs text-white/60 leading-relaxed font-light">
                      {fragrance.description}
                    </p>

                    {/* Scent blueprint maps */}
                    <div className="grid grid-cols-1 gap-4 font-sans text-xs">
                      <div className="border border-white/5 bg-[#111111]/40 p-4 relative group hover:border-white/10 transition-all">
                        <div className="flex justify-between items-center text-[9px] font-mono tracking-wider text-white/45 uppercase mb-1">
                          <span>TOP LAYER (Immediate Sensation)</span>
                          <span className="text-amber-500 font-semibold">30% OF RATIO</span>
                        </div>
                        <p className="font-serif text-sm text-[#E5E5E5]">{fragrance.topNotes.join(" • ")}</p>
                        <p className="font-sans text-[10px] text-white/45 mt-1 font-light leading-relaxed">Runs in the early 20 minutes of dermal interaction, providing intense olfactory shockwave and clean opening. Synthesised using organic volatile botanical distillates.</p>
                      </div>

                      <div className="border border-white/5 bg-[#111111]/40 p-4 relative group hover:border-white/10 transition-all">
                        <div className="flex justify-between items-center text-[9px] font-mono tracking-wider text-white/45 uppercase mb-1">
                          <span>HEART CORE (The Character Matrix)</span>
                          <span className="text-amber-500 font-semibold">40% OF RATIO</span>
                        </div>
                        <p className="font-serif text-sm text-[#E5E5E5]">{fragrance.heartNotes.join(" • ")}</p>
                        <p className="font-sans text-[10px] text-white/45 mt-1 font-light leading-relaxed">The main identity block that grounds dermal warmth from 1 to 6 hours. Compounded from extremely dense concrete and flower absolutes.</p>
                      </div>

                      <div className="border border-white/5 bg-[#111111]/40 p-4 relative group hover:border-white/10 transition-all">
                        <div className="flex justify-between items-center text-[9px] font-mono tracking-wider text-white/45 uppercase mb-1">
                          <span>BASE TRAIL (Sillage Endurance)</span>
                          <span className="text-amber-500 font-semibold">30% OF RATIO</span>
                        </div>
                        <p className="font-serif text-sm text-[#E5E5E5]">{fragrance.baseNotes.join(" • ")}</p>
                        <p className="font-sans text-[10px] text-white/45 mt-1 font-light leading-relaxed">Endures for up to 18 hours. Sinks deep into the skin or textile fabric. Formured under carbon-neutral molecular structures matured in wood casks.</p>
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === "story" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-4 font-sans text-xs text-white/60 leading-relaxed font-light"
                    key="story-tab"
                  >
                    <div className="flex items-center space-x-2 text-[10px] font-mono tracking-widest text-[#E5E5E5] uppercase mb-2">
                      <Clock className="w-3.5 h-3.5 text-amber-500" />
                      <span>Chronicle of Formulation</span>
                    </div>
                    <p>{fragrance.story}</p>
                    <p>
                      Each raw botanical is hand-evaluated for moisture retention index under Grasse solstice harvests before chemical extraction processes are undertaken. The materials are cured in French walnutwood vats inside darkened stone vaults to achieve highly resilient, uninhibited sillage notes.
                    </p>
                  </motion.div>
                )}

                {activeTab === "provenance" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-4"
                    key="provenance-tab"
                  >
                    <div className="flex items-center space-x-2 text-[10px] font-mono tracking-widest text-[#E5E5E5] uppercase mb-2">
                      <Wind className="w-3.5 h-3.5 text-sky-400" />
                      <span>Subconscious Olfactory Density Mapping</span>
                    </div>
                    
                    {/* Visual bar values representation */}
                    <div className="border border-white/5 bg-black/40 p-6 space-y-4">
                      <div className="space-y-1.5">
                        <div className="flex justify-between text-[9px] font-mono text-white/40 uppercase">
                          <span>Scent Trail Persistence (Sillage)</span>
                          <span className="text-white font-medium">{fragrance.intensity}</span>
                        </div>
                        <div className="h-1.5 w-full bg-stone-900 overflow-hidden relative p-[1px]">
                          <div 
                            className="h-full bg-amber-500" 
                            style={{ width: fragrance.id === "epine-noire" ? "90%" : fragrance.id === "santal-nuit" ? "80%" : fragrance.id === "vert-desert" ? "60%" : "40%" }}
                          />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <div className="flex justify-between text-[9px] font-mono text-white/40 uppercase">
                          <span>Molecular Novelty Index</span>
                          <span className="text-white font-medium">Extremely High</span>
                        </div>
                        <div className="h-1.5 w-full bg-stone-900 overflow-hidden relative p-[1px]">
                          <div className="h-full bg-sky-405/80 bg-sky-450" style={{ width: "85%" }} />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <div className="flex justify-between text-[9px] font-mono text-white/40 uppercase">
                          <span>Aromatic Synergy Rating</span>
                          <span className="text-white font-medium">Optimised (LMR Standards)</span>
                        </div>
                        <div className="h-1.5 w-full bg-stone-900 overflow-hidden relative p-[1px]">
                          <div className="h-full bg-emerald-500/85" style={{ width: "95%" }} />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Secondary Products Matrix Recommendation */}
            <div className="pt-8 border-t border-white/5 space-y-4">
              <span className="block font-mono text-[9px] tracking-[0.25em] text-white/40 uppercase">
                EXPLORE OTHER COHORTS FOR FRICTION LAYER BLENDS
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {remainingProducts.slice(0, 3).map((remProd) => (
                  <div
                    key={remProd.id}
                    onClick={() => onSelectProduct(remProd)}
                    className="border border-white/5 bg-[#111111]/50 p-4 cursor-pointer hover:border-white/15 hover:bg-[#151515] transition-all flex flex-col justify-between group space-y-3"
                  >
                    <div className="flex justify-between items-start gap-1">
                      <div className="truncate pr-1">
                        <h4 className="font-serif text-xs text-white uppercase tracking-wider group-hover:text-amber-450 transition-colors truncate">{remProd.name}</h4>
                        <span className="block text-[8px] font-mono text-white/30 truncate uppercase mt-0.5">{remProd.collection}</span>
                      </div>
                      <span className="font-mono text-[10px] text-amber-500/80">£{remProd.price}</span>
                    </div>

                    <div className="aspect-square bg-black/40 border border-white/5 relative flex items-center justify-center h-14 w-14 overflow-hidden rounded-none self-center">
                      <img src={remProd.imageSrc} alt={remProd.name} className="h-full w-full object-cover filter group-hover:scale-105 transition-all duration-550" />
                    </div>

                    <span className="block font-mono text-[7px] text-white/40 uppercase text-center group-hover:text-white transition-colors">
                      Acquire Layer &rarr;
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      </div>
    </motion.div>
  );
}

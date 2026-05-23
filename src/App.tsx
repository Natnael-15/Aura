import { useState, useEffect, useRef, FormEvent } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "motion/react";
import { Sparkles, ArrowRight, ArrowUp, Calendar, Compass, Shield, Award, Mail, Check, Gauge, Thermometer, Droplets, FlaskConical, Sliders, Cpu, Play, ShoppingBag, Wind } from "lucide-react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ScentCard from "./components/ScentCard";
import BespokeCreator from "./components/BespokeCreator";
import CartDrawer from "./components/CartDrawer";
import ProductPage from "./components/ProductPage";
import { SIGNATURE_FRAGRANCES } from "./data";
import { CartItem, Fragrance, BespokeScentResponse } from "./types";
import distilleryImg from "@/assets/Perfume_bottle_on_frozen_moss_202605222336.jpeg";

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Fragrance | null>(null);
  const [activeScentAura, setActiveScentAura] = useState<Fragrance | null>(null);

  // Core interactive states for our Bento grid components
  const [featuredSize, setFeaturedSize] = useState<"50ml" | "100ml">("100ml");
  const [featuredAdded, setFeaturedAdded] = useState(false);
  
  const [reserveName, setReserveName] = useState("");
  const [reserveEmail, setReserveEmail] = useState("");
  const [reserveCode, setReserveCode] = useState<string | null>(null);
  const [reservingSaffron, setReservingSaffron] = useState(false);

  // Monitor scroll height to conditionally render a float 'Scroll to top' anchor
  useEffect(() => {
    const handleScrollThrottled = () => {
      setShowScrollTop(window.scrollY > 600);
    };
    window.addEventListener("scroll", handleScrollThrottled);
    return () => window.removeEventListener("scroll", handleScrollThrottled);
  }, []);

  // Global Cart modification routines
  const handleAddToCart = (fragrance: Fragrance, volume: string, price: number) => {
    setCart((prev) => {
      const existingIdx = prev.findIndex(
        (item) => item.fragrance.id === fragrance.id && item.selectedVolume === volume
      );

      if (existingIdx > -1) {
        const updated = [...prev];
        updated[existingIdx].quantity += 1;
        return updated;
      }

      return [...prev, { fragrance, quantity: 1, selectedVolume: volume, price }];
    });
  };

  const handleAddBespokeToCart = (customScent: BespokeScentResponse, price: number) => {
    // Transform bespoke response format dynamically to a standardized Fragrance object
    const simulatedFragrance: Fragrance = {
      id: `bespoke-${Date.now()}`,
      name: customScent.name,
      tagline: customScent.vibe,
      collection: "Bespoke Private Lot",
      concentration: "Extrait de Parfum",
      volume: "100 ml / 3.4 FL.OZ.",
      price: price,
      topNotes: customScent.topNotes,
      heartNotes: customScent.heartNotes,
      baseNotes: customScent.baseNotes,
      description: customScent.description,
      editorialQuote: customScent.archetype,
      story: "A pure computational and olfactory Fused Extraction generated based on custom subconscious matches.",
      fluidColor: customScent.color,
      bgGrad: "from-stone-900 to-amber-950/20",
      imageSrc: "", // Clear image triggers bespoke background styling in drawer
      intensity: customScent.intensity,
      year: new Date().getFullYear()
    };

    setCart((prev) => [...prev, { fragrance: simulatedFragrance, quantity: 1, selectedVolume: "100ml", price }]);
  };

  const handleUpdateQuantity = (idx: number, change: number) => {
    setCart((prev) => {
      const updated = [...prev];
      const newQty = updated[idx].quantity + change;
      if (newQty <= 0) {
        updated.splice(idx, 1);
      } else {
        updated[idx].quantity = newQty;
      }
      return updated;
    });
  };

  const handleRemoveItem = (idx: number) => {
    setCart((prev) => {
      const updated = [...prev];
      updated.splice(idx, 1);
      return updated;
    });
  };

  const handleNewsletterSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setNewsletterSubscribed(true);
      setTimeout(() => {
        setNewsletterEmail("");
      }, 3000);
    }
  };

  const handleReserveSaffron = (e: FormEvent) => {
    e.preventDefault();
    if (!reserveName || !reserveEmail) return;
    setReservingSaffron(true);
    setTimeout(() => {
      const codeKey = Math.floor(1000 + Math.random() * 9000);
      setReserveCode(`LOT-CS-${codeKey}-ED9`);
      setReservingSaffron(false);
    }, 1200);
  };

  const totalCartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div id="full-app-root" className="min-h-screen bg-[#0A0A0A] text-[#E5E5E5] font-sans antialiased selection:bg-amber-500 selection:text-black pb-0 relative">
      
      {/* Scroll Progress Bar indicator */}
      <div className="fixed top-0 left-0 right-0 h-[2px] bg-white/5 z-[100] pointer-events-none">
        <motion.div
          className="h-full bg-amber-500 origin-left"
          style={{
            scaleX: useTransform(useScroll().scrollYProgress, [0, 1], [0, 1])
          }}
        />
      </div>

      {/* Floating Translucent Acrylic Navbar */}
      <Navbar onCartOpen={() => setIsCartOpen(true)} cartCount={totalCartCount} />

      <AnimatePresence mode="wait">
        {selectedProduct ? (
          <motion.div
            key="product-detail-page-wrapper"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
          >
            <ProductPage
              fragrance={selectedProduct}
              onClose={() => setSelectedProduct(null)}
              onAddToCart={handleAddToCart}
              allProducts={SIGNATURE_FRAGRANCES}
              onSelectProduct={(newFrag) => setSelectedProduct(newFrag)}
              onSprayScent={(frag) => setActiveScentAura(frag)}
              onCartOpen={() => setIsCartOpen(true)}
              cartCount={totalCartCount}
            />
            {/* Minimalist architectural luxury credit footer for product detail page */}
            <footer className="bg-[#070606] border-t border-stone-950 py-16 text-center select-none">
              <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-10">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-left max-w-4xl mx-auto font-sans text-[10.5px] text-stone-500 tracking-wider leading-relaxed">
                  <div className="space-y-3">
                    <h5 className="font-mono text-[9px] tracking-widest text-[#e8e2d5] uppercase">ATELIERS</h5>
                    <p>Grasse, France</p>
                    <p>Kyoto, Japan</p>
                    <p>Reyes, New Mexico</p>
                  </div>
                  <div className="space-y-3">
                    <h5 className="font-mono text-[9px] tracking-widest text-[#e8e2d5] uppercase">SUPPORT</h5>
                    <p>Private Courier Care</p>
                    <p>Phthalate Integrity Checks</p>
                    <p>Extraction Diagnostics</p>
                  </div>
                  <div className="space-y-3">
                    <h5 className="font-mono text-[9px] tracking-widest text-[#e8e2d5] uppercase">POLICIES</h5>
                    <p>Complimentary Allocation</p>
                    <p>Secured Scent Shroud</p>
                    <p>Custom Label Ownership</p>
                  </div>
                  <div className="space-y-3">
                    <h5 className="font-mono text-[9px] tracking-widest text-[#e8e2d5] uppercase">JOURNAL</h5>
                    <p>The Monolith Records</p>
                    <p>Acoustic Scenting</p>
                    <p>Atmosphere Ratios</p>
                  </div>
                </div>

                <div className="w-12 h-[1px] bg-stone-900 mx-auto pt-4" />

                <div className="space-y-2">
                  <span className="font-serif text-lg tracking-[0.3em] text-[#e8e2d5]/60 uppercase">
                    A U R A
                  </span>
                  <p className="font-mono text-[7.5px] tracking-[0.4em] text-stone-600 uppercase">
                    ALL REGISTERED CODES RESERVED • HAUTE PARFUMERIE DIVISION
                  </p>
                </div>
              </div>
            </footer>
          </motion.div>
        ) : (
          <motion.div
            key="homepage-view-wrapper"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {/* Parallax Monolith Hero banner */}
            <Hero onSelectProduct={(frag) => setSelectedProduct(frag)} />

      {/* SECTION A: THE PRINCIPAL DISCOVERY GALLERY */}
      <main className="relative z-30 bg-[#0A0A0A]">
        <section id="collections" className="py-24 md:py-36 max-w-7xl mx-auto px-6 md:px-12">
          {/* Section banner */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16 md:mb-24 border-b border-white/5 pb-12">
            <div className="space-y-4">
              <span className="font-mono text-[9px] tracking-[0.45em] text-white/40 uppercase">
                LES CRÉATIONS SIGNATURES
              </span>
              <h2 className="font-serif text-3xl md:text-5xl text-white tracking-[0.05em] uppercase font-light">
                The Private Series
              </h2>
            </div>
            <p className="max-w-md font-sans text-xs tracking-wider text-white/40 font-light leading-relaxed">
              Exquisite scent profiles drawn from isolated harvests. Aged in French walnut barrels and compounded strictly in single-barrel lots. Explore the boundaries of olfactory friction.
            </p>
          </div>

          {/* Scent Cards Bento Grid System */}
          {(() => {
            const featuredFragrance = SIGNATURE_FRAGRANCES.find(f => f.id === "epine-noire") || SIGNATURE_FRAGRANCES[3];
            const remainingFragrances = SIGNATURE_FRAGRANCES.filter(f => f.id !== "epine-noire");
            const calculatedFeaturedPrice = featuredSize === "100ml" ? featuredFragrance.price : Math.round(featuredFragrance.price * 0.65);

            const handleAcquireFeatured = () => {
              handleAddToCart(featuredFragrance, featuredSize, calculatedFeaturedPrice);
              setFeaturedAdded(true);
              setTimeout(() => setFeaturedAdded(false), 2000);
            };

            return (
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
                
                {/* 1. MASTERPIECE BENTO BLOCK (col-span-12 lg:col-span-8) */}
                <div id="featured-masterpiece-tile" className="col-span-12 lg:col-span-8 border border-white/10 bg-[#111111] p-6 md:p-8 flex flex-col md:flex-row gap-8 relative overflow-hidden group shadow-2xl justify-between">
                  {/* Fluid liquid depth overlay background */}
                  <div 
                    className="absolute inset-0 opacity-5 pointer-events-none transition-opacity group-hover:opacity-10 duration-[2.5s]"
                    style={{ backgroundColor: featuredFragrance.fluidColor }}
                  />

                  {/* Left Column: Ambient bottle image vessel */}
                  <div 
                    onClick={() => setSelectedProduct(featuredFragrance)}
                    className="w-full md:w-5/12 aspect-[4/5] bg-black/40 border border-white/5 relative overflow-hidden shrink-0 cursor-pointer group/master-img"
                  >
                    <img
                      src={featuredFragrance.imageSrc}
                      alt={featuredFragrance.name}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-[4s] group-hover/master-img:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10 opacity-50" />
                    
                    <div className="absolute bottom-4 left-4 flex items-center space-x-2 text-[7.5px] font-mono tracking-widest text-white/30 uppercase z-10">
                      <span>AGED IN WALNUT</span>
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-500/50 animate-ping" />
                    </div>
                  </div>

                  {/* Right Column: High Editorial parameters */}
                  <div className="flex-grow flex flex-col justify-between py-2 space-y-6 relative z-10 w-full">
                    <div className="space-y-4">
                      <div className="flex justify-between items-start">
                        <div className="space-y-1">
                          <span className="font-mono text-[8px] tracking-[0.35em] text-amber-500 uppercase block leading-none">
                            THE SIGNATURE MASTERPIECE
                          </span>
                          <h3 
                            onClick={() => setSelectedProduct(featuredFragrance)}
                            className="font-serif text-2xl md:text-3xl tracking-[0.1em] text-white uppercase font-light cursor-pointer hover:text-amber-450 transition-colors"
                          >
                            {featuredFragrance.name}
                          </h3>
                        </div>
                        <span className="font-mono text-[9px] text-amber-500 bg-amber-500/10 border border-amber-500/20 px-2.5 py-0.5 tracking-wider">
                          LOT {featuredFragrance.year}
                        </span>
                      </div>

                      <p className="font-serif italic text-sm text-white/70 leading-relaxed font-light border-l border-white/10 pl-4">
                        {featuredFragrance.editorialQuote}
                      </p>

                      <p className="font-sans text-xs text-white/50 leading-relaxed font-light line-clamp-3">
                        {featuredFragrance.description}
                      </p>

                      {/* Olfactory Note ratios stack */}
                      <div className="grid grid-cols-1 gap-2 font-mono text-[9px] text-white/40 pt-4 border-t border-white/5 w-full">
                        <div className="flex justify-between items-center border-l-2 border-amber-500/40 pl-2.5">
                          <span>TOP: {featuredFragrance.topNotes.slice(0, 3).join(" • ")}</span>
                          <span>30% VOL</span>
                        </div>
                        <div className="flex justify-between items-center border-l-2 border-red-500/40 pl-2.5">
                          <span>HEART: {featuredFragrance.heartNotes.slice(0, 3).join(" • ")}</span>
                          <span>40% VOL</span>
                        </div>
                        <div className="flex justify-between items-center border-l-2 border-rose-500/40 pl-2.5">
                          <span>BASE: {featuredFragrance.baseNotes.slice(0, 3).join(" • ")}</span>
                          <span>30% VOL</span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4 pt-4 border-t border-white/5 w-full">
                      <div className="flex items-center justify-between">
                        {/* Sizing toggle options */}
                        <div className="flex p-0.5 rounded-none border border-white/5 bg-black">
                          <button
                            onClick={() => setFeaturedSize("50ml")}
                            className={`px-3 py-1.5 font-mono text-[9px] uppercase tracking-wider transition-all cursor-pointer ${
                              featuredSize === "50ml"
                                ? "bg-white text-black"
                                : "text-white/40 hover:text-white"
                            }`}
                          >
                            50 ML
                          </button>
                          <button
                            onClick={() => setFeaturedSize("100ml")}
                            className={`px-3 py-1.5 font-mono text-[9px] uppercase tracking-wider transition-all cursor-pointer ${
                              featuredSize === "100ml"
                                ? "bg-white text-black"
                                : "text-white/40 hover:text-white"
                            }`}
                          >
                            100 ML
                          </button>
                        </div>
                        <span className="font-mono text-base tracking-widest text-[#E5E5E5] font-semibold">
                          £{calculatedFeaturedPrice}
                        </span>
                      </div>

                      {/* Add Button */}
                      <button
                        onClick={handleAcquireFeatured}
                        className={`w-full py-3.5 rounded-none font-mono text-xs tracking-[0.2em] uppercase transition-all flex items-center justify-center cursor-pointer border ${
                          featuredAdded
                            ? "bg-emerald-650/15 border-emerald-500 text-emerald-400"
                            : "bg-white border-transparent text-black hover:bg-neutral-100 shadow-lg"
                        }`}
                      >
                        {featuredAdded ? (
                          <>
                            <Check className="w-4 h-4 mr-2 animate-pulse" />
                            Scent Added To Bag
                          </>
                        ) : (
                          <>
                            <ShoppingBag className="w-4 h-4 mr-2" />
                            Acquire This Masterpiece Selection
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                {/* 2. ATMOSPHERIC LAB TELEMETRY TILE (col-span-12 md:col-span-6 lg:col-span-4) */}
                <div id="atelier-lab-bento-tile" className="col-span-12 md:col-span-6 lg:col-span-4 border border-white/5 bg-[#111111] p-6 md:p-8 flex flex-col justify-between relative overflow-hidden group">
                  <div className="space-y-4 w-full">
                    <div className="flex justify-between items-center text-[8px] font-mono tracking-widest text-white/40 uppercase">
                      <span>EXTRACTION TELEMETRY</span>
                      <span className="flex items-center space-x-1.5">
                        <span className="w-1.5 h-1.5 rounded-none bg-emerald-500 animate-pulse" />
                        <span className="text-emerald-400 text-[8px]">ACTIVE</span>
                      </span>
                    </div>

                    <div className="space-y-1">
                      <h4 className="font-serif text-lg tracking-wider text-white uppercase font-light">
                        Core Incubation
                      </h4>
                      <p className="font-mono text-[9px] text-white/30 truncate uppercase tracking-widest">
                        Grasse Atelier Room II
                      </p>
                    </div>

                    {/* Sensor parameters list */}
                    <div className="space-y-3 pt-6 border-t border-white/5 font-mono text-xs w-full">
                      <div className="flex justify-between items-center py-1">
                        <span className="text-white/40 flex items-center">
                          <Thermometer className="w-3.5 h-3.5 text-amber-500 mr-1.5" /> TEMP
                        </span>
                        <span className="text-white font-medium">16.4°C <span className="text-[10px] text-white/40">Stable</span></span>
                      </div>
                      <div className="flex justify-between items-center py-1">
                        <span className="text-white/40 flex items-center">
                          <Droplets className="w-3.5 h-3.5 text-sky-400 mr-1.5" /> MOISTURE
                        </span>
                        <span className="text-white font-medium">42.4% RF <span className="text-[10px] text-white/40">Dry</span></span>
                      </div>
                      <div className="flex justify-between items-center py-1">
                        <span className="text-white/40 flex items-center">
                          <Gauge className="w-3.5 h-3.5 text-teal-400 mr-1.5" /> PRESSURE
                        </span>
                        <span className="text-white font-medium">1,013 hPa <span className="text-[10px] text-white/40">Seal</span></span>
                      </div>
                      <div className="flex justify-between items-center py-1">
                        <span className="text-white/40 flex items-center">
                          <FlaskConical className="w-3.5 h-3.5 text-rose-400 mr-1.5" /> DENSITY
                        </span>
                        <span className="text-white font-medium">0.988 g/cm³</span>
                      </div>
                    </div>
                  </div>

                  {/* Molecular Resonance vertical bar graph */}
                  <div className="pt-6 border-t border-white/5 space-y-2 w-full">
                    <span className="block font-mono text-[8px] tracking-[0.2em] text-white/40 uppercase">Molecular Extraction Pulse</span>
                    <div className="h-10 flex items-end justify-between px-2 gap-0.5 bg-black p-2 border border-white/5">
                      {[0.4, 0.8, 0.5, 0.9, 0.3, 0.7, 0.6, 0.95, 0.4, 0.8, 0.5, 0.85].map((h, i) => (
                        <motion.div
                          key={i}
                          className="flex-grow bg-amber-500/20 group-hover:bg-amber-500/70 transition-colors duration-500 origin-bottom"
                          style={{ height: `${h * 100}%` }}
                          animate={{
                            scaleY: [1, 1.25 + Math.random() * 0.35, 1],
                          }}
                          transition={{
                            repeat: Infinity,
                            duration: 1.2 + i * 0.12,
                            ease: "easeInOut",
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                {/* 3. THE SAFFRON LIMITED BATCH TILE (col-span-12 md:col-span-6 lg:col-span-4) */}
                <div id="limited-saffron-bento-tile" className="col-span-12 md:col-span-6 lg:col-span-4 border border-white/5 bg-[#111111] p-6 md:p-8 flex flex-col justify-between relative overflow-hidden group">
                  <div className="space-y-4 w-full">
                    <div className="flex justify-between items-center text-[8px] font-mono tracking-widest text-white/40 uppercase">
                      <span>SEASONAL BARREL NO. 09-CS</span>
                      <span className="text-amber-500 font-mono">EDITION I</span>
                    </div>

                    <div className="space-y-1">
                      <h4 className="font-serif text-lg tracking-wider text-white uppercase font-light">
                        The Saffron Sutura
                      </h4>
                      <p className="font-sans text-[11px] text-white/50 leading-relaxed font-light">
                        Compounded once annually under autumn solstices. Heavy saffron suture oils aged in French walnut casks. Extremely tight allocation quotas.
                      </p>
                    </div>

                    {/* Stock depletion tracker bar */}
                    <div className="pt-4 border-t border-white/5 space-y-2 w-full">
                      <div className="flex justify-between text-[8px] font-mono tracking-wider text-white/40 uppercase">
                        <span>Allocated reserve quota</span>
                        <span className="text-white font-semibold">164 / 200 VOLS</span>
                      </div>
                      <div className="h-1.5 w-full bg-black border border-white/5 p-0.5 rounded-none overflow-hidden">
                        <motion.div 
                          className="h-full bg-amber-500/80"
                          initial={{ width: "0%" }}
                          animate={{ width: "82%" }}
                          transition={{ duration: 1.5, ease: "easeOut" }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Allocation system reservation form */}
                  <div className="pt-4 border-t border-white/5 relative z-10 w-full">
                    <AnimatePresence mode="wait">
                      {reserveCode ? (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="p-3 bg-emerald-650/15 border border-emerald-500/30 text-center space-y-1.5 rounded-none"
                        >
                          <span className="block font-mono text-[7px] tracking-[0.25em] text-emerald-400 uppercase">RESERVE RECORDED</span>
                          <span className="block font-mono text-xs text-white tracking-widest font-semibold">{reserveCode}</span>
                          <span className="block text-[9px] font-sans text-white/40 font-light">A digital cask validation key has been locked under your email.</span>
                        </motion.div>
                      ) : (
                        <form onSubmit={handleReserveSaffron} className="space-y-2 select-none w-full">
                          <span className="block font-mono text-[8px] tracking-[0.15em] text-white/40 uppercase">Lock in your dispatch slot</span>
                          <div className="grid grid-cols-2 gap-2">
                            <input
                              type="text"
                              required
                              placeholder="Name"
                              value={reserveName}
                              onChange={(e) => setReserveName(e.target.value)}
                              className="bg-black border border-white/5 p-2 font-mono text-[9px] text-[#E5E5E5] placeholder-white/20 focus:outline-none focus:border-white/10 text-center rounded-none"
                            />
                            <input
                              type="email"
                              required
                              placeholder="Email"
                              value={reserveEmail}
                              onChange={(e) => setReserveEmail(e.target.value)}
                              className="bg-black border border-white/5 p-2 font-mono text-[9px] text-[#E5E5E5] placeholder-white/20 focus:outline-none focus:border-white/10 text-center rounded-none"
                            />
                          </div>
                          <button
                            type="submit"
                            disabled={reservingSaffron}
                            className="w-full bg-transparent hover:bg-white text-[#E5E5E5] hover:text-black py-2.5 font-mono text-[9px] tracking-widest uppercase border border-white/10 hover:border-transparent transition-all cursor-pointer flex items-center justify-center font-medium rounded-none"
                          >
                            {reservingSaffron ? "Processing..." : "Secure My Slot"}
                          </button>
                        </form>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                {/* 4. BESPOKE SCENT ATELIER LAUNCHER TILE (col-span-12 lg:col-span-8) */}
                <div className="col-span-12 lg:col-span-8 bg-[#111111] border border-white/5 p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 relative overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-r from-amber-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                  
                  <div className="space-y-3 relative z-10 max-w-lg">
                    <span className="font-mono text-[8px] tracking-[0.35em] text-amber-500 uppercase block">
                      OLFACTORY ATELIER SUITE
                    </span>
                    <h3 className="font-serif text-xl md:text-2xl text-white tracking-wide uppercase font-light leading-normal">
                      Formulate Bespoke Profiles
                    </h3>
                    <p className="font-sans text-xs text-white/50 leading-relaxed font-light">
                      Unlock your subconscious olfactory profile in real-time. Our custom sensory profiling system evaluates visual archetypes, atmospheric memory, and sensory targets to build bespoke formulas.
                    </p>
                  </div>

                  <button
                    onClick={() => {
                      const el = document.getElementById("atelier");
                      if (el) el.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="bg-amber-500 hover:bg-amber-450 text-black px-6 py-4 rounded-none font-mono text-[10px] tracking-widest uppercase transition-all shadow-xl font-semibold cursor-pointer shrink-0 flex items-center hover:scale-[1.02] active:scale-[0.98] text-center"
                  >
                    <Sparkles className="w-3.5 h-3.5 mr-2" />
                    Initiate Evaluation Session
                  </button>
                </div>

                {/* 5-7. THE OTHER PRIVATE COLLECTION LOTS (col-span-12 md:col-span-6 lg:col-span-4) */}
                {remainingFragrances.map((frag) => (
                  <div key={frag.id} className="col-span-12 md:col-span-6 lg:col-span-4 h-full">
                    <ScentCard 
                      fragrance={frag} 
                      onAddToCart={handleAddToCart} 
                      onSelectProduct={(selected) => setSelectedProduct(selected)}
                      onSprayScent={(frag) => setActiveScentAura(frag)}
                    />
                  </div>
                ))}

              </div>
            );
          })()}
        </section>

        {/* SECTION B: SCENT ATELIER (Bespoke Olfactory Profiler) */}
        <BespokeCreator onAddBespokeToCart={handleAddBespokeToCart} />

        {/* SECTION C: EXQUISITE MATRICES PHILOSOPHY PANEL */}
        <section
          id="philosophie"
          className="relative py-24 md:py-36 bg-[#0A0A0A] border-b border-white/5 overflow-hidden"
        >
          {/* Subtle line background layout elements */}
          <div className="absolute inset-x-12 top-0 bottom-0 border-x border-white/5 pointer-events-none" />
          <div className="absolute inset-y-16 left-0 right-0 border-y border-white/5 pointer-events-none" />

          <div className="max-w-6xl mx-auto px-6 md:px-12 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* Philosophical text block */}
            <div className="lg:col-span-7 space-y-8">
              <div className="space-y-3">
                <span className="font-mono text-[9px] tracking-[0.45em] text-amber-500 uppercase">
                  OUR PHILOSOPHY • GRASSE ATELIERS
                </span>
                <h3 className="font-serif text-3xl md:text-5xl text-white tracking-wide uppercase font-light leading-tight">
                  Organically Compounded. <br />
                  Cerebrally Formulated.
                </h3>
              </div>

              <blockquote className="font-serif italic text-lg text-white/60 border-l-2 border-white/10 pl-6 leading-relaxed">
                “Perfume exists in the tension between absence and presence. It is a molecular phantom—a poem made of atmosphere, lingering in space long after its host has left.”
              </blockquote>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs text-white/60 font-sans leading-relaxed font-light">
                <div className="space-y-2">
                  <h4 className="font-mono text-[9px] tracking-widest text-amber-500 uppercase font-semibold">CO2 Extraction Core</h4>
                  <p>
                    By utilizing carbon dioxide compression at sub-zero temperatures, we isolate molecular notes without heat friction—retaining the crisp, pristine, true voice of delicate botanicals like jasmine and white larch.
                  </p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-mono text-[9px] tracking-widest text-amber-500 uppercase font-semibold">Organic Alcohol Base</h4>
                  <p>
                    We strictly use handcrafted and triple-distilled sweet grape grain organic alcohol base. Completely free from phthalates, synthetic fixatives, or sensory clutter, enabling pure olfactory resonance.
                  </p>
                </div>
              </div>
            </div>

            {/* Immersive Graphic Panel */}
            <div className="lg:col-span-5 relative flex justify-center">
              <div className="w-[280px] md:w-[350px] aspect-[4/5] relative rounded-none overflow-hidden border border-white/10 shadow-2xl">
                <img
                  src={distilleryImg}
                  alt="AURA Distillery Instruments"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover opacity-35 mix-blend-luminosity filter contrast-125"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-black/10 to-transparent" />
                
                {/* Decorative coordinate card floating on image */}
                <div className="absolute bottom-6 left-6 right-6 border border-white/5 bg-black/90 backdrop-blur-md p-4 rounded-none shadow-xl space-y-2">
                  <span className="font-mono text-[8px] tracking-[0.25em] text-amber-500 uppercase">LOCATION REGISTRY</span>
                  <p className="font-serif text-sm tracking-wide text-white/80">Compound Atelier II, Grasse</p>
                  <p className="font-mono text-[7px] text-white/40 tracking-wider font-light">
                    COORDINATES: 43.6602° N, 6.9261° E • ELEVATION: 360m
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION D: PRIVATE RELEASE NEWSLETTER JOURNAL */}
        <section className="py-24 bg-[#0A0A0A] border-b border-white/5">
          <div className="max-w-4xl mx-auto px-6 text-center space-y-8">
            <Mail className="w-8 h-8 text-white/30 mx-auto" />
            <div className="space-y-3">
              <span className="font-mono text-[9px] tracking-[0.45em] text-white/40 uppercase">
                THE ATELIER ROLL
              </span>
              <h3 className="font-serif text-2xl md:text-4xl text-white tracking-wide uppercase font-light">
                Acquire Lot Releases First
              </h3>
              <p className="max-w-md mx-auto font-sans text-xs tracking-wider text-white/40 font-light leading-relaxed">
                Compounded only several times annually, our signature batches evaporate rapidly. Reserve your slot on the private lot registry.
              </p>
            </div>

            <form onSubmit={handleNewsletterSubmit} className="max-w-md mx-auto flex flex-col sm:flex-row gap-3 pt-3">
              <input
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Receive allocations (email)..."
                className="flex-grow bg-[#111111] border border-white/5 px-5 py-3 rounded-none font-mono text-xs text-[#E5E5E5] placeholder-white/20 focus:outline-none focus:border-white/10 transition-all text-center sm:text-left"
              />
              <button
                type="submit"
                className="bg-white hover:bg-neutral-100 text-black px-6 py-3.5 rounded-none font-mono text-xs tracking-widest uppercase transition-all shadow-xl font-semibold cursor-pointer shrink-0"
              >
                {newsletterSubscribed ? (
                  <span className="flex items-center justify-center">
                    <Check className="w-4 h-4 mr-1.5" /> Entered
                  </span>
                ) : (
                  "Subscribe"
                )}
              </button>
            </form>
            {newsletterSubscribed && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="font-mono text-[10px] text-emerald-400"
              >
                Registry slot verified. Your digital key will land in your mailbox shortly.
              </motion.p>
            )}
          </div>
        </section>
      </main>

      {/* FOOTER: Minimalist architectural luxury credit (no tech status indicators) */}
      <footer id="brand-footer" className="bg-[#070606] border-t border-stone-950 py-16 text-center select-none">
        <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-left max-w-4xl mx-auto font-sans text-[10.5px] text-stone-500 tracking-wider leading-relaxed">
            <div className="space-y-3">
              <h5 className="font-mono text-[9px] tracking-widest text-[#e8e2d5] uppercase">ATELIERS</h5>
              <p>Grasse, France</p>
              <p>Kyoto, Japan</p>
              <p>Reyes, New Mexico</p>
            </div>
            <div className="space-y-3">
              <h5 className="font-mono text-[9px] tracking-widest text-[#e8e2d5] uppercase">SUPPORT</h5>
              <p>Private Courier Care</p>
              <p>Phthalate Integrity Checks</p>
              <p>Extraction Diagnostics</p>
            </div>
            <div className="space-y-3">
              <h5 className="font-mono text-[9px] tracking-widest text-[#e8e2d5] uppercase">POLICIES</h5>
              <p>Complimentary Allocation</p>
              <p>Secured Scent Shroud</p>
              <p>Custom Label Ownership</p>
            </div>
            <div className="space-y-3">
              <h5 className="font-mono text-[9px] tracking-widest text-[#e8e2d5] uppercase">JOURNAL</h5>
              <p>The Monolith Records</p>
              <p>Acoustic Scenting</p>
              <p>Atmosphere Ratios</p>
            </div>
          </div>

          <div className="w-12 h-[1px] bg-stone-900 mx-auto pt-4" />

          <div className="space-y-2">
            <span className="font-serif text-lg tracking-[0.3em] text-[#e8e2d5]/60 uppercase">
              A U R A
            </span>
            <p className="font-mono text-[7.5px] tracking-[0.4em] text-stone-600 uppercase">
              ALL REGISTERED CODES RESERVED • HAUTE PARFUMERIE DIVISION
            </p>
          </div>
        </div>
      </footer>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Immersive Slide Drawer Shopping Basket */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCart([])}
      />

      {/* Fullscreen Olfactory Aura Dispenser */}
      <AnimatePresence>
        {activeScentAura && (
          <AuraDispensationOverlay
            fragrance={activeScentAura}
            onClose={() => setActiveScentAura(null)}
          />
        )}
      </AnimatePresence>

    </div>
  );
}

// ----------------------------------------------------------------------
// ATMOSPHERIC OLFACTORY DISPENSATION COMPONENTRY
// ----------------------------------------------------------------------

interface OlfactoryMistCanvasProps {
  color: string;
  density: number;
}

function OlfactoryMistCanvas({ color, density }: OlfactoryMistCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    const particleCount = 18;
    const particles: Array<{
      x: number;
      y: number;
      radius: number;
      vx: number;
      vy: number;
      alpha: number;
      targetAlpha: number;
      angle: number;
      spinSpeed: number;
    }> = [];

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: 140 + Math.random() * 220,
        vx: (Math.random() - 0.5) * 0.7,
        vy: (Math.random() - 0.5) * 0.7,
        alpha: 0,
        targetAlpha: 0.08 + Math.random() * 0.12,
        angle: Math.random() * Math.PI * 2,
        spinSpeed: (Math.random() - 0.5) * 0.002,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      const bgGrad = ctx.createRadialGradient(
        width / 2,
        height / 2,
        10,
        width / 2,
        height / 2,
        Math.max(width, height) * 0.8
      );
      bgGrad.addColorStop(0, "#080706");
      bgGrad.addColorStop(1, "#020202");
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.angle += p.spinSpeed;

        if (p.x < -p.radius) p.x = width + p.radius;
        if (p.x > width + p.radius) p.x = -p.radius;
        if (p.y < -p.radius) p.y = height + p.radius;
        if (p.y > height + p.radius) p.y = -p.radius;

        p.alpha += (p.targetAlpha * density - p.alpha) * 0.04;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        
        const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, p.radius);
        grad.addColorStop(0, color);
        grad.addColorStop(0.3, color + "55");
        grad.addColorStop(0.7, color + "15");
        grad.addColorStop(1, "transparent");

        ctx.fillStyle = grad;
        ctx.globalAlpha = p.alpha;
        ctx.beginPath();
        ctx.arc(0, 0, p.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      animationId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationId);
    };
  }, [color, density]);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />;
}

interface AuraDispensationOverlayProps {
  fragrance: Fragrance;
  onClose: () => void;
}

function AuraDispensationOverlay({ fragrance, onClose }: AuraDispensationOverlayProps) {
  const [dispersionProgress, setDispersionProgress] = useState(0);
  const [stage, setStage] = useState<"top" | "heart" | "base" | "complete">("top");

  useEffect(() => {
    const progressInterval = setInterval(() => {
      setDispersionProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 1;
      });
    }, 45);

    const t1 = setTimeout(() => setStage("heart"), 1800);
    const t2 = setTimeout(() => setStage("base"), 3600);
    const t3 = setTimeout(() => setStage("complete"), 5400);

    return () => {
      clearInterval(progressInterval);
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center p-6 bg-black/95 backdrop-blur-3xl overflow-hidden select-none"
    >
      <OlfactoryMistCanvas color={fragrance.fluidColor} density={stage === "complete" ? 0.35 : 0.85} />

      <div className="max-w-xl w-full relative z-10 text-center space-y-12 bg-[#0A0A0A]/40 border border-white/5 p-8 md:p-12 backdrop-blur-md shadow-3xl">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-white/30 hover:text-white/80 transition-colors w-8 h-8 flex items-center justify-center border border-white/5 hover:border-white/15 cursor-pointer focus:outline-none"
        >
          ✕
        </button>

        <div className="space-y-1.5">
          <span className="font-mono text-[9px] tracking-[0.4em] text-amber-500 uppercase block">
            Atmospheric Sillage Dispersion
          </span>
          <h2 className="font-serif text-3xl md:text-4xl text-[#e8e2d5] tracking-[0.1em] uppercase font-light">
            {fragrance.name}
          </h2>
          <span className="font-mono text-[8px] tracking-[0.25em] text-white/30 uppercase block">
            {fragrance.collection} • Allocation {fragrance.year}
          </span>
        </div>

        <div className="space-y-6 text-left">
          <div className="flex justify-between items-baseline font-mono text-[8.5px] text-white/40 tracking-wider uppercase border-b border-white/5 pb-2">
            <span>Olfactory Evaporation Sequence</span>
            <span className="text-amber-500/80 animate-pulse">
              {stage === "top" ? "Top Notes Floating" : 
               stage === "heart" ? "Heart Core Evaporating" : 
               stage === "base" ? "Base Trail Lingering" : 
               "Atmosphere Established"}
            </span>
          </div>

          <div className="space-y-4">
            <div className={`transition-all duration-500 flex items-start space-x-4 ${stage === "top" ? "opacity-100 scale-100" : "opacity-35 scale-[0.98]"}`}>
              <div className={`p-2 border rounded-none shrink-0 ${stage === "top" ? "border-amber-500/30 bg-amber-500/5 text-amber-500" : "border-white/5 text-white/30"}`}>
                <Wind className="w-4 h-4" />
              </div>
              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  <span className="font-mono text-[8px] tracking-widest uppercase text-white/50">Top Notes</span>
                  {stage === "top" && <span className="w-1 h-1 rounded-full bg-amber-500 animate-ping" />}
                </div>
                <p className="font-serif text-sm text-[#e8e2d5] font-light leading-snug">
                  {fragrance.topNotes.join(" • ")}
                </p>
              </div>
            </div>

            <div className={`transition-all duration-500 flex items-start space-x-4 ${(stage === "heart" || stage === "top") ? (stage === "heart" ? "opacity-100 scale-100" : "opacity-20") : "opacity-35 scale-[0.98]"}`}>
              <div className={`p-2 border rounded-none shrink-0 ${(stage === "heart") ? "border-amber-500/30 bg-amber-500/5 text-amber-500" : "border-white/5 text-white/30"}`}>
                <Droplets className="w-4 h-4" />
              </div>
              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  <span className="font-mono text-[8px] tracking-widest uppercase text-white/50">Heart Core</span>
                  {stage === "heart" && <span className="w-1 h-1 rounded-full bg-amber-500 animate-ping" />}
                </div>
                <p className="font-serif text-sm text-[#e8e2d5] font-light leading-snug">
                  {fragrance.heartNotes.join(" • ")}
                </p>
              </div>
            </div>

            <div className={`transition-all duration-500 flex items-start space-x-4 ${stage === "base" ? "opacity-100 scale-100" : (stage === "complete" ? "opacity-35 scale-[0.98]" : "opacity-20")}`}>
              <div className={`p-2 border rounded-none shrink-0 ${stage === "base" ? "border-amber-500/30 bg-amber-500/5 text-amber-500" : "border-white/5 text-white/30"}`}>
                <FlaskConical className="w-4 h-4" />
              </div>
              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  <span className="font-mono text-[8px] tracking-widest uppercase text-white/50">Base Trail</span>
                  {stage === "base" && <span className="w-1 h-1 rounded-full bg-amber-500 animate-ping" />}
                </div>
                <p className="font-serif text-sm text-[#e8e2d5] font-light leading-snug">
                  {fragrance.baseNotes.join(" • ")}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center space-y-3">
          <div className="w-full h-[2px] bg-stone-900 overflow-hidden relative">
            <motion.div
              className="h-full bg-amber-500"
              initial={{ width: 0 }}
              animate={{ width: `${dispersionProgress}%` }}
              transition={{ ease: "easeOut" }}
            />
          </div>
          <div className="flex justify-between w-full font-mono text-[7.5px] text-white/30 tracking-widest uppercase">
            <span>Sillage Density</span>
            <span className="text-white/60 font-medium">{dispersionProgress}%</span>
          </div>
        </div>

        <button
          onClick={onClose}
          className="w-full py-4 border border-white/10 hover:border-white/35 bg-transparent hover:bg-white/5 text-[#e8e2d5] font-mono text-[9px] tracking-[0.25em] uppercase transition-all duration-300 cursor-pointer focus:outline-none rounded-none"
        >
          {stage === "complete" ? "Dismiss Atmosphere" : "Skip Olfactory Sequence"}
        </button>
      </div>
    </motion.div>
  );
}


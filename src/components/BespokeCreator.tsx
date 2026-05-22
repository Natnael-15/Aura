import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, ArrowRight, ArrowLeft, RefreshCw, Layers, Sliders, Play, Lock, AlertCircle } from "lucide-react";
import { BespokeQuizAnswers, BespokeScentResponse, Fragrance } from "../types";

interface BespokeCreatorProps {
  onAddBespokeToCart: (customScent: BespokeScentResponse, price: number) => void;
}

const STEPS = [
  {
    id: "mood",
    title: "1. The Scent Aura",
    subtitle: "Select the primary emotional radiation you wish to project.",
    options: [
      { value: "Mysterious & Cryptic", label: "Nocturnal Noir", desc: "For shadow landscapes, velvet rooms, and unspoken words." },
      { value: "Radiant & Warming", label: "Golden Solar", desc: "Bright high-noon ambers, solar warmth, and luminous optimism." },
      { value: "Serene & Absolute", label: "Temperate Zen", desc: "Still waters, bamboo forests, clean linen, and cold morning dew." },
      { value: "Intellectual & Nostalgic", label: "The Academic", desc: "Dried black tea twigs, rich calf leather, and heavy oak bookshelves." },
      { value: "Rebellious & Smoked", label: "Vandal Vetiver", desc: "Charred matchsticks, crude asphalt, dry tobacco, and wet oil slick." }
    ]
  },
  {
    id: "environment",
    title: "2. The Visual Landscape",
    subtitle: "Where does your subconscious mind seek sanctuary?",
    options: [
      { value: "Ancient wood-panel library during rainy Parisian winter", label: "The Archivalist", desc: "Warm dust, damp brick, paper fiber, heavy wool." },
      { value: "Isolated Icelandic sea cliff at first light of dawn", label: "Fissure & Foam", desc: "Crushed sea spray, wet lichen, ozone, jagged steel." },
      { value: "Quiet cedar cedar cabin in deep Oregon redwoods", label: "The Humid Glade", desc: "Wet compost, crisp pine sap, cold fog, split logs." },
      { value: "Sun-drenched, dried sandstone canyon in New Mexico", label: "Arid Solitude", desc: "Hot terracotta, dry wild sagebrush, sacred burning copal." },
      { value: "Mid-century modernist concrete studio in Kyoto", label: "Monolith Moss", desc: "Rough gravel, tatami thatch, minimal limestone, cold water." }
    ]
  },
  {
    id: "style",
    title: "3. Aesthetic Character",
    subtitle: "What is your physical and architectural sartorial signature?",
    options: [
      { value: "Understated minimalist luxury, clean monochrome lines", label: "The Pure Slate", desc: "Neutral cashmere, brushed titanium, silent tailoring." },
      { value: "Avant-garde brutalist, asymmetrical leather, heavy hardware", label: "Dissonance & Denim", desc: "Raw selvedge, raw oxides, silver weights, high impact." },
      { value: "Timeless bohemian, soft silk drapes, organic linen linen", label: "Fluid Earth", desc: "Raw silk hemp, sand-washed linen, copper bangles." },
      { value: "Gothic dandyism, heavy brocade velvet, structural obsidian", label: "Midnight Sovereign", desc: "Black velvet, fresh orchids, dark silver signets, deep tailoring." }
    ]
  },
  {
    id: "sensory",
    title: "4. Olfactory Direction",
    subtitle: "Select your primary sensory axis of comfort.",
    options: [
      { value: "Bone dry, smoked woods, resins, and leather trails", label: "Smoky Mineral Wood", desc: "High sillage, heavy base weight, ancient resins." },
      { value: "Ice cold, highly ozone-rich, sea minerals, and crisp clean air", label: "Crisp Mineral Glacial", desc: "Subtle close-to-skin aura, ultimate freshness." },
      { value: "Velvety spiced florals, boozy fruits, and dark patchouli", label: "Heavy Crimson Floral", desc: "Intoxicating, romantic, bold, sweet undercurrents." },
      { value: "Warm milky incense, raw oats, rich almond milk, wood-aged resins", label: "Savory Milky Olibanum", desc: "Cozy, cocoon-like, soft texture, absolute comfort." }
    ]
  },
  {
    id: "memory",
    title: "5. Sensory Catalyst",
    subtitle: "Which basic nostalgic material triggers raw emotion?",
    options: [
      { value: "The smell of fresh morning espresso and cold paper newspapers", label: "The Cafe Morning", desc: "Roasted beans, carbon print, bitter cocoa, crisp morning air." },
      { value: "A damp matchstick freshly struck against sand grit", label: "Sulfur & Hearth", desc: "Spent charcoal, warm spark, sulfur vapor, wood carbon." },
      { value: "Raw sea salt water evaporating on heated human skin", label: "Solar Salt", desc: "Brine crusts, hot skin contact, trace beach sand, warm sun." },
      { value: "Heavy iron steel keys covered in botanical cedar leaf oils", label: "The Secret Key", desc: "Oxidized brass, green cedar saps, cold metal, toolboxes." }
    ]
  }
];

export default function BespokeCreator({ onAddBespokeToCart }: BespokeCreatorProps) {
  const [currentStepIdx, setCurrentStepIdx] = useState(0);
  const [answers, setAnswers] = useState<Partial<BespokeQuizAnswers>>({});
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationPhaseText, setGenerationPhaseText] = useState("");
  const [finishedCustomScent, setFinishedCustomScent] = useState<BespokeScentResponse | null>(null);
  const [addBespokeSuccess, setAddBespokeSuccess] = useState(false);

  // Formulation animation subtitles ticking
  useEffect(() => {
    if (!isGenerating) return;
    const phrases = [
      "DECRYPTING OLFACTORY MATRIX...",
      "CALIBRATING MOOD SPECTRUM INDICES...",
      "SELECTING BOTANICAL ESSENCES IN GRASSE...",
      "FUSING CO2 WOOD EXTRACTIONS...",
      "BALANCING SIILAGE TRAILS & INTENSITY...",
      "FORMING PRIVATE CRADLE BOTTLE SPECIFICATION..."
    ];
    let idx = 0;
    setGenerationPhaseText(phrases[0]);

    const interval = setInterval(() => {
      idx++;
      if (idx < phrases.length) {
        setGenerationPhaseText(phrases[idx]);
      } else {
        clearInterval(interval);
      }
    }, 1200);

    return () => clearInterval(interval);
  }, [isGenerating]);

  const selectOption = (key: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [key]: value }));
    // Auto advance to next step with slight delays
    setTimeout(() => {
      if (currentStepIdx < STEPS.length - 1) {
        setCurrentStepIdx(currentStepIdx + 1);
      }
    }, 280);
  };

  const handleBack = () => {
    if (currentStepIdx > 0) {
      setCurrentStepIdx(currentStepIdx - 1);
    }
  };

  const handleBespokeFormulate = async () => {
    setIsGenerating(true);
    setFinishedCustomScent(null);

    // Ensure the system compiles the full formula simulation at least for 4.5s for theater and luxurious weight
    const minDelay = new Promise((resolve) => setTimeout(resolve, 5200));

    try {
      const responsePromise = fetch("/api/scent-match", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ answers })
      });

      const [res, _] = await Promise.all([responsePromise, minDelay]);
      if (!res.ok) {
        throw new Error("Formulation server rejected this composition matrix.");
      }

      const parsedScent: BespokeScentResponse = await res.json();
      setFinishedCustomScent(parsedScent);
    } catch (err) {
      console.error(err);
      // Fallback fallback if connection breaks
      setFinishedCustomScent({
        name: "L'Heure Sauvage (Misty Fallback)",
        archetype: "The Silent Outlaw",
        topNotes: ["Crushed Spruce Needles", "Burnt Incense Smoke"],
        heartNotes: ["Violet Leaf Absolu", "Tallow Leather Cord"],
        baseNotes: ["Chipped Teakwood", "Ambergris Concrete"],
        description: "A dark organic projection of wild cedarwood canyons and woodsmoke, formulated from our backup private vaults due to network latency.",
        vibe: "Smoky, minimal, heavy sillage, natural.",
        color: "#2C2520",
        intensity: "Sophisticated Presence (7/10)",
        rarity: "Local Emergency Reserve"
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const resetScents = () => {
    setAnswers({});
    setCurrentStepIdx(0);
    setFinishedCustomScent(null);
    setIsGenerating(false);
  };

  const handleAcquireBespoke = () => {
    if (finishedCustomScent) {
      onAddBespokeToCart(finishedCustomScent, 395);
      setAddBespokeSuccess(true);
      setTimeout(() => setAddBespokeSuccess(false), 2400);
    }
  };

  const currentStepData = STEPS[currentStepIdx];
  const answeredCount = Object.keys(answers).length;
  const isLastQuizStep = currentStepIdx === STEPS.length - 1;

  return (
    <section
      id="atelier"
      className="py-24 md:py-36 bg-[#0c0b0a] border-t border-stone-900 border-b border-stone-900/40 relative overflow-hidden select-none"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 w-[700px] h-[500px] bg-amber-500/3 blur-[180px] -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center space-y-4 mb-16 md:mb-20">
          <span className="font-mono text-[9px] tracking-[0.4em] text-stone-500 uppercase">
            L'ATELIER MULTISENSORIEL • SCENT AI
          </span>
          <h2 className="font-serif text-3xl md:text-5xl text-[#e8e2d5] tracking-[0.08em] uppercase font-light">
            Scent AI Atelier
          </h2>
          <div className="w-12 h-[1px] bg-amber-200/40 mx-auto mt-6" />
          <p className="max-w-xl mx-auto font-sans text-xs tracking-wider text-stone-400 font-light leading-relaxed">
            Commune with our generative master perfumer. By mapping your emotional aura, environment,
            and memories, our server-side olfactory matrix compiles a completely unique custom fragrance formulation.
          </p>
        </div>

        {/* Core Wizard Shell */}
        <div className="bg-[#111111] border border-white/5 rounded-none p-6 md:p-12 min-h-[440px] flex flex-col justify-between relative shadow-2xl">
          
          <AnimatePresence mode="wait">
            {/* A: Generative Formulation Simulation Stage (Theater mode) */}
            {isGenerating && (
              <motion.div
                key="generating"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="flex-grow flex flex-col items-center justify-center space-y-8 py-12 text-center"
              >
                <div className="relative">
                  {/* Outer mechanical spinning layers */}
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 15, ease: "linear" }}
                    className="w-24 h-24 rounded-full border border-dashed border-stone-750 flex items-center justify-center p-3"
                  >
                    <motion.div
                      animate={{ rotate: -360 }}
                      transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
                      className="w-full h-full rounded-full border border-double border-amber-200/20 flex items-center justify-center p-2"
                    >
                      <Layers className="w-6 h-6 text-stone-600 animate-pulse text-amber-200/40" />
                    </motion.div>
                  </motion.div>
                  {/* Micro chemical floating dots */}
                  <div className="absolute top-0 left-0 w-3 h-3 rounded-full bg-sky-300/30 animate-ping" />
                  <div className="absolute bottom-4 right-0 w-2 h-2 rounded-full bg-rose-450/30 animate-pulse" />
                </div>

                <div className="space-y-3">
                  <h3 className="font-serif text-lg tracking-[0.2em] text-[#e8e2d5] uppercase font-light animate-pulse">
                    Compiling Bespoke Formula
                  </h3>
                  <p className="font-mono text-[9.5px] tracking-[0.35em] text-amber-100/50 uppercase">
                    {generationPhaseText}
                  </p>
                </div>

                <div className="w-48 h-[1px] bg-stone-900 overflow-hidden relative">
                  <motion.div
                    initial={{ left: "-100%" }}
                    animate={{ left: "100%" }}
                    transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
                    className="absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-amber-200/50 to-transparent"
                  />
                </div>
              </motion.div>
            )}

            {/* B: Finished Formulation Reveal Section */}
            {finishedCustomScent && !isGenerating && (
              <motion.div
                key="reveal"
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="flex flex-col lg:flex-row gap-10 items-stretch"
              >
                {/* Visual Bottle Column */}
                <div className="w-full lg:w-5/12 flex flex-col justify-center items-center p-6 bg-[#0A0A0A] rounded-none border border-white/5 relative overflow-hidden min-h-[320px]">
                  {/* Core ambient liquid color aura based on returning config */}
                  <div
                    className="absolute inset-0 opacity-15 filter blur-3xl scale-75"
                    style={{ backgroundColor: finishedCustomScent.color || "#3d322b" }}
                  />

                  {/* Bottle Vector Render representing fluid reflection of custom blend */}
                  <div className="relative z-10 w-full flex flex-col items-center">
                    {/* Nozzle and stem */}
                    <div className="w-12 h-14 border-x border-white/5 bg-black flex flex-col items-center justify-center rounded-none">
                      <div className="w-6 h-10 rounded-none border border-white/10" style={{ backgroundColor: `${finishedCustomScent.color}44` }} />
                    </div>

                    {/* Bottle Vessel */}
                    <div className="w-[150px] h-[190px] border-2 border-white/10 rounded-none relative overflow-hidden bg-black flex flex-col justify-between p-4 items-center">
                      
                      {/* Fluid water-line */}
                      <div 
                        className="absolute bottom-0 inset-x-0 h-4/5 opacity-40 transition-all duration-1000 border-t border-[#faf8f5]/25"
                        style={{ backgroundColor: finishedCustomScent.color || "#8c725c" }}
                      />

                      {/* Label block */}
                      <div className="w-full bg-[#0A0A0A] border border-white/5 p-3 relative z-10 shadow-lg text-center mt-6">
                        <span className="block font-serif text-[11px] tracking-widest text-[#E5E5E5] uppercase leading-tight">
                          {finishedCustomScent.name}
                        </span>
                        <span className="block font-mono text-[6px] tracking-wider text-white/30 uppercase mt-1">
                          BESPOKE ATELIER Nº 909
                        </span>
                      </div>

                      {/* Code layout footer */}
                      <div className="relative z-10 font-mono text-[6px] text-white/40 flex justify-between w-full uppercase">
                        <span>LOT 0.1</span>
                        <span>100ML</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Scent Properties Specification */}
                <div className="w-full lg:w-7/12 flex flex-col justify-between space-y-6">
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="font-mono text-[8px] tracking-[0.25em] text-amber-500 uppercase bg-amber-600/10 px-2.5 py-1 border border-amber-600/30 rounded-none">
                        {finishedCustomScent.rarity}
                      </span>
                      <span className="font-mono text-[8px] tracking-widest text-white/40 uppercase">
                        INTENSITY: {finishedCustomScent.intensity}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <h4 className="font-serif text-3xl text-white tracking-wider uppercase font-light">
                        {finishedCustomScent.name}
                      </h4>
                      <p className="font-mono text-[9px] tracking-[0.15em] text-white/40 capitalize">
                        Archetype: <span className="text-white">{finishedCustomScent.archetype}</span>
                      </p>
                    </div>

                    <p className="font-sans text-xs text-white/60 leading-relaxed font-light">
                      {finishedCustomScent.description}
                    </p>

                    {/* Scent Accord mapping */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-4 border-t border-white/5 font-sans text-xs">
                      <div>
                        <p className="font-mono text-[8.5px] text-white/40 tracking-wider uppercase">Top Layer</p>
                        <ul className="text-[#E5E5E5] font-light mt-1.5 space-y-0.5 list-disc list-inside">
                          {finishedCustomScent.topNotes?.map((t, idx) => (
                             <li key={idx} className="truncate">{t}</li>
                          )) || <li>Ozone</li>}
                        </ul>
                      </div>
                      <div>
                        <p className="font-mono text-[8.5px] text-white/40 tracking-wider uppercase">Heart Core</p>
                        <ul className="text-[#E5E5E5] font-light mt-1.5 space-y-0.5 list-disc list-inside">
                          {finishedCustomScent.heartNotes?.map((h, idx) => (
                            <li key={idx} className="truncate">{h}</li>
                          )) || <li>Wood</li>}
                        </ul>
                      </div>
                      <div>
                        <p className="font-mono text-[8.5px] text-white/40 tracking-wider uppercase">Base Trail</p>
                        <ul className="text-[#E5E5E5] font-light mt-1.5 space-y-0.5 list-disc list-inside">
                          {finishedCustomScent.baseNotes?.map((b, idx) => (
                            <li key={idx} className="truncate">{b}</li>
                          )) || <li>Musk</li>}
                        </ul>
                      </div>
                    </div>

                    {/* API warning if working in fallback local mock */}
                    {finishedCustomScent.apiKeyMissing && (
                      <div className="flex items-start space-x-2.5 p-3 rounded-none bg-amber-500/5 border border-amber-500/20 text-white/50 text-[10px] leading-relaxed">
                        <AlertCircle className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                        <div>
                          <strong className="text-amber-500 font-medium font-mono">Demo Mode Active</strong> — 
                          Server-side Gemini AI matches on the fly once a <code className="font-mono text-bg bg-stone-900 rounded px-1 py-0.5 text-amber-500">GEMINI_API_KEY</code> is enabled in the <strong className="text-[#E5E5E5]">Settings &gt; Secrets</strong> panel of AI Studio. Enjoy this curated local blend in the meantime!
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t border-white/5">
                    <button
                      onClick={resetScents}
                      className="flex-1 bg-transparent hover:bg-white/5 border border-white/10 text-white/60 hover:text-white py-3.5 rounded-none text-xs tracking-widest font-mono uppercase transition-all flex items-center justify-center cursor-pointer"
                    >
                      <RefreshCw className="w-3.5 h-3.5 mr-2" />
                      Reformulate
                    </button>
                    <button
                      onClick={handleAcquireBespoke}
                      className={`flex-1 py-3.5 rounded-none text-xs tracking-widest font-mono uppercase transition-all flex items-center justify-center cursor-pointer border ${
                        addBespokeSuccess
                          ? "bg-emerald-650/15 border-emerald-500/30 text-emerald-400"
                          : "bg-white border-transparent text-black hover:bg-white/95"
                      }`}
                    >
                      {addBespokeSuccess ? "Aura Added To Cart" : "Acquire 100ml Selection (£395)"}
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* C: Interactive Step-By-Step consulting quiz process */}
            {!isGenerating && !finishedCustomScent && (
              <motion.div
                key="quiz"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex-grow flex flex-col justify-between"
              >
                {/* Quiz Step Header */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-[10px] font-mono text-white/40 uppercase tracking-[0.25em]">
                    <span>Consulting Session</span>
                    <span>Step {currentStepIdx + 1} of {STEPS.length}</span>
                  </div>
                  <h3 className="font-serif text-2xl text-white tracking-wider uppercase font-light">
                    {currentStepData.title}
                  </h3>
                  <p className="font-sans text-xs text-white/60 font-light tracking-wide">
                    {currentStepData.subtitle}
                  </p>
                </div>

                {/* Vertical Multiple Choice Option buttons */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 py-8">
                  {currentStepData.options.map((opt) => {
                    const isSelected = answers[currentStepData.id as keyof BespokeQuizAnswers] === opt.value;
                    return (
                      <button
                        key={opt.value}
                        onClick={() => selectOption(currentStepData.id, opt.value)}
                        className={`text-left p-5 rounded-none border transition-all cursor-pointer flex flex-col justify-between h-full ${
                          isSelected
                            ? "bg-amber-600/10 border-amber-500/30 text-white"
                            : "bg-[#0A0A0A] border-white/5 hover:bg-[#151515] hover:border-white/10 text-white/80 hover:text-white"
                        }`}
                      >
                        <div className="space-y-1">
                          <p className="font-serif text-[15px] tracking-wide font-light">{opt.label}</p>
                          <p className="font-sans text-[11px] text-white/40 leading-normal font-light">{opt.desc}</p>
                        </div>
                        <span className="font-mono text-[8px] tracking-widest text-white/20 block text-right mt-3">SELECT Option</span>
                      </button>
                    );
                  })}
                </div>

                {/* Bottom Wizard navigation footer */}
                <div className="pt-6 border-t border-white/5 flex items-center justify-between">
                  {/* Progress Line */}
                  <div className="flex items-center space-x-4 flex-grow max-w-xs md:max-w-md">
                    <div className="flex-grow h-[2px] bg-white/5 rounded-none relative">
                      <div
                        className="absolute inset-y-0 left-0 bg-amber-500/80 rounded-none transition-all duration-300"
                        style={{ width: `${((currentStepIdx + 1) / STEPS.length) * 100}%` }}
                      />
                    </div>
                    <span className="font-mono text-[8px] text-white/40 tracking-wider">
                      {Math.round(((currentStepIdx + 1) / STEPS.length) * 100)}%
                    </span>
                  </div>

                  {/* Nav Actions */}
                  <div className="flex items-center space-x-4 shrink-0">
                    {currentStepIdx > 0 && (
                      <button
                        onClick={handleBack}
                        className="border border-white/5 hover:border-white/20 p-3 rounded-none text-white/40 hover:text-white transition-colors focus:outline-none cursor-pointer bg-black/40"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" />
                      </button>
                    )}

                    {answeredCount === STEPS.length && isLastQuizStep ? (
                      <button
                        onClick={handleBespokeFormulate}
                        className="bg-white hover:bg-neutral-100 text-black px-6 py-3 rounded-none font-mono text-xs tracking-widest uppercase transition-all shadow-xl flex items-center cursor-pointer"
                      >
                        Compile Scent
                        <Sparkles className="w-3.5 h-3.5 ml-2 text-stone-700 hover:text-black animate-pulse" />
                      </button>
                    ) : (
                      <button
                        disabled={!answers[currentStepData.id as keyof BespokeQuizAnswers]}
                        onClick={() => {
                          if (currentStepIdx < STEPS.length - 1) {
                            setCurrentStepIdx(currentStepIdx + 1);
                          }
                        }}
                        className={`px-6 py-3 rounded-none font-mono text-xs tracking-widest uppercase transition-all flex items-center border ${
                          answers[currentStepData.id as keyof BespokeQuizAnswers]
                            ? "bg-white/10 border-white/10 text-white hover:bg-white/20 cursor-pointer"
                            : "bg-transparent border-white/5 text-white/20 cursor-not-allowed"
                        }`}
                      >
                        Advance
                        <ArrowRight className="w-3.5 h-3.5 ml-2" />
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

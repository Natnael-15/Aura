import { useState, useEffect } from "react";
import { ShoppingBag, Eye, HelpCircle, Menu, X, Landmark } from "lucide-react";

interface NavbarProps {
  onCartOpen: () => void;
  cartCount: number;
}

export default function Navbar({ onCartOpen, cartCount }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      setMobileMenuOpen(false);
    }
  };

  return (
    <header
      id="main-nav"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ease-in-out border-b ${
        isScrolled
          ? "bg-[#0b0a0a]/90 backdrop-blur-xl border-stone-800/60 py-4 py-3 shadow-2xl shadow-black/40"
          : "bg-transparent border-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Modernist Luxury Branding */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          id="nav-logo"
          className="text-left group cursor-pointer"
        >
          <span className="font-serif text-2xl tracking-[0.25em] text-[#e8e2d5] transition-colors duration-500 group-hover:text-amber-200">
            A U R A
          </span>
          <span className="block font-mono text-[9px] tracking-[0.55em] text-stone-500 uppercase">
            H A U T E • P A R F U M E R I E
          </span>
        </button>

        {/* Desktop Architecture Anchors */}
        <nav className="hidden md:flex items-center space-x-12">
          <button
            onClick={() => scrollToSection("collections")}
            id="nav-link-collections"
            className="font-sans text-xs tracking-[0.2em] uppercase text-stone-300 hover:text-[#e8e2d5] transition-colors cursor-pointer relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-amber-100/50 after:transition-all hover:after:w-full"
          >
            The Collection
          </button>
          <button
            onClick={() => scrollToSection("atelier")}
            id="nav-link-atelier"
            className="font-sans text-xs tracking-[0.2em] uppercase text-stone-300 hover:text-[#e8e2d5] transition-colors cursor-pointer relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-amber-100/50 after:transition-all hover:after:w-full"
          >
            Scent AI Atelier
          </button>
          <button
            onClick={() => scrollToSection("philosophie")}
            id="nav-link-philosophie"
            className="font-sans text-xs tracking-[0.2em] uppercase text-stone-300 hover:text-[#e8e2d5] transition-colors cursor-pointer relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-amber-100/50 after:transition-all hover:after:w-full"
          >
            Philosophy
          </button>
        </nav>

        {/* Interactive Actions Grid */}
        <div className="flex items-center space-x-6">
          <button
            onClick={onCartOpen}
            id="nav-cart-btn"
            className="relative flex items-center space-x-2 text-stone-300 hover:text-[#e8e2d5] transition-colors py-2 focus:outline-none cursor-pointer group"
          >
            <ShoppingBag className="w-4 h-4 transition-transform duration-300 group-hover:scale-110" />
            <span className="hidden sm:inline font-sans text-xs tracking-[0.15em] uppercase">Cart</span>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-2 bg-amber-500/80 text-black font-mono text-[9px] w-4.5 h-4.5 rounded-full flex items-center justify-center font-bold border border-black/25">
                {cartCount}
              </span>
            )}
          </button>

          {/* Hamburger (Mobile Toggle) */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            id="nav-mobile-hamburger"
            className="md:hidden text-stone-300 hover:text-[#e8e2d5] transition-colors p-1"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Slide */}
      {mobileMenuOpen && (
        <div
          id="nav-mobile-drawer"
          className="md:hidden absolute top-full left-0 right-0 bg-[#0a0909] border-b border-stone-800 flex flex-col items-center space-y-6 py-8 shadow-2xl backdrop-blur-xl"
        >
          <button
            onClick={() => scrollToSection("collections")}
            className="font-sans text-xs tracking-[0.2em] uppercase text-stone-300 hover:text-white"
          >
            The Collection
          </button>
          <button
            onClick={() => scrollToSection("atelier")}
            className="font-sans text-xs tracking-[0.2em] uppercase text-stone-400 hover:text-white"
          >
            Scent AI Atelier
          </button>
          <button
            onClick={() => scrollToSection("philosophie")}
            className="font-sans text-xs tracking-[0.2em] uppercase text-stone-400 hover:text-white"
          >
            Philosophy
          </button>
        </div>
      )}
    </header>
  );
}

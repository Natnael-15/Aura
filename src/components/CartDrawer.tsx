import { motion, AnimatePresence } from "motion/react";
import { X, Trash2, ArrowRight, ShoppingBag, Landmark, CreditCard, Sparkles, CheckCircle, RefreshCw } from "lucide-react";
import { useState } from "react";
import { CartItem } from "../types";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (idx: number, change: number) => void;
  onRemoveItem: (idx: number) => void;
  onClearCart: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart
}: CartDrawerProps) {
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [checkoutStatus, setCheckoutStatus] = useState("");
  const [successStatus, setSuccessStatus] = useState(false);

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shipping = subtotal > 500 ? 0 : 35; // Complimentary shipping flag
  const total = subtotal + shipping;

  const handleRunCheckout = () => {
    setIsCheckingOut(true);
    setCheckoutStatus("ACQUIRING PRIVATE BANK SECURE HANDSHAKE...");
    
    // Smooth transition simulation for luxury theatre
    setTimeout(() => {
      setCheckoutStatus("ALLOCATING SPECIAL ARCHIVE RESERVES...");
      setTimeout(() => {
        setCheckoutStatus("PRINTING CUSTOM SERIF LABELS...");
        setTimeout(() => {
          setIsCheckingOut(false);
          setSuccessStatus(true);
          onClearCart();
        }, 1500);
      }, 1500);
    }, 1500);
  };

  const handleCloseSuccess = () => {
    setSuccessStatus(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div id="cart-overlay-portal" className="fixed inset-0 z-50 overflow-hidden flex justify-end">
          {/* Acrylic tap-off shield */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/75 backdrop-blur-sm"
          />

          {/* Cart Drawer Canvas Board */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 220 }}
            className="relative w-full max-w-md h-full bg-[#0A0A0A] border-l border-white/5 shadow-2xl flex flex-col justify-between z-10 p-6 md:p-8"
          >
            {/* Header section */}
            <div className="flex justify-between items-center pb-6 border-b border-white/5">
              <div className="flex items-center space-x-3">
                <ShoppingBag className="w-4 h-4 text-white/40" />
                <h3 className="font-serif text-lg text-white tracking-wider uppercase font-light">
                  Your Atelier Bag
                </h3>
              </div>
              <button
                onClick={onClose}
                className="p-1 rounded-none text-white/40 hover:text-white hover:bg-white/5 transition-all focus:outline-none cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Middle Product lists */}
            <div className="flex-grow overflow-y-auto py-6 space-y-6">
              {cartItems.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center space-y-4 text-center">
                  <div className="p-4 rounded-none border border-dashed border-white/5 bg-black/40 text-white/30">
                    <ShoppingBag className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-serif text-sm tracking-widest text-white/80 uppercase font-light">Your Bag is Empty</h4>
                    <p className="font-sans text-[11px] text-white/40 font-light mt-1.5 max-w-xs leading-normal">
                      Explore our signature collection or access the Scent AI Atelier to formulate a bespoke matrix.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="space-y-6">
                  {cartItems.map((item, idx) => {
                    const isBespoke = item.fragrance.id.startsWith("bespoke-");
                    return (
                      <div
                        key={idx}
                        className="flex items-start space-x-4 pb-6 border-b border-white/5"
                      >
                        {/* Thumbnail image window */}
                        <div className="w-[70px] aspect-[4/5] bg-black relative rounded-none overflow-hidden shadow border border-white/10 flex items-center justify-center">
                          {isBespoke ? (
                            <div
                              className="absolute inset-0 opacity-40"
                              style={{ backgroundColor: item.fragrance.fluidColor }}
                            />
                          ) : (
                            <img
                              src={item.fragrance.imageSrc}
                              alt={item.fragrance.name}
                              referrerPolicy="no-referrer"
                              className="absolute inset-0 w-full h-full object-cover opacity-60"
                            />
                          )}
                          <span className="font-mono text-[7px] text-stone-500 uppercase relative z-10">
                            {isBespoke ? "AI BLEND" : "LOT"}
                          </span>
                        </div>

                        {/* Text and adjusters block */}
                        <div className="flex-grow space-y-2">
                          <div className="flex justify-between items-start">
                            <div>
                              <h4 className="font-serif text-sm text-white tracking-wide uppercase font-light truncate max-w-[180px]">
                                {item.fragrance.name}
                              </h4>
                              <p className="font-mono text-[9px] text-white/40 mt-0.5">
                                {isBespoke ? item.fragrance.editorialQuote : item.selectedVolume} • {item.fragrance.concentration}
                              </p>
                            </div>
                            <span className="font-mono text-xs text-white">
                              £{item.price * item.quantity}
                            </span>
                          </div>

                          <div className="flex justify-between items-end">
                            {/* Quantity Incrementor */}
                            <div className="flex items-center space-x-1.5 p-0.5 border border-white/5 bg-black rounded-none">
                              <button
                                onClick={() => onUpdateQuantity(idx, -1)}
                                className="w-5 h-5 text-white/40 hover:text-white text-xs font-mono transition-colors flex items-center justify-center cursor-pointer"
                              >
                                -
                              </button>
                              <span className="font-mono text-[10px] px-2 text-white">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => onUpdateQuantity(idx, 1)}
                                className="w-5 h-5 text-white/40 hover:text-white text-xs font-mono transition-colors flex items-center justify-center cursor-pointer"
                              >
                                +
                              </button>
                            </div>

                            {/* Trash action button */}
                            <button
                              onClick={() => onRemoveItem(idx)}
                              className="text-white/40 hover:text-white p-1.5 bg-[#111111] hover:bg-[#1A1A1A] rounded-none border border-white/5 transition-colors focus:outline-none cursor-pointer"
                              title="Purge item"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Bottom Checkout module */}
            {cartItems.length > 0 && (
              <div className="pt-6 border-t border-white/5 space-y-5 bg-[#0A0A0A]">
                {/* Cost balance details layout */}
                <div className="space-y-2 text-xs font-mono">
                  <div className="flex justify-between text-white/40">
                    <span>Lot Value Total</span>
                    <span>£{subtotal}</span>
                  </div>
                  <div className="flex justify-between text-white/40">
                    <span>Atelier Hand-Shipping</span>
                    <span>{shipping === 0 ? "Complimentary" : `£${shipping}`}</span>
                  </div>
                  <div className="flex justify-between text-white pt-2 border-t border-white/5 font-medium">
                    <span className="font-serif uppercase text-sm tracking-wider">Acquisition Price</span>
                    <span className="text-sm">£{total}</span>
                  </div>
                </div>

                {/* Shipping complimentary prompt */}
                {shipping > 0 && (
                  <p className="font-sans text-[10px] text-amber-500/65 leading-relaxed text-center">
                    Add another <span className="text-amber-500">£{500 - subtotal}</span> for complimentary private-courier express handling.
                  </p>
                )}

                {/* Primary CTA Check out button */}
                <button
                  onClick={handleRunCheckout}
                  className="w-full bg-white hover:bg-neutral-100 text-black py-4 rounded-none font-mono text-xs tracking-widest uppercase transition-all flex items-center justify-center cursor-pointer shadow-xl"
                >
                  Confirm Signature Lot
                  <ArrowRight className="w-3.5 h-3.5 ml-2" />
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}

      {/* D: Loading Checkout Modal */}
      {isCheckingOut && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/95 backdrop-blur-md select-none">
          <div className="text-center space-y-6 max-w-sm">
            <RefreshCw className="w-10 h-10 text-amber-200/50 animate-spin mx-auto" />
            <div className="space-y-2">
              <h4 className="font-serif text-sm tracking-[0.25em] text-[#e8e2d5] uppercase">
                Acquisition Ritual In Progress
              </h4>
              <p className="font-mono text-[9px] tracking-widest text-[#e8e2d5]/40 uppercase animate-pulse">
                {checkoutStatus}
              </p>
            </div>
            <div className="w-40 h-[1px] bg-stone-900 overflow-hidden relative mx-auto">
              <motion.div
                initial={{ left: "-100%" }}
                animate={{ left: "100%" }}
                transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                className="absolute inset-y-0 w-1/2 bg-amber-200/50"
              />
            </div>
          </div>
        </div>
      )}

      {/* E: Verification Success Modal */}
      {successStatus && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/95 backdrop-blur-md select-none">
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-center p-8 md:p-12 border border-white/10 bg-[#0A0A0A] rounded-none max-w-md shadow-2xl relative"
          >
            <div className="w-16 h-16 rounded-none bg-emerald-600/10 flex items-center justify-center mx-auto mb-6 border border-emerald-500/20">
              <CheckCircle className="w-8 h-8 text-emerald-400" />
            </div>

            <div className="space-y-4">
              <span className="font-mono text-[8px] tracking-[0.4em] text-amber-500 uppercase">
                Acquisition Recorded
              </span>
              <h4 className="font-serif text-2xl text-white tracking-wider uppercase font-light">
                Lot Allocation Confirmed
              </h4>
              <div className="w-8 h-[1px] bg-white/5 mx-auto" />
              <p className="font-sans text-xs text-white/60 leading-relaxed font-light">
                Your luxury signature selections have been processed successfully. Our atelier is drawing and vacuum-sealing your raw botanicals right now. Check your credentials inbox for private batch tracking parameters.
              </p>
            </div>

            <button
              onClick={handleCloseSuccess}
              className="mt-8 w-full bg-white hover:bg-neutral-100 text-black py-3.5 rounded-none font-mono text-xs tracking-widest uppercase transition-all cursor-pointer"
            >
              Conclude Ritual
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

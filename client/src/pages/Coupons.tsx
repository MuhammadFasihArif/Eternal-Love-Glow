import { useCoupons, useRedeemCoupon } from "@/hooks/use-love-data";
import { motion } from "framer-motion";
import { Loader2, Ticket, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import confetti from "canvas-confetti";
import type { Coupon } from "@shared/schema";

export default function Coupons() {
  const { data: coupons, isLoading } = useCoupons();
  const { mutate: redeem, isPending } = useRedeemCoupon();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-10 h-10 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen p-6 pt-20 pb-28">
      <div className="text-center mb-10 space-y-2">
        <h1 className="text-3xl font-serif">Love Coupons</h1>
        <p className="text-muted-foreground">Redeem these whenever you wish</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {coupons?.map((coupon, index) => (
          <CouponCard 
            key={coupon.id} 
            coupon={coupon} 
            index={index} 
            onRedeem={() => redeem(coupon.id)}
            isPending={isPending}
          />
        ))}
      </div>
    </div>
  );
}

function CouponCard({ 
  coupon, 
  index, 
  onRedeem,
  isPending 
}: { 
  coupon: Coupon; 
  index: number; 
  onRedeem: () => void;
  isPending: boolean;
}) {
  const handleRedeem = () => {
    if (coupon.isRedeemed) return;
    
    // Trigger confetti
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#FFD1DC', '#E34234', '#FFF']
    });

    onRedeem();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className={cn(
        "relative group overflow-hidden rounded-xl border-2 transition-all duration-300",
        coupon.isRedeemed 
          ? "bg-muted border-dashed border-muted-foreground/30 opacity-70 grayscale" 
          : "bg-white border-primary/20 shadow-lg hover:shadow-xl hover:-translate-y-1 hover:border-primary/40"
      )}
    >
      {/* Visual Ticket Stub Effect - Left */}
      <div className="absolute left-[-10px] top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-background border-r border-inherit z-10" />
      
      {/* Visual Ticket Stub Effect - Right */}
      <div className="absolute right-[-10px] top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-background border-l border-inherit z-10" />
      
      <div className="p-6 flex items-start gap-4">
        <div className={cn(
          "w-12 h-12 rounded-full flex items-center justify-center text-2xl shadow-inner",
          coupon.isRedeemed ? "bg-muted-foreground/10" : "bg-primary/10"
        )}>
          {coupon.emoji}
        </div>
        
        <div className="flex-1">
          <h3 className={cn("text-xl font-bold mb-1", coupon.isRedeemed && "line-through")}>
            {coupon.title}
          </h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {coupon.description}
          </p>
        </div>
      </div>

      <div className="px-6 pb-6 pt-2">
        <button
          onClick={handleRedeem}
          disabled={coupon.isRedeemed || isPending}
          className={cn(
            "w-full py-3 rounded-lg font-semibold text-sm transition-all flex items-center justify-center gap-2",
            coupon.isRedeemed
              ? "bg-muted-foreground/10 text-muted-foreground cursor-not-allowed"
              : "bg-primary text-primary-foreground hover:bg-primary/90 shadow-md shadow-primary/20"
          )}
        >
          {coupon.isRedeemed ? (
            <>
              <Check className="w-4 h-4" /> Redeemed
            </>
          ) : (
            <>
              <Ticket className="w-4 h-4" /> Redeem Coupon
            </>
          )}
        </button>
      </div>
      
      {coupon.isRedeemed && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="border-4 border-red-500/30 text-red-500/30 font-black text-4xl uppercase px-8 py-2 -rotate-12 rounded-lg tracking-widest">
            Used
          </div>
        </div>
      )}
    </motion.div>
  );
}

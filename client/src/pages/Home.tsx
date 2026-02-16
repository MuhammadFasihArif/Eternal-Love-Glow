import { motion } from "framer-motion";
import { Link } from "wouter";
import { Heart, Camera, Gift, Wind, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const item = {
  hidden: { y: 20, opacity: 0 },
  show: { y: 0, opacity: 1 }
};

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 pb-24 relative overflow-hidden">
      
      {/* Decorative background elements */}
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-red-200/20 rounded-full blur-3xl pointer-events-none" />

      <motion.div 
        variants={container}
        initial="hidden"
        animate="show"
        className="w-full max-w-md space-y-8 relative z-10 text-center"
      >
        <motion.div variants={item} className="space-y-2">
          <div className="flex justify-center mb-6">
            <motion.div
              animate={{ 
                scale: [1, 1.1, 1],
              }}
              transition={{ 
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="relative"
            >
              <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full" />
              <Heart className="w-24 h-24 text-primary fill-primary relative z-10 drop-shadow-lg" />
            </motion.div>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-serif text-foreground leading-tight">
            For My Beloved <br/> 
            <span className="text-primary italic">Fiance</span>
          </h1>
          <p className="text-muted-foreground text-lg font-light mt-4">
            Just chillax janam, I got you ❤️
          </p>
        </motion.div>

        <motion.div variants={item} className="grid grid-cols-2 gap-4">
          <Link href="/reasons">
            <div className="glass-card p-6 rounded-2xl flex flex-col items-center gap-3 cursor-pointer group h-full">
              <div className="p-3 bg-red-100 rounded-full text-red-500 group-hover:scale-110 transition-transform">
                <Heart className="w-6 h-6 fill-current" />
              </div>
              <span className="font-semibold text-sm">Reasons Why</span>
            </div>
          </Link>
          
          <Link href="/memories">
            <div className="glass-card p-6 rounded-2xl flex flex-col items-center gap-3 cursor-pointer group h-full">
              <div className="p-3 bg-blue-100 rounded-full text-blue-500 group-hover:scale-110 transition-transform">
                <Camera className="w-6 h-6" />
              </div>
              <span className="font-semibold text-sm">Our Memories</span>
            </div>
          </Link>

          <Link href="/coupons">
            <div className="glass-card p-6 rounded-2xl flex flex-col items-center gap-3 cursor-pointer group h-full">
              <div className="p-3 bg-amber-100 rounded-full text-amber-500 group-hover:scale-110 transition-transform">
                <Gift className="w-6 h-6" />
              </div>
              <span className="font-semibold text-sm">Love Coupons</span>
            </div>
          </Link>

          <Link href="/chill">
            <div className="glass-card p-6 rounded-2xl flex flex-col items-center gap-3 cursor-pointer group h-full">
              <div className="p-3 bg-teal-100 rounded-full text-teal-500 group-hover:scale-110 transition-transform">
                <Wind className="w-6 h-6" />
              </div>
              <span className="font-semibold text-sm">Chill Zone</span>
            </div>
          </Link>
        </motion.div>

        <motion.div variants={item} className="pt-8">
          <Link href="/reasons">
            <Button size="lg" className="w-full rounded-full text-lg h-14 shadow-xl shadow-primary/20 hover:shadow-primary/40 transition-all">
              Start the Journey <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </motion.div>
      </motion.div>
    </div>
  );
}

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Heart } from "lucide-react";

interface FloatingHeart {
  id: number;
  x: number;
  scale: number;
  duration: number;
  delay: number;
}

export function FloatingHearts() {
  const [hearts, setHearts] = useState<FloatingHeart[]>([]);

  useEffect(() => {
    // Generate static random hearts on mount
    const newHearts = Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100, // percentage
      scale: 0.5 + Math.random() * 0.5,
      duration: 10 + Math.random() * 20,
      delay: Math.random() * 10,
    }));
    setHearts(newHearts);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          initial={{ y: "110vh", x: `${heart.x}vw`, opacity: 0 }}
          animate={{
            y: "-10vh",
            opacity: [0, 0.4, 0],
          }}
          transition={{
            duration: heart.duration,
            repeat: Infinity,
            delay: heart.delay,
            ease: "linear",
          }}
          style={{ position: "absolute" }}
        >
          <Heart 
            className="text-primary/20 fill-primary/10" 
            style={{ 
              width: `${heart.scale * 40}px`, 
              height: `${heart.scale * 40}px` 
            }} 
          />
        </motion.div>
      ))}
    </div>
  );
}

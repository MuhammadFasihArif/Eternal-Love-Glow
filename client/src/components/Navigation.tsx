import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { Heart, Gift, Camera, Wind, Home } from "lucide-react";
import { motion } from "framer-motion";

export function Navigation() {
  const [location] = useLocation();

  const links = [
    { href: "/", label: "Home", icon: Home },
    { href: "/reasons", label: "Reasons", icon: Heart },
    { href: "/memories", label: "Memories", icon: Camera },
    { href: "/coupons", label: "Coupons", icon: Gift },
    { href: "/chill", label: "Chill", icon: Wind },
  ];

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-full max-w-md px-4">
      <nav className="glass rounded-full px-2 py-2 flex items-center justify-between shadow-2xl shadow-primary/20">
        {links.map((link) => {
          const isActive = location === link.href;
          const Icon = link.icon;
          
          return (
            <Link key={link.href} href={link.href}>
              <button
                className={cn(
                  "relative flex flex-col items-center justify-center w-12 h-12 rounded-full transition-all duration-300",
                  isActive ? "text-primary-foreground" : "text-muted-foreground hover:text-primary"
                )}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-primary rounded-full"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <Icon className={cn("relative z-10 w-5 h-5", isActive && "stroke-[2.5px]")} />
              </button>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}

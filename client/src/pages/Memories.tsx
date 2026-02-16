import { useMemories } from "@/hooks/use-love-data";
import { motion } from "framer-motion";
import { Loader2, Calendar } from "lucide-react";
import { useState } from "react";
import { MemoryDialog } from "@/components/MemoryDialog";
import type { Memory } from "@shared/schema";

export default function Memories() {
  const { data: memories, isLoading } = useMemories();
  const [selectedMemory, setSelectedMemory] = useState<Memory | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  const handleMemoryClick = (memory: Memory) => {
    setSelectedMemory(memory);
    setDialogOpen(true);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-10 h-10 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen p-6 pt-20 pb-28 relative">
      <div className="text-center mb-12 space-y-2">
        <h1 className="text-3xl font-serif">Our Journey</h1>
        <p className="text-muted-foreground">Every moment with you is a treasure</p>
      </div>

      <div className="max-w-2xl mx-auto relative px-4">
        {/* Timeline Line */}
        <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/0 via-primary/30 to-primary/0 md:-translate-x-1/2" />

        <div className="space-y-12">
          {memories?.map((memory, index) => (
            <MemoryCard
              key={memory.id}
              memory={memory}
              index={index}
              onClick={() => handleMemoryClick(memory)}
            />
          ))}

          {!memories?.length && (
            <div className="text-center py-12 glass-card rounded-xl">
              <p className="text-muted-foreground">No memories recorded yet.</p>
            </div>
          )}
        </div>
      </div>

      <MemoryDialog
        memory={selectedMemory}
        open={dialogOpen}
        onOpenChange={setDialogOpen}
      />
    </div>
  );
}

function MemoryCard({ memory, index, onClick }: { memory: any; index: number; onClick: () => void }) {
  const isEven = index % 2 === 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={`relative flex flex-col md:flex-row gap-8 md:gap-0 items-center md:items-stretch cursor-pointer ${isEven ? "md:flex-row-reverse" : ""
        }`}
      onClick={onClick}
    >
      {/* Date Marker */}
      <div className="absolute left-8 md:left-1/2 top-0 md:-translate-x-1/2 z-10 flex items-center justify-center">
        <div className="w-8 h-8 rounded-full bg-background border-2 border-primary shadow-[0_0_10px_rgba(255,105,180,0.5)] flex items-center justify-center">
          <div className="w-2 h-2 rounded-full bg-primary" />
        </div>
      </div>

      {/* Content */}
      <div className={`w-full md:w-1/2 pl-16 md:pl-0 ${isEven ? "md:pr-12" : "md:pl-12"}`}>
        <div
          onClick={onClick}
          className="glass-card rounded-2xl overflow-hidden group hover:shadow-2xl transition-all duration-300 cursor-pointer hover:scale-[1.02]"
        >
          {memory.imageUrl ? (
            <div className="aspect-video relative overflow-hidden">
              <img
                src={memory.imageUrl}
                alt={memory.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-60" />
            </div>
          ) : (
            <div className="aspect-[2/1] bg-gradient-to-br from-pink-100 to-red-50 flex items-center justify-center">
              <Calendar className="w-12 h-12 text-primary/30" />
            </div>
          )}

          <div className="p-6 relative">
            <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold mb-3">
              {memory.date}
            </span>
            <h3 className="text-xl font-bold font-serif mb-2">{memory.title}</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              {memory.description}
            </p>
          </div>
        </div>
      </div>

      {/* Spacer for the other side */}
      <div className="hidden md:block w-1/2" />
    </motion.div>
  );
}

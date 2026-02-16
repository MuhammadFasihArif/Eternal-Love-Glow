import { motion, AnimatePresence } from "framer-motion";
import { useLoveNotes, useCreateLoveNote } from "@/hooks/use-love-data";
import { useState } from "react";
import { Heart, Plus, Loader2, Shuffle } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertLoveNoteSchema } from "@shared/schema";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";

export default function Reasons() {
  const { data: notes, isLoading } = useLoveNotes();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const nextNote = () => {
    if (!notes) return;
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % notes.length);
  };

  const prevNote = () => {
    if (!notes) return;
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + notes.length) % notes.length);
  };

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.5,
      rotate: direction > 0 ? 20 : -20,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1,
      rotate: 0,
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.5,
      rotate: direction < 0 ? 20 : -20,
    }),
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-10 h-10 animate-spin text-primary" />
      </div>
    );
  }

  const currentNote = notes && notes.length > 0 ? notes[currentIndex] : null;

  return (
    <div className="min-h-screen flex flex-col items-center p-6 pt-20 pb-28 relative overflow-hidden">
      <div className="text-center mb-8 space-y-2 z-10">
        <h1 className="text-3xl font-serif">Reasons I Love You</h1>
        <p className="text-muted-foreground">Swipe or tap to see why you're my everything</p>
      </div>

      <div className="flex-1 w-full max-w-md flex items-center justify-center relative min-h-[400px]">
        <AnimatePresence initial={false} custom={direction}>
          {currentNote ? (
            <motion.div
              key={currentIndex}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: "spring", stiffness: 300, damping: 30 },
                opacity: { duration: 0.2 },
              }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={1}
              onDragEnd={(_, { offset, velocity }) => {
                const swipe = Math.abs(offset.x) * velocity.x;
                if (swipe < -10000) nextNote();
                else if (swipe > 10000) prevNote();
              }}
              className="absolute w-full"
            >
              <div className="glass-card aspect-[3/4] rounded-3xl p-8 flex flex-col items-center justify-center text-center shadow-2xl relative overflow-hidden group">
                {/* Decorative quotes */}
                <span className="absolute top-6 left-6 text-6xl font-serif text-primary/10 select-none">"</span>
                <span className="absolute bottom-6 right-6 text-6xl font-serif text-primary/10 rotate-180 select-none">"</span>
                
                <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

                <div className="flex-1 flex flex-col items-center justify-center gap-6">
                  <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center">
                    <Heart className="w-8 h-8 text-primary fill-primary" />
                  </div>
                  
                  <p className="text-2xl md:text-3xl font-handwriting leading-relaxed text-foreground">
                    {currentNote.content}
                  </p>
                </div>

                <div className="mt-8 text-sm text-muted-foreground font-medium uppercase tracking-widest">
                  Reason #{currentIndex + 1}
                </div>
              </div>
            </motion.div>
          ) : (
            <div className="text-center p-8 glass-card rounded-2xl">
              <p className="text-lg text-muted-foreground">No notes found yet. Be the first to add one!</p>
            </div>
          )}
        </AnimatePresence>
      </div>

      <div className="mt-8 flex items-center gap-4 z-10">
        <Button 
          variant="outline" 
          size="icon" 
          onClick={prevNote}
          className="rounded-full h-12 w-12 border-2"
        >
          ←
        </Button>
        
        <AddNoteDialog />
        
        <Button 
          variant="outline" 
          size="icon" 
          onClick={nextNote}
          className="rounded-full h-12 w-12 border-2 bg-primary/5 hover:bg-primary/10 border-primary/20"
        >
          →
        </Button>
      </div>
    </div>
  );
}

function AddNoteDialog() {
  const [open, setOpen] = useState(false);
  const { mutate, isPending } = useCreateLoveNote();
  
  const form = useForm<z.infer<typeof insertLoveNoteSchema>>({
    resolver: zodResolver(insertLoveNoteSchema),
    defaultValues: {
      content: "",
      category: "general"
    }
  });

  const onSubmit = (data: z.infer<typeof insertLoveNoteSchema>) => {
    mutate(data, {
      onSuccess: () => {
        setOpen(false);
        form.reset();
      }
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="lg" className="rounded-full px-8 shadow-lg shadow-primary/25 hover:shadow-xl hover:-translate-y-1 transition-all">
          <Plus className="mr-2 h-4 w-4" /> Add Note
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Add a Reason</DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="content"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <Textarea 
                      placeholder="I love it when you..." 
                      className="min-h-[120px] resize-none text-lg font-handwriting"
                      {...field} 
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full" disabled={isPending}>
              {isPending ? <Loader2 className="animate-spin mr-2" /> : "Send Love Note"}
            </Button>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}

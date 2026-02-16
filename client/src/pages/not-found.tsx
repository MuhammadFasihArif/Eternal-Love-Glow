import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { HeartCrack } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center p-6 bg-background text-foreground text-center">
      <div className="mb-6 animate-pulse">
        <HeartCrack className="w-24 h-24 text-muted-foreground/50" />
      </div>
      <h1 className="text-4xl font-serif font-bold mb-4">404</h1>
      <p className="text-lg text-muted-foreground mb-8">
        Oops! Looks like this page got lost in our love story.
      </p>
      <Link href="/">
        <Button size="lg" className="rounded-full">
          Return Home
        </Button>
      </Link>
    </div>
  );
}

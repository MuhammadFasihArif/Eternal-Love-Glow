import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Navigation } from "@/components/Navigation";
import { FloatingHearts } from "@/components/FloatingHearts";

import Home from "@/pages/Home";
import Reasons from "@/pages/Reasons";
import Memories from "@/pages/Memories";
import Coupons from "@/pages/Coupons";
import Chill from "@/pages/Chill";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/reasons" component={Reasons} />
      <Route path="/memories" component={Memories} />
      <Route path="/coupons" component={Coupons} />
      <Route path="/chill" component={Chill} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="min-h-screen bg-background text-foreground font-sans selection:bg-pink-200">
          <FloatingHearts />
          <Router />
          <Navigation />
          <Toaster />
        </div>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;

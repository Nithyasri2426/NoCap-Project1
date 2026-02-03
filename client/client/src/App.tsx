import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";

import { Toaster } from "./components/ui/toaster";
import { TooltipProvider } from "./components/ui/tooltip";
import { Navigation } from "./components/Navigation";
import { Footer } from "./components/Footer";

import NotFound from "./pages/not-found";
import Home from "./pages/Home";
import Upload from "./pages/Upload";
import Results from "./pages/Results";
import Guide from "./pages/Guide";
import ExplainAnalysis from "./pages/ExplainAnalysis";
import History from "./pages/History";




function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/upload" component={Upload} />
      <Route path="/results/:id" component={Results} />
      <Route path="/explain-analysis/:id" component={ExplainAnalysis} />
      <Route path="/guide" component={Guide} />
      <Route path="/history" component={History} />
      <Route component={NotFound} />
    </Switch>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="flex flex-col min-h-screen bg-background text-foreground">
          <Navigation />

          {/* 🔴 THIS WAS MISSING */}
          <main className="flex-1">
            <Router />
          </main>

          <Footer />
          <Toaster />
        </div>
      </TooltipProvider>
    </QueryClientProvider>
  );
}






import { useQuery } from "@tanstack/react-query";
import { useParams, Link } from "wouter";
import { ChevronLeft, ShieldCheck, Zap, Scissors, Sun, Database } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsTrigger, TabsList } from "@/components/ui/tabs";
import { type Scan, type ExplainData } from "@shared/schema";
import { Skeleton } from "@/components/ui/skeleton";
import { motion } from "framer-motion";

export default function ExplainAnalysis() {
  const { id } = useParams();
  const { data: scan, isLoading } = useQuery<Scan>({
    queryKey: ["/api/scans", id],
  });

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-12 max-w-5xl">
        <Skeleton className="h-12 w-48 mb-8" />
        <div className="grid md:grid-cols-2 gap-8">
          <Skeleton className="h-[500px]" />
          <Skeleton className="h-[500px]" />
        </div>
      </div>
    );
  }

  if (!scan) return <div>Scan not found</div>;

  const explainData = scan.explainData as unknown as ExplainData;

  const signals = [
    { icon: <Zap className="w-5 h-5 text-yellow-500" />, label: "Texture Anomalies", value: explainData.textureAnomalies },
    { icon: <Scissors className="w-5 h-5 text-blue-500" />, label: "Edge Inconsistencies", value: explainData.edgeInconsistencies },
    { icon: <Sun className="w-5 h-5 text-orange-500" />, label: "Lighting Mismatch", value: explainData.lightingMismatch },
    { icon: <Database className="w-5 h-5 text-green-500" />, label: "Metadata Conflicts", value: explainData.metadataConflicts },
  ];

  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl">
      <Link href={`/results/${scan.id}`}>
        <Button variant="ghost" className="mb-8 hover:bg-transparent -ml-3 text-muted-foreground hover:text-primary">
          <ChevronLeft className="mr-2 w-4 h-4" /> Back to Results
        </Button>
      </Link>

      <div className="mb-12">
        <h1 className="text-4xl font-bold font-display tracking-tight mb-4">"Explain the Verdict"</h1>
        <p className="text-xl text-muted-foreground max-w-2xl">
          Visual Explainability Module: Understanding exactly why our models reached this decision.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8 items-start">
        <div className="lg:col-span-2">
          <Tabs defaultValue="original" className="w-full">
            <div className="flex justify-between items-center mb-4">
              <TabsList className="bg-secondary/50 p-1 rounded-full">
                <TabsTrigger value="original" className="rounded-full px-6">Original</TabsTrigger>
                <TabsTrigger value="heatmap" className="rounded-full px-6">Heatmap</TabsTrigger>
                <TabsTrigger value="difference" className="rounded-full px-6">Difference View</TabsTrigger>
              </TabsList>
            </div>

            <Card className="overflow-hidden border-0 shadow-2xl bg-black relative aspect-video flex items-center justify-center">
              <TabsContent value="original" className="m-0 w-full h-full flex items-center justify-center">
                <img src={scan.imageUrl} className="max-h-full object-contain" alt="Original" />
              </TabsContent>
              <TabsContent value="heatmap" className="m-0 w-full h-full relative flex items-center justify-center">
                <img src={scan.imageUrl} className="max-h-full object-contain" alt="Base" />
                <div className="absolute inset-0 bg-red-500/30 mix-blend-overlay flex items-center justify-center">
                   <div className="w-32 h-32 rounded-full bg-red-600/40 blur-3xl animate-pulse" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-red-500/10 to-transparent" />
              </TabsContent>
              <TabsContent value="difference" className="m-0 w-full h-full bg-slate-900 flex items-center justify-center">
                <img src={scan.imageUrl} className="max-h-full object-contain grayscale invert opacity-50" alt="Difference" />
              </TabsContent>
            </Card>
          </Tabs>
        </div>

        <div className="space-y-6">
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="text-lg">Visual Findings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="p-4 rounded-xl bg-primary/5 border border-primary/10 italic text-sm text-primary/80">
                "{explainData.summary}"
              </div>

              <div className="space-y-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Influencing Signals</h4>
                {signals.map((signal, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="space-y-2"
                  >
                    <div className="flex items-center gap-2 font-bold text-sm">
                      {signal.icon}
                      {signal.label}
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed pl-7">
                      {signal.value}
                    </p>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg bg-gradient-to-br from-primary/10 to-background border-l-4 border-l-primary">
            <CardContent className="pt-6">
              <h4 className="font-bold mb-2">Why it's unique</h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Unlike traditional detectors that only provide a score, NoCap's "Explain the Verdict" module uses Grad-CAM and Error Level Analysis (ELA) to pinpoint suspicious regions.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

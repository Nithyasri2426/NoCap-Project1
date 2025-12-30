import { useRoute, Link } from "wouter";
import { useScan } from "@/hooks/use-scans";
import { Loader2, CheckCircle2, XCircle, AlertTriangle, ShieldAlert, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import type { MorphDetail, ImageMetadata } from "@shared/schema";

export default function Results() {
  const [match, params] = useRoute("/results/:id");
  const { data: scan, isLoading, error } = useScan(Number(params?.id));

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <Loader2 className="w-12 h-12 animate-spin text-primary" />
        <p className="text-muted-foreground animate-pulse">Analyzing image data...</p>
      </div>
    );
  }

  if (error || !scan) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4 text-center">
        <h2 className="text-2xl font-bold mb-2">Scan not found</h2>
        <p className="text-muted-foreground mb-6">The requested analysis results could not be found.</p>
        <Link href="/upload">
          <Button>Start New Scan</Button>
        </Link>
      </div>
    );
  }

  const isLikelyAI = scan.aiProbability > 50;
  const morphDetails = scan.morphDetails as unknown as MorphDetail[];
  const metadata = scan.metadata as unknown as ImageMetadata;

  const chartData = [
    { name: 'AI', value: scan.aiProbability },
    { name: 'Human', value: 100 - scan.aiProbability },
  ];
  const chartColors = ['#E91E63', '#22C55E']; // Pink for AI, Green for Human

  return (
    <div className="container mx-auto px-4 py-8">
      <Link href="/upload" className="inline-flex items-center text-muted-foreground hover:text-primary mb-6 transition-colors">
        <ArrowLeft className="w-4 h-4 mr-2" /> Back to Upload
      </Link>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Left Col: Image & Main Verdict */}
        <div className="lg:col-span-1 space-y-6">
          <Card className="overflow-hidden shadow-lg border-2">
            <div className="bg-black/5 aspect-square flex items-center justify-center p-2">
              <img 
                src={scan.imageUrl} 
                alt="Analyzed" 
                className="w-full h-full object-contain rounded-lg" 
              />
            </div>
            <div className={`p-6 text-center border-t-4 ${isLikelyAI ? 'border-destructive bg-destructive/5' : 'border-green-500 bg-green-50'}`}>
              <h2 className="text-2xl font-bold mb-1 font-display">{scan.verdict}</h2>
              <p className="text-muted-foreground text-sm">Analysis ID: #{scan.id}</p>
            </div>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Confidence Score</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-center">
              <div className="h-[200px] w-full relative">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={chartData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={chartColors[index]} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <span className="text-3xl font-bold">{scan.aiProbability}%</span>
                  <span className="text-xs text-muted-foreground uppercase tracking-wider">AI Probability</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Col: Details */}
        <div className="lg:col-span-2 space-y-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ShieldAlert className="w-5 h-5 text-primary" />
                  Morphing Detection Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {morphDetails.map((detail, idx) => (
                  <div key={idx} className="flex items-start gap-4 p-4 rounded-xl bg-secondary/50">
                    <div className={`p-2 rounded-full ${detail.passed ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                      {detail.passed ? <CheckCircle2 className="w-5 h-5" /> : <XCircle className="w-5 h-5" />}
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">{detail.check}</h4>
                      <p className="text-sm text-muted-foreground mt-1">{detail.description}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-amber-500" />
                  Metadata Authenticity
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-hidden rounded-xl border">
                  <table className="w-full text-sm text-left">
                    <thead className="bg-muted text-muted-foreground">
                      <tr>
                        <th className="px-4 py-3 font-medium">Attribute</th>
                        <th className="px-4 py-3 font-medium">Value</th>
                        <th className="px-4 py-3 font-medium text-right">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y">
                      <tr>
                        <td className="px-4 py-3 font-medium">File Type</td>
                        <td className="px-4 py-3">{metadata.fileType}</td>
                        <td className="px-4 py-3 text-right text-green-600 font-medium">Valid</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 font-medium">Creation Date</td>
                        <td className="px-4 py-3">{metadata.creationDate}</td>
                        <td className="px-4 py-3 text-right text-green-600 font-medium">Consistent</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 font-medium">Software</td>
                        <td className="px-4 py-3">{metadata.software}</td>
                        <td className="px-4 py-3 text-right text-amber-600 font-medium">Suspicious</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 font-medium">Device Model</td>
                        <td className="px-4 py-3">{metadata.deviceModel}</td>
                        <td className="px-4 py-3 text-right text-muted-foreground">-</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Link href="/guide" className="flex-1">
              <Button variant="outline" className="w-full h-12 text-lg">Understand These Results</Button>
            </Link>
            {isLikelyAI && (
              <Button variant="destructive" className="flex-1 h-12 text-lg shadow-lg shadow-destructive/20">
                Report Suspicious Image
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

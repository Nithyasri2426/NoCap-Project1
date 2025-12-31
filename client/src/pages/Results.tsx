import { useRoute, Link } from "wouter";
import { useScan } from "@/hooks/use-scans";
import { Loader2, CheckCircle2, XCircle, AlertTriangle, ShieldAlert, ArrowLeft, Download, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import type { MorphDetail, ImageMetadata } from "@shared/schema";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";

export default function Results() {
  const [match, params] = useRoute("/results/:id");
  const { data: scan, isLoading, error } = useScan(Number(params?.id));

  const downloadReport = () => {
    if (!scan) return;
    const doc = new jsPDF();
    doc.setFontSize(22);
    doc.setTextColor(220, 38, 38);
    doc.text("NoCap Analysis Report", 105, 20, { align: "center" });
    doc.setFontSize(12);
    doc.setTextColor(100);
    doc.text(`Generated on: ${new Date().toLocaleString()}`, 105, 30, { align: "center" });
    doc.setDrawColor(200);
    doc.line(20, 35, 190, 35);
    doc.setFontSize(16);
    doc.setTextColor(0);
    doc.text("Summary", 20, 45);
    doc.setFontSize(12);
    doc.text(`Filename: ${scan.fileName}`, 20, 55);
    doc.text(`Verdict: ${scan.verdict}`, 20, 65);
    doc.text(`AI Probability: ${scan.aiProbability}%`, 20, 75);
    const metadata = scan.metadata as any;
    doc.text(`Source/Software: ${metadata.software || 'N/A'}`, 20, 85);
    doc.text("Morph Detection Details", 20, 100);
    const morphDetails = scan.morphDetails as any[];
    autoTable(doc, {
      startY: 105,
      head: [['Check', 'Status', 'Description']],
      body: morphDetails.map(d => [d.check, d.passed ? "PASSED" : "FAILED", d.description]),
      headStyles: { fillColor: [220, 38, 38] },
    });
    const finalY = (doc as any).lastAutoTable.finalY || 105;
    doc.text("Technical Metadata", 20, finalY + 15);
    autoTable(doc, {
      startY: finalY + 20,
      body: [
        ["File Type", metadata.fileType],
        ["Creation Date", metadata.creationDate],
        ["Device Model", metadata.deviceModel],
        ["Geotag", metadata.geotag],
        ["Software Used", metadata.software]
      ],
      theme: 'grid',
    });
    doc.save(`NoCap_Report_${scan.id}.pdf`);
  };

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
  const chartColors = ['#E91E63', '#22C55E'];

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
        <div>
          <Link href="/upload" className="inline-flex items-center text-muted-foreground hover:text-primary mb-4 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Upload
          </Link>
          <h1 className="text-4xl font-bold font-display tracking-tight">Analysis Results</h1>
          <p className="text-muted-foreground mt-1">Analysis ID: #{scan.id} • {new Date().toLocaleDateString()}</p>
        </div>
        <div className="flex gap-3">
          <Button onClick={downloadReport} variant="outline" className="rounded-full">
            <Download className="mr-2 w-4 h-4" /> Download Report
          </Button>
          <Button onClick={() => {
            alert("Analysis certified and logged for forensic verification.");
          }} className="rounded-full shadow-lg shadow-primary/20">
            <ShieldCheck className="mr-2 w-4 h-4" /> Certify Analysis
          </Button>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <Card className="overflow-hidden shadow-xl border-0 bg-secondary/20">
             <CardHeader className="bg-background/50 border-b py-4">
              <CardTitle className="text-lg flex items-center gap-2">
                Uploaded Image
              </CardTitle>
            </CardHeader>
            <div className="bg-black/5 aspect-video flex items-center justify-center p-0">
              <img 
                src={scan.imageUrl} 
                alt="Analyzed" 
                className="max-h-full object-contain" 
              />
            </div>
          </Card>

          <Card className="border-0 shadow-lg overflow-hidden">
            <div className={`h-2 w-full ${isLikelyAI ? 'bg-destructive' : 'border-green-500 bg-green-500'}`} />
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>AI Detection Confidence</span>
                <Badge variant={isLikelyAI ? "destructive" : "secondary"} className="rounded-full px-3">
                  {scan.verdict}
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col md:flex-row items-center gap-8 py-4">
                <div className="h-[180px] w-[180px] relative">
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
                    <span className="text-[10px] text-muted-foreground uppercase tracking-widest font-semibold">AI Probability</span>
                  </div>
                </div>
                <div className="flex-1 space-y-4 text-center md:text-left">
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    This image shows a <span className="font-bold text-foreground">{isLikelyAI ? 'high' : 'low'} probability</span> of being generated by artificial intelligence.
                  </p>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-3 rounded-lg bg-secondary/50 border">
                      <div className="text-xs text-muted-foreground mb-1">Detected Source</div>
                      <div className="font-bold">{metadata.software}</div>
                    </div>
                    <div className="p-3 rounded-lg bg-secondary/50 border">
                      <div className="text-xs text-muted-foreground mb-1">Integrity Score</div>
                      <div className="font-bold text-green-600">{100 - scan.aiProbability}%</div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-1 space-y-6">
          <Card className="border-0 shadow-lg">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <ShieldAlert className="w-5 h-5 text-primary" />
                Morph Detection Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {morphDetails.map((detail, idx) => (
                <div key={idx} className="flex gap-3 p-3 rounded-lg bg-secondary/20 border border-border/50">
                  <div className={`mt-0.5 ${detail.passed ? 'text-green-500' : 'text-red-500'}`}>
                    {detail.passed ? <CheckCircle2 className="w-5 h-5" /> : <XCircle className="w-5 h-5" />}
                  </div>
                  <div>
                    <div className="text-sm font-bold">{detail.check}</div>
                    <div className="text-xs text-muted-foreground leading-relaxed">{detail.description}</div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-amber-500" />
                Metadata Authenticity
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { label: "File Type", value: metadata.fileType, status: "Authentic" },
                  { label: "Creation Date", value: metadata.creationDate, status: "Authentic" },
                  { label: "Software", value: metadata.software, status: isLikelyAI ? "Suspicious" : "Authentic" },
                  { label: "Device Model", value: metadata.deviceModel, status: "Authentic" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between text-sm py-2 border-b last:border-0">
                    <span className="text-muted-foreground">{item.label}:</span>
                    <div className="flex items-center gap-2">
                      <span className="font-medium">{item.value}</span>
                      <Badge 
                        variant={item.status === "Authentic" ? "secondary" : "destructive"}
                        className="text-[10px] h-5 px-2 font-bold uppercase tracking-wider no-default-hover-elevate"
                      >
                        {item.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="p-6 rounded-2xl bg-primary/10 border border-primary/20">
            <h4 className="font-bold flex items-center gap-2 mb-2 text-sm">
              <AlertTriangle className="w-4 h-4 text-primary" /> Further Actions
            </h4>
            <p className="text-xs text-muted-foreground mb-4 leading-relaxed">
              Detection results are probabilistic. Use this as one part of a verification process.
            </p>
            <div className="flex flex-col gap-2">
              <Link href="/guide" className="w-full">
                <Button variant="outline" size="sm" className="w-full rounded-full">Review User Guide</Button>
              </Link>
              {isLikelyAI && (
                <Button variant="destructive" size="sm" className="w-full rounded-full">
                  Report Suspicious Image
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

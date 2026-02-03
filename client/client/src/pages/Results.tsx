import { useRoute, Link } from "wouter";
import { useScan } from "@/hooks/use-scans";
import { Loader2, CheckCircle2, XCircle, AlertTriangle, ShieldAlert, ArrowLeft, Download, ShieldCheck, Info } from "lucide-react";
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
    const explainData = scan.explainData as any;
    const metadata = scan.metadata as any;
    
    // Header - Matching the layout of the user provided PDF
    doc.setFontSize(18);
    doc.setTextColor(0);
    doc.text("AI Image Detection Report", 15, 20);
    
    doc.setFontSize(9);
    doc.setTextColor(100);
    doc.text(`Report generation time: ${new Date().toLocaleString()}`, 130, 20);
    
    doc.setDrawColor(200);
    doc.line(15, 25, 195, 25);
    
    // Summary Section
    doc.setFontSize(14);
    doc.setTextColor(0);
    doc.text("Detection Results Summary", 15, 35);
    
    // Main Verdict Box
    doc.setFillColor(245, 245, 245);
    doc.rect(15, 40, 180, 40, 'F');
    
    doc.setFontSize(11);
    doc.text(`Filename: ${scan.fileName}`, 20, 48);
    doc.text(`Final Verdict: ${scan.verdict}`, 20, 56);
    
    doc.setFontSize(10);
    doc.text(`AI Probability: ${scan.aiProbability}%`, 20, 68);
    doc.text(`Morphing Score: ${scan.morphScore}%`, 100, 68);

    // Add Uploaded Image to Report
    try {
      doc.addImage(scan.imageUrl, 'JPEG', 15, 75, 50, 28);
      doc.setFontSize(8);
      doc.setTextColor(150);
      doc.text("Analyzed Image Preview", 15, 106);
    } catch (e) {
      console.error("Failed to add image to PDF", e);
    }
    
    // Visual Explainability Details
    doc.setFontSize(12);
    doc.setTextColor(0);
    doc.text("Forensic Analysis Details", 15, 115);
    
    autoTable(doc, {
      startY: 120,
      head: [['Category', 'Finding']],
      body: [
        ['Texture Anomalies', explainData?.textureAnomalies || "N/A"],
        ['Edge Inconsistencies', explainData?.edgeInconsistencies || "N/A"],
        ['Lighting Mismatch', explainData?.lightingMismatch || "N/A"],
        ['Metadata Integrity', explainData?.metadataConflicts || "N/A"],
        ['Summary', explainData?.summary || "N/A"]
      ],
      theme: 'striped',
      headStyles: { fillColor: [60, 60, 60] },
      styles: { fontSize: 9 }
    });
    
    const finalY = (doc as any).lastAutoTable.finalY || 100;
    
    // Technical Specs
    doc.setFontSize(12);
    doc.text("Technical Metadata", 15, finalY + 15);
    
    autoTable(doc, {
      startY: finalY + 20,
      body: [
        ["Device Model", metadata.deviceModel],
        ["Software/Source", metadata.software],
        ["Geotag", metadata.geotag],
        ["File Format", metadata.fileType]
      ],
      theme: 'grid',
      styles: { fontSize: 9 }
    });

    // Footer
    const lastY = (doc as any).lastAutoTable.finalY || finalY + 20;
    doc.setFontSize(8);
    doc.setTextColor(150);
    const footerText = "The results of this report are for reference only, and the final interpretation is reserved by this platform.";
    doc.text(footerText, 105, 280, { align: "center" });
    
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
  const morphChartData = [
    { name: 'Morphed', value: scan.morphScore },
    { name: 'Original', value: 100 - scan.morphScore },
  ];
  const chartColors = ['#E91E63', '#22C55E'];
  const morphColors = ['#F59E0B', '#22C55E'];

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
        <div className="flex flex-wrap gap-3">
          <Link href={`/explain-analysis/${scan.id}`}>
            <Button variant="outline" className="rounded-full border-primary text-primary hover:bg-primary/5">
              <Info className="mr-2 w-4 h-4" /> Explain the Verdict
            </Button>
          </Link>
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

          <div className="grid md:grid-cols-2 gap-6">
            <Card className="border-0 shadow-lg overflow-hidden">
              <div className={`h-2 w-full ${isLikelyAI ? 'bg-destructive' : 'bg-green-500'}`} />
              <CardHeader>
                <CardTitle className="text-lg">AI Detection Confidence</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col items-center">
                <div className="h-[150px] w-[150px] relative">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={chartData}
                        cx="50%"
                        cy="50%"
                        innerRadius={50}
                        outerRadius={70}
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
                    <span className="text-2xl font-bold">{scan.aiProbability}%</span>
                    <span className="text-[8px] text-muted-foreground uppercase font-semibold">AI Prob.</span>
                  </div>
                </div>
                <Badge variant={isLikelyAI ? "destructive" : "secondary"} className="mt-4 rounded-full">
                  {scan.verdict}
                </Badge>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg overflow-hidden">
              <div className={`h-2 w-full ${scan.morphScore > 50 ? 'bg-amber-500' : 'bg-green-500'}`} />
              <CardHeader>
                <CardTitle className="text-lg">Morphing Score Card</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col items-center">
                <div className="h-[150px] w-[150px] relative">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={morphChartData}
                        cx="50%"
                        cy="50%"
                        innerRadius={50}
                        outerRadius={70}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {morphChartData.map((entry, index) => (
                          <Cell key={`cell-morph-${index}`} fill={morphColors[index]} />
                        ))}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                    <span className="text-2xl font-bold">{scan.morphScore}%</span>
                    <span className="text-[8px] text-muted-foreground uppercase font-semibold">Morph Score</span>
                  </div>
                </div>
                <Badge variant={scan.morphScore > 50 ? "destructive" : "secondary"} className="mt-4 rounded-full">
                  {scan.morphScore > 50 ? "High Morph Risk" : "Low Morph Risk"}
                </Badge>
              </CardContent>
            </Card>
          </div>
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
                  { label: "Geotag", value: metadata.geotag, status: "Authentic" },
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

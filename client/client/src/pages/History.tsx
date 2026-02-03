import { useQuery } from "@tanstack/react-query";
import { type Scan, type MorphDetail, type ImageMetadata } from "@shared/schema";
import { 
  Loader2, 
  History, 
  Download, 
  ExternalLink, 
  ShieldCheck, 
  ShieldAlert,
  Search,
  Calendar,
  FileText
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import { motion } from "framer-motion";

export default function HistoryPage() {
  const { data: scans, isLoading } = useQuery<Scan[]>({
    queryKey: ["/api/scans"],
  });

  const downloadReport = (scan: Scan) => {
    const doc = new jsPDF();
    const explainData = scan.explainData as any;
    const metadata = scan.metadata as any;
    const morphDetails = scan.morphDetails as any[];
    
    doc.setFontSize(22);
    doc.setTextColor(220, 38, 38);
    doc.text("NoCap Analysis Report", 105, 20, { align: "center" });
    doc.setFontSize(12);
    doc.setTextColor(100);
    doc.text(`Generated on: ${new Date(scan.createdAt!).toLocaleString()}`, 105, 30, { align: "center" });
    doc.setDrawColor(200);
    doc.line(20, 35, 190, 35);
    
    doc.setFontSize(16);
    doc.setTextColor(0);
    doc.text("Executive Summary", 20, 45);
    doc.setFontSize(10);
    doc.text(`Filename: ${scan.fileName}`, 20, 55);
    doc.text(`Verdict: ${scan.verdict}`, 20, 62);
    doc.text(`AI Probability: ${scan.aiProbability}%`, 20, 69);
    doc.text(`Morphing Score: ${scan.morphScore}%`, 20, 76);
    
    doc.setFontSize(14);
    doc.text("Explain the Verdict", 20, 90);
    doc.setFontSize(10);
    doc.setTextColor(100);
    const summaryLines = doc.splitTextToSize(explainData?.summary || "N/A", 170);
    doc.text(summaryLines, 20, 98);
    
    doc.setFontSize(14);
    doc.setTextColor(0);
    doc.text("Technical Metadata", 20, 125);
    autoTable(doc, {
      startY: 130,
      body: [
        ["File Type", metadata.fileType],
        ["Creation Date", metadata.creationDate],
        ["Device Model", metadata.deviceModel],
        ["Software/Source", metadata.software]
      ],
      theme: 'grid',
      styles: { fontSize: 9 }
    });

    const finalY = (doc as any).lastAutoTable.finalY || 130;
    autoTable(doc, {
      startY: finalY + 10,
      head: [['Check', 'Status', 'Description']],
      body: morphDetails.map(d => [d.check, d.passed ? "PASSED" : "FAILED", d.description]),
      headStyles: { fillColor: [220, 38, 38] },
      styles: { fontSize: 8 }
    });
    
    doc.save(`NoCap_History_Report_${scan.id}.pdf`);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-12 h-12 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl">
      <div className="flex items-center gap-4 mb-12">
        <div className="p-3 bg-primary/10 rounded-2xl">
          <History className="w-8 h-8 text-primary" />
        </div>
        <div>
          <h1 className="text-4xl font-bold font-display tracking-tight">Analysis History</h1>
          <p className="text-muted-foreground">Access and download your previous forensic scans.</p>
        </div>
      </div>

      {!scans || scans.length === 0 ? (
        <Card className="border-dashed border-2 bg-secondary/10">
          <CardContent className="py-20 text-center">
            <Search className="w-16 h-16 text-muted-foreground/30 mx-auto mb-6" />
            <h3 className="text-xl font-bold mb-2">No history found</h3>
            <p className="text-muted-foreground mb-8">You haven't performed any image scans yet.</p>
            <Link href="/upload">
              <Button size="lg" className="rounded-full">Start Your First Scan</Button>
            </Link>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-6">
          {scans.map((scan, idx) => {
            const isLikelyAI = scan.aiProbability > 50;
            return (
              <motion.div
                key={scan.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
              >
                <Card className="overflow-hidden hover:shadow-xl transition-all border-0 shadow-lg group">
                  <div className="flex flex-col md:flex-row">
                    <div className="w-full md:w-48 h-48 bg-secondary/20 relative shrink-0">
                      <img 
                        src={scan.imageUrl} 
                        alt={scan.fileName} 
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                      />
                      <div className="absolute top-2 right-2">
                         <Badge variant={isLikelyAI ? "destructive" : "secondary"} className="rounded-full backdrop-blur-md">
                           {scan.aiProbability}% AI
                         </Badge>
                      </div>
                    </div>
                    
                    <div className="flex-1 p-6 flex flex-col justify-between">
                      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <FileText className="w-4 h-4 text-muted-foreground" />
                            <h3 className="font-bold text-lg truncate max-w-[200px]">{scan.fileName}</h3>
                          </div>
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <Calendar className="w-3 h-3" />
                            {new Date(scan.createdAt!).toLocaleDateString()}
                          </div>
                        </div>
                        
                        <div className="flex flex-wrap gap-2">
                          <Badge variant="outline" className="rounded-full border-amber-500/30 text-amber-600 bg-amber-500/5">
                            {scan.morphScore}% Morph
                          </Badge>
                          {isLikelyAI ? (
                            <Badge className="rounded-full bg-red-100 text-red-700 hover:bg-red-100 border-red-200">
                              <ShieldAlert className="w-3 h-3 mr-1" /> Suspicious
                            </Badge>
                          ) : (
                            <Badge className="rounded-full bg-green-100 text-green-700 hover:bg-green-100 border-green-200">
                              <ShieldCheck className="w-3 h-3 mr-1" /> Verified
                            </Badge>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center justify-between mt-auto border-t pt-4">
                        <Link href={`/results/${scan.id}`}>
                          <Button variant="ghost" size="sm" className="text-primary hover:text-primary hover:bg-primary/5 rounded-full">
                            <ExternalLink className="w-4 h-4 mr-2" /> View Analysis
                          </Button>
                        </Link>
                        <Button 
                          onClick={() => downloadReport(scan)} 
                          variant="outline" 
                          size="sm" 
                          className="rounded-full border-primary/20 hover:border-primary text-primary"
                        >
                          <Download className="w-4 h-4 mr-2" /> Download Report
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}

import { Link } from "wouter";
import { ArrowRight, BookOpen, AlertOctagon, CheckSquare } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function Guide() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <div className="text-center mb-12">
        <div className="inline-flex p-3 rounded-full bg-primary/10 mb-6">
          <BookOpen className="w-8 h-8 text-primary" />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold font-display mb-6">Navigating Digital Trust</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Understanding AI generation, morphing attacks, and how AuthentiScan protects your digital integrity.
        </p>
      </div>

      <div className="grid gap-8 mb-12">
        <Card className="border-l-4 border-l-primary shadow-md">
          <CardHeader>
            <CardTitle className="text-2xl">Understanding Your Results</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="mb-6 text-muted-foreground">
              AuthentiScan provides a probability score based on multiple vectors of analysis. No detection tool is 100% perfect, but our multi-layered approach offers industry-leading accuracy.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="p-4 rounded-xl bg-green-50 border border-green-100">
                <div className="flex items-center gap-2 mb-2 text-green-700 font-bold">
                  <CheckSquare className="w-5 h-5" />
                  <span>Likely Authentic (0-40%)</span>
                </div>
                <p className="text-sm text-green-800/80">
                  The image contains consistent noise patterns, valid metadata, and no signs of generative artifacts. It is highly likely to be a genuine photograph.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-red-50 border border-red-100">
                <div className="flex items-center gap-2 mb-2 text-red-700 font-bold">
                  <AlertOctagon className="w-5 h-5" />
                  <span>Likely AI-Generated (60-100%)</span>
                </div>
                <p className="text-sm text-red-800/80">
                  Strong indicators of diffusion patterns, inconsistent lighting physics, or known AI-generator signatures were found in the file structure.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Common Questions</CardTitle>
          </CardHeader>
          <CardContent>
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="item-1">
                <AccordionTrigger>What is a "Morphing Attack"?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  A morphing attack involves blending two faces together into a single image that resembles both individuals. This allows two different people to potentially unlock the same biometric security system or use the same passport. AuthentiScan looks for pixel-level ghosting artifacts typical of this process.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger>Why does metadata matter?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Metadata (EXIF) contains the "digital fingerprint" of a camera sensor. AI generators often strip this data or leave specific software signatures (like "Adobe Photoshop" or "Stable Diffusion"). AuthentiScan cross-references this data against the image content.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3">
                <AccordionTrigger>Is my uploaded image stored?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  We cache images temporarily for the duration of the analysis session to display results. For privacy reasons, raw user uploads are periodically purged from our servers, though we retain anonymized hashes for improving our detection models.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </CardContent>
        </Card>
      </div>

      <div className="bg-primary/5 rounded-3xl p-8 md:p-12 text-center">
        <h2 className="text-3xl font-bold mb-4">Ready to verify?</h2>
        <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
          Start your analysis now and get results in seconds. No account required for basic scans.
        </p>
        <Link href="/upload">
          <Button size="lg" className="rounded-full px-8 py-6 text-lg shadow-xl shadow-primary/20">
            Start Analysis <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </Link>
      </div>
    </div>
  );
}

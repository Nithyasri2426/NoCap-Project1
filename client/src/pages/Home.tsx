import { ArrowRight, ShieldCheck, Search, Database, FileImage } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function Home() {
  const features = [
    {
      icon: <ShieldCheck className="w-10 h-10 text-primary" />,
      title: "AI Content Detection",
      desc: "Advanced neural networks analyze pixel patterns to identify AI-generated imagery with high precision."
    },
    {
      icon: <Search className="w-10 h-10 text-blue-500" />,
      title: "Morphing Analysis",
      desc: "Detect subtle facial manipulations and digital alterations often invisible to the naked eye."
    },
    {
      icon: <Database className="w-10 h-10 text-green-500" />,
      title: "Metadata Verification",
      desc: "Deep dive into EXIF data and file structure to confirm the digital provenance of your assets."
    }
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/5 via-background to-background" />
        
        <div className="container mx-auto px-4 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-8"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            New Generation AI Detection Model
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl md:text-7xl font-extrabold font-display tracking-tight mb-6"
          >
            Verify Image <span className="text-gradient">Authenticity</span>
            <br /> with Advanced AI
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10"
          >
            AuthentiScan uses state-of-the-art algorithms to detect deepfakes, AI-generated art, and manipulated photos in seconds.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link href="/upload">
              <Button size="lg" className="rounded-full text-lg px-8 py-6 shadow-xl shadow-primary/20 hover:shadow-primary/30 transition-all hover:-translate-y-1">
                Start Analysis <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Link href="/guide">
              <Button variant="outline" size="lg" className="rounded-full text-lg px-8 py-6">
                Read User Guide
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Comprehensive Detection Suite</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Our multi-layered approach combines multiple detection vectors to provide the most accurate results possible.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-background rounded-2xl p-8 shadow-lg border border-border/50 hover:shadow-xl hover:border-primary/20 transition-all duration-300"
              >
                <div className="mb-6 p-4 rounded-xl bg-secondary w-fit">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">How AuthentiScan Works</h2>
              <div className="space-y-8">
                {[
                  { title: "Upload Your Image", desc: "Drag and drop any image file (JPG, PNG, WEBP). We process it securely in real-time." },
                  { title: "AI Analysis", desc: "Our engine scans for artifacts, metadata inconsistencies, and generation patterns." },
                  { title: "Detailed Report", desc: "Get an instant verdict with a confidence score and breakdown of potential manipulations." }
                ].map((step, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-bold font-display shadow-lg shadow-primary/20">
                      {i + 1}
                    </div>
                    <div>
                      <h4 className="text-xl font-bold mb-2">{step.title}</h4>
                      <p className="text-muted-foreground">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-10">
                <Link href="/upload">
                  <Button size="lg" className="rounded-full">Try it Now</Button>
                </Link>
              </div>
            </div>
            
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-primary to-rose-600 rounded-2xl opacity-20 blur-2xl animate-pulse" />
              <div className="relative bg-background rounded-2xl border shadow-2xl p-6">
                {/* Decorative UI Mockup */}
                <div className="flex items-center gap-4 border-b pb-4 mb-4">
                  <div className="w-12 h-12 rounded-lg bg-secondary flex items-center justify-center">
                    <FileImage className="text-muted-foreground" />
                  </div>
                  <div>
                    <div className="h-4 w-32 bg-secondary rounded mb-2" />
                    <div className="h-3 w-20 bg-secondary/60 rounded" />
                  </div>
                  <div className="ml-auto px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold">
                    VERIFIED
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="h-2 bg-secondary rounded w-full" />
                  <div className="h-2 bg-secondary rounded w-5/6" />
                  <div className="h-2 bg-secondary rounded w-4/6" />
                </div>
                <div className="mt-6 p-4 bg-secondary/30 rounded-xl border border-dashed border-primary/20 flex justify-center text-primary/60 text-sm">
                  Analysis Complete
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

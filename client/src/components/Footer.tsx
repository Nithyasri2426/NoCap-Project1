import { ScanEye, Github, Twitter, Linkedin } from "lucide-react";
import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-muted/50 border-t mt-auto">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <ScanEye className="w-6 h-6 text-primary" />
              <span className="text-xl font-bold font-display">AuthentiScan</span>
            </Link>
            <p className="text-muted-foreground max-w-sm mb-6">
              Empowering digital trust through advanced AI detection. Verify images, analyze metadata, and ensure authenticity in a generated world.
            </p>
            <div className="flex gap-4">
              {[Github, Twitter, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="p-2 rounded-full bg-background border hover:border-primary hover:text-primary transition-colors">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Platform</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><Link href="/upload" className="hover:text-primary transition-colors">Start Analysis</Link></li>
              <li><Link href="/guide" className="hover:text-primary transition-colors">User Guide</Link></li>
              <li><Link href="/guide" className="hover:text-primary transition-colors">How it Works</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Legal</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Cookie Policy</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t mt-12 pt-8 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} AuthentiScan. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

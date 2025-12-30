import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { useLocation } from "wouter";
import { UploadCloud, FileImage, Loader2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCreateScan } from "@/hooks/use-scans";
import { Card } from "@/components/ui/card";
import { motion, AnimatePresence } from "framer-motion";

export default function Upload() {
  const [, setLocation] = useLocation();
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const createScan = useCreateScan();

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const selected = acceptedFiles[0];
    if (selected) {
      setFile(selected);
      const reader = new FileReader();
      reader.onload = () => setPreview(reader.result as string);
      reader.readAsDataURL(selected);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/*': ['.jpeg', '.jpg', '.png', '.webp'] },
    maxFiles: 1,
  });

  const handleAnalyze = () => {
    if (!file || !preview) return;

    createScan.mutate(
      {
        image: preview,
        fileName: file.name,
        fileType: file.type,
      },
      {
        onSuccess: (data) => {
          setLocation(`/results/${data.id}`);
        },
      }
    );
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl min-h-[calc(100vh-64px)] flex flex-col justify-center">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold font-display mb-4">Upload Your Image</h1>
        <p className="text-muted-foreground text-lg">
          Support for JPG, PNG, WEBP. Maximum file size 10MB.
        </p>
      </div>

      <div className="grid gap-8">
        <AnimatePresence mode="wait">
          {!preview ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
            >
              <div
                {...getRootProps()}
                className={`
                  border-3 border-dashed rounded-3xl p-12 text-center cursor-pointer transition-all duration-300
                  ${isDragActive 
                    ? "border-primary bg-primary/5 scale-[1.02]" 
                    : "border-border hover:border-primary/50 hover:bg-secondary/50"
                  }
                `}
              >
                <input {...getInputProps()} />
                <div className="bg-primary/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <UploadCloud className="w-10 h-10 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2">
                  {isDragActive ? "Drop image here..." : "Drag & Drop Image"}
                </h3>
                <p className="text-muted-foreground mb-6">
                  or click to browse your files
                </p>
                <div className="flex gap-4 justify-center text-xs text-muted-foreground/60">
                  <span className="flex items-center"><FileImage className="w-3 h-3 mr-1" /> JPG</span>
                  <span className="flex items-center"><FileImage className="w-3 h-3 mr-1" /> PNG</span>
                  <span className="flex items-center"><FileImage className="w-3 h-3 mr-1" /> WEBP</span>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Card className="overflow-hidden border-2">
                <div className="relative aspect-video bg-black/5 flex items-center justify-center overflow-hidden">
                  <img src={preview} alt="Preview" className="object-contain w-full h-full" />
                  <button 
                    onClick={(e) => { e.stopPropagation(); setFile(null); setPreview(null); }}
                    className="absolute top-4 right-4 bg-white/90 hover:bg-white p-2 rounded-full shadow-lg transition-colors text-destructive"
                  >
                    Change Image
                  </button>
                </div>
                <div className="p-6 bg-card flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="bg-primary/10 p-2.5 rounded-lg">
                      <FileImage className="w-6 h-6 text-primary" />
                    </div>
                    <div className="text-left">
                      <p className="font-semibold truncate max-w-[200px]">{file?.name}</p>
                      <p className="text-sm text-muted-foreground">{(file!.size / 1024 / 1024).toFixed(2)} MB</p>
                    </div>
                  </div>
                  
                  <Button 
                    onClick={handleAnalyze} 
                    disabled={createScan.isPending}
                    size="lg"
                    className="w-full sm:w-auto px-8 rounded-full shadow-lg shadow-primary/25"
                  >
                    {createScan.isPending ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Analyzing...
                      </>
                    ) : (
                      "Analyze Results"
                    )}
                  </Button>
                </div>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>

        {createScan.isError && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-4 rounded-xl bg-destructive/10 text-destructive flex items-center gap-3 border border-destructive/20"
          >
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <p className="text-sm font-medium">{createScan.error?.message}</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}

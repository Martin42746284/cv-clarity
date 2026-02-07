import { useState, useCallback } from "react";
import Header from "@/components/Header";
import ConfigPanel from "@/components/ConfigPanel";
import AnalysisResults from "@/components/AnalysisResults";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

export interface AnalysisResult {
  score: number;
  summary: string;
  suggestions: { type: "success" | "warning" | "info"; text: string }[];
  skills: { name: string; matched: boolean }[];
}

const Index = () => {
  const [jobDescription, setJobDescription] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const { toast } = useToast();

  const extractTextFromPdf = async (file: File): Promise<string> => {
    const text = await file.text();
    return text.substring(0, 15000);
  };

  const handleAnalyze = useCallback(async () => {
    if (!file || !jobDescription.trim()) return;

    setIsAnalyzing(true);
    setResult(null);

    try {
      const cvText = await extractTextFromPdf(file);

      const { data, error } = await supabase.functions.invoke("analyze-cv", {
        body: { jobDescription, cvText },
      });

      if (error) throw error;
      if (data.error) throw new Error(data.error);

      setResult(data as AnalysisResult);
    } catch (err: any) {
      console.error("Analysis error:", err);
      toast({
        title: "Erreur d'analyse",
        description: err.message || "Une erreur est survenue",
        variant: "destructive",
      });
    } finally {
      setIsAnalyzing(false);
    }
  }, [file, jobDescription, toast]);

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <Header />

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 pb-12">
          <div className="lg:col-span-2">
            <ConfigPanel
              jobDescription={jobDescription}
              onJobDescriptionChange={setJobDescription}
              file={file}
              onFileChange={setFile}
              onAnalyze={handleAnalyze}
              isAnalyzing={isAnalyzing}
            />
          </div>

          <div className="lg:col-span-3">
            <div className="glass-card rounded-xl p-6 min-h-[500px]">
              <AnalysisResults result={result} isAnalyzing={isAnalyzing} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;

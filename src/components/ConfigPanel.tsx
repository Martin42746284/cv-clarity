import { Zap, Sparkles, ArrowRight, Loader2 } from "lucide-react";
import FileUploadZone from "./FileUploadZone";

interface ConfigPanelProps {
  jobDescription: string;
  onJobDescriptionChange: (value: string) => void;
  file: File | null;
  onFileChange: (file: File | null) => void;
  onAnalyze: () => void;
  isAnalyzing: boolean;
}

const ConfigPanel = ({
  jobDescription,
  onJobDescriptionChange,
  file,
  onFileChange,
  onAnalyze,
  isAnalyzing,
}: ConfigPanelProps) => {
  return (
    <div className="glass-card rounded-xl p-6 space-y-6">
      <h2 className="font-display text-lg font-semibold text-foreground">
        Configuration
      </h2>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2 text-sm font-medium text-foreground">
            <Zap className="h-4 w-4 text-primary" />
            Offre d'emploi
          </label>
          <span className="text-xs text-muted-foreground">
            {jobDescription.length} caractères
          </span>
        </div>
        <textarea
          value={jobDescription}
          onChange={(e) => onJobDescriptionChange(e.target.value)}
          placeholder="Colle la description du poste ici..."
          className="w-full h-28 rounded-lg bg-muted/50 border border-border px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 resize-none focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50 transition-all"
        />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-foreground">
          Curriculum Vitae
        </label>
        <FileUploadZone file={file} onFileChange={onFileChange} />
      </div>

      <button
        onClick={onAnalyze}
        disabled={isAnalyzing || !file || !jobDescription.trim()}
        className="w-full gradient-primary text-primary-foreground font-medium py-3 px-6 rounded-lg flex items-center justify-center gap-2 transition-all hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed glow-primary"
      >
        {isAnalyzing ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Analyse en cours...
          </>
        ) : (
          <>
            <Sparkles className="h-4 w-4" />
            Commencer l'analyse
            <ArrowRight className="h-4 w-4" />
          </>
        )}
      </button>
    </div>
  );
};

export default ConfigPanel;

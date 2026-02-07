import { FileText, Lightbulb, Target, TrendingUp, AlertTriangle, CheckCircle2 } from "lucide-react";

interface AnalysisResult {
  score: number;
  suggestions: { type: "success" | "warning" | "info"; text: string }[];
  skills: { name: string; matched: boolean }[];
  summary: string;
}

interface AnalysisResultsProps {
  result: AnalysisResult | null;
  isAnalyzing: boolean;
}

const ScoreRing = ({ score }: { score: number }) => {
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;
  const color =
    score >= 70
      ? "hsl(var(--success))"
      : score >= 40
      ? "hsl(var(--warning))"
      : "hsl(var(--destructive))";

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg width="140" height="140" className="transform -rotate-90">
        <circle
          cx="70"
          cy="70"
          r={radius}
          fill="none"
          stroke="hsl(var(--border))"
          strokeWidth="8"
        />
        <circle
          cx="70"
          cy="70"
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          className="transition-all duration-1000 ease-out"
        />
      </svg>
      <div className="absolute text-center">
        <span className="text-3xl font-display font-bold text-foreground">
          {score}
        </span>
        <span className="text-sm text-muted-foreground block">/ 100</span>
      </div>
    </div>
  );
};

const SkeletonLine = ({ width = "100%" }: { width?: string }) => (
  <div
    className="h-4 rounded-full bg-primary/20 animate-pulse"
    style={{ width }}
  />
);

const AnalysisResults = ({ result, isAnalyzing }: AnalysisResultsProps) => {
  if (!result && !isAnalyzing) {
    return (
      <div className="flex flex-col items-center justify-center h-full py-20 text-center">
        <div className="rounded-full bg-muted p-6 mb-6">
          <FileText className="h-12 w-12 text-muted-foreground/50" />
        </div>
        <h3 className="text-xl font-display font-semibold text-foreground mb-2">
          Aucune analyse active
        </h3>
        <p className="text-sm text-muted-foreground max-w-xs">
          Importe ton CV et la description du poste pour obtenir une analyse IA
          détaillée
        </p>
      </div>
    );
  }

  if (isAnalyzing) {
    return (
      <div className="space-y-8 animate-in fade-in duration-500">
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-3">
            <div className="h-6 w-6 rounded-full border-2 border-primary border-t-transparent animate-spin" />
            <div>
              <h3 className="text-xl font-display font-semibold text-foreground">
                Analyse en cours
              </h3>
              <p className="text-sm text-muted-foreground">
                L'IA examine votre CV...
              </p>
            </div>
          </div>
        </div>

        <div className="flex justify-center">
          <div className="relative inline-flex items-center justify-center">
            <div className="w-32 h-32 rounded-full bg-primary/10 animate-pulse flex items-center justify-center">
              <Sparkles className="h-10 w-10 text-primary animate-pulse" />
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Progression</span>
            <span className="text-muted-foreground">Analyse...</span>
          </div>
          <div className="h-2 rounded-full bg-muted overflow-hidden">
            <div className="h-full gradient-primary rounded-full animate-pulse" style={{ width: "65%" }} />
          </div>
        </div>

        <div className="space-y-4">
          <h4 className="text-xs uppercase tracking-widest text-muted-foreground flex items-center gap-2">
            <Lightbulb className="h-4 w-4" />
            Suggestions en cours d'analyse...
          </h4>
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-start gap-3">
                <div className="h-3 w-3 rounded-full bg-primary/30 mt-1 animate-pulse" />
                <div className="flex-1 space-y-2">
                  <SkeletonLine width={`${90 - i * 15}%`} />
                  <SkeletonLine width={`${70 - i * 10}%`} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <h4 className="text-xs uppercase tracking-widest text-muted-foreground flex items-center gap-2">
            <Target className="h-4 w-4" />
            Compétences en cours d'identification...
          </h4>
          <div className="flex flex-wrap gap-2">
            {[1, 2, 3, 4, 5].map((i) => (
              <div
                key={i}
                className="h-7 rounded-full bg-primary/15 animate-pulse"
                style={{ width: `${60 + i * 10}px` }}
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!result) return null;

  const iconForType = (type: string) => {
    switch (type) {
      case "success":
        return <CheckCircle2 className="h-4 w-4 text-success shrink-0 mt-0.5" />;
      case "warning":
        return <AlertTriangle className="h-4 w-4 text-warning shrink-0 mt-0.5" />;
      default:
        return <TrendingUp className="h-4 w-4 text-info shrink-0 mt-0.5" />;
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="text-center space-y-4">
        <h3 className="text-xl font-display font-semibold text-foreground">
          Score de compatibilité
        </h3>
        <ScoreRing score={result.score} />
        <p className="text-sm text-muted-foreground max-w-md mx-auto">
          {result.summary}
        </p>
      </div>

      <div className="space-y-4">
        <h4 className="text-xs uppercase tracking-widest text-muted-foreground flex items-center gap-2">
          <Lightbulb className="h-4 w-4 text-primary" />
          Suggestions
        </h4>
        <div className="space-y-3">
          {result.suggestions.map((s, i) => (
            <div
              key={i}
              className="flex items-start gap-3 p-3 rounded-lg bg-muted/30 border border-border/50"
            >
              {iconForType(s.type)}
              <p className="text-sm text-foreground/90">{s.text}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        <h4 className="text-xs uppercase tracking-widest text-muted-foreground flex items-center gap-2">
          <Target className="h-4 w-4 text-primary" />
          Compétences détectées
        </h4>
        <div className="flex flex-wrap gap-2">
          {result.skills.map((skill, i) => (
            <span
              key={i}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                skill.matched
                  ? "bg-primary/15 text-primary border border-primary/30"
                  : "bg-muted text-muted-foreground border border-border"
              }`}
            >
              {skill.name}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

const Sparkles = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
  </svg>
);

export default AnalysisResults;

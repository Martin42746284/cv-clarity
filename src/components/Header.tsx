import { Sparkles } from "lucide-react";

const Header = () => {
  return (
    <header className="flex items-center justify-between py-6">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-xl gradient-primary flex items-center justify-center glow-primary">
          <Sparkles className="h-5 w-5 text-primary-foreground" />
        </div>
        <div>
          <h1 className="text-xl font-display font-bold text-gradient tracking-tight">
            CV ANALYZER
          </h1>
          <p className="text-xs text-muted-foreground">
            Analyse ton CV pour recevoir des recommandations
          </p>
        </div>
      </div>
    </header>
  );
};

export default Header;

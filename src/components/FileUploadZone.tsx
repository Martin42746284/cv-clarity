import { useState, useRef, useCallback } from "react";
import { Upload, CheckCircle2, X } from "lucide-react";

interface FileUploadZoneProps {
  file: File | null;
  onFileChange: (file: File | null) => void;
}

const FileUploadZone = ({ file, onFileChange }: FileUploadZoneProps) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragOver(false);
      const droppedFile = e.dataTransfer.files[0];
      if (droppedFile && droppedFile.type === "application/pdf") {
        onFileChange(droppedFile);
      }
    },
    [onFileChange]
  );

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) onFileChange(selectedFile);
  };

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    return `${(bytes / 1024).toFixed(1)} KB`;
  };

  return (
    <div
      className={`relative rounded-lg border-2 border-dashed p-8 text-center transition-all duration-300 cursor-pointer ${
        isDragOver
          ? "border-primary bg-primary/5 glow-primary"
          : file
          ? "border-primary/50 bg-primary/5"
          : "border-border hover:border-muted-foreground/50"
      }`}
      onDragOver={(e) => {
        e.preventDefault();
        setIsDragOver(true);
      }}
      onDragLeave={() => setIsDragOver(false)}
      onDrop={handleDrop}
      onClick={() => !file && inputRef.current?.click()}
    >
      <input
        ref={inputRef}
        type="file"
        accept=".pdf"
        onChange={handleFileInput}
        className="hidden"
      />

      {file ? (
        <div className="space-y-2">
          <CheckCircle2 className="mx-auto h-8 w-8 text-primary" />
          <p className="text-sm font-medium text-primary">{file.name}</p>
          <p className="text-xs text-muted-foreground">
            {formatSize(file.size)} · Prêt
          </p>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onFileChange(null);
            }}
            className="inline-flex items-center gap-1 text-xs text-destructive hover:text-destructive/80 transition-colors"
          >
            <X className="h-3 w-3" /> Retirer
          </button>
        </div>
      ) : (
        <div className="space-y-2">
          <Upload className="mx-auto h-8 w-8 text-muted-foreground" />
          <p className="text-sm text-muted-foreground">
            Glisse ton CV ici ou <span className="text-primary underline"></span>
          </p>
          <p className="text-xs text-muted-foreground/60">PDF uniquement</p>
        </div>
      )}
    </div>
  );
};

export default FileUploadZone;

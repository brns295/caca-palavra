import { Card } from "@/components/ui/card";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface WordListProps {
  words: string[];
  foundWords: string[];
}

export const WordList = ({ words, foundWords }: WordListProps) => {
  return (
    <Card className="p-6">
      <h2 className="text-xl font-bold mb-4 text-foreground">
        Palavras para Encontrar
      </h2>
      <div className="space-y-2">
        {words.map((word, index) => {
          const isFound = foundWords.includes(word);
          return (
            <div
              key={index}
              className={cn(
                "flex items-center justify-between p-3 rounded-lg transition-all duration-300",
                isFound
                  ? "bg-success/10 border border-success"
                  : "bg-muted border border-transparent"
              )}
            >
              <span
                className={cn(
                  "font-medium",
                  isFound ? "text-success line-through" : "text-foreground"
                )}
              >
                {word}
              </span>
              {isFound && (
                <Check className="h-5 w-5 text-success animate-in zoom-in" />
              )}
            </div>
          );
        })}
      </div>
      <div className="mt-6 pt-4 border-t border-border">
        <div className="text-sm text-muted-foreground">
          Progresso: {foundWords.length} / {words.length}
        </div>
        <div className="mt-2 h-2 bg-muted rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-primary to-success transition-all duration-500"
            style={{ width: `${(foundWords.length / words.length) * 100}%` }}
          />
        </div>
      </div>
    </Card>
  );
};

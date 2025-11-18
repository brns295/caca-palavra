import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Trophy } from "lucide-react";
import { toast } from "sonner";
import { generateBoard } from "@/utils/boardGenerator";
import { WordBoard } from "@/components/WordBoard";
import { WordList } from "@/components/WordList";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const Game = () => {
  const navigate = useNavigate();
  const [words, setWords] = useState<string[]>([]);
  const [board, setBoard] = useState<string[][]>([]);
  const [foundWords, setFoundWords] = useState<string[]>([]);
  const [wordPositions, setWordPositions] = useState<Map<string, Array<[number, number]>>>(new Map());
  const [showCongrats, setShowCongrats] = useState(false);

  useEffect(() => {
    const savedWords = localStorage.getItem("wordSearchWords");
    if (!savedWords) {
      toast.error("Nenhuma palavra configurada! Redirecionando...");
      setTimeout(() => navigate("/admin"), 2000);
      return;
    }

    const parsedWords = JSON.parse(savedWords);
    if (parsedWords.length === 0) {
      toast.error("Adicione palavras antes de jogar!");
      setTimeout(() => navigate("/admin"), 2000);
      return;
    }

    setWords(parsedWords);
    const { board: newBoard, positions } = generateBoard(parsedWords);
    setBoard(newBoard);
    setWordPositions(positions);
  }, [navigate]);

  const handleWordFound = (word: string) => {
    if (!foundWords.includes(word)) {
      setFoundWords([...foundWords, word]);
      toast.success(`Palavra "${word}" encontrada! 🎉`);

      if (foundWords.length + 1 === words.length) {
        setTimeout(() => {
          setShowCongrats(true);
        }, 500);
      }
    }
  };

  if (words.length === 0) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-background p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <Button variant="outline" onClick={() => navigate("/")}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Menu
          </Button>
          <div className="flex items-center gap-2">
            {foundWords.length === words.length && (
              <div className="flex items-center gap-2 text-success font-semibold animate-in fade-in slide-in-from-top-2">
                <Trophy className="h-5 w-5" />
                Completo!
              </div>
            )}
          </div>
          <div className="w-24"></div>
        </div>

        <div className="grid lg:grid-cols-[1fr_300px] gap-6">
          <Card className="p-6">
            <h2 className="text-2xl font-bold mb-6 text-center text-foreground">
              Tabuleiro
            </h2>
            <WordBoard
              board={board}
              wordPositions={wordPositions}
              foundWords={foundWords}
              onWordFound={handleWordFound}
            />
          </Card>

          <div className="space-y-6">
            <WordList words={words} foundWords={foundWords} />
          </div>
        </div>
      </div>

      <Dialog open={showCongrats} onOpenChange={setShowCongrats}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-2xl text-center">🎉 Parabéns! 🎉</DialogTitle>
            <DialogDescription className="text-center text-lg pt-4">
              Você encontrou todas as palavras!
            </DialogDescription>
          </DialogHeader>
          <div className="flex justify-center pt-4">
            <Button onClick={() => navigate("/")}>Voltar ao Menu</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Game;

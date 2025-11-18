import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Plus, Trash2, Eye } from "lucide-react";
import { toast } from "sonner";
import { generateBoard } from "@/utils/boardGenerator";

const Admin = () => {
  const navigate = useNavigate();
  const [words, setWords] = useState<string[]>([]);
  const [newWord, setNewWord] = useState("");
  const [preview, setPreview] = useState<string[][] | null>(null);

  useEffect(() => {
    const savedWords = localStorage.getItem("wordSearchWords");
    if (savedWords) {
      setWords(JSON.parse(savedWords));
    }
  }, []);

  const addWord = () => {
    if (!newWord.trim()) {
      toast.error("Digite uma palavra!");
      return;
    }

    if (newWord.length > 15) {
      toast.error("Palavra muito longa! Máximo 15 caracteres.");
      return;
    }

    const wordUpper = newWord.trim().toUpperCase();
    
    if (words.includes(wordUpper)) {
      toast.error("Esta palavra já foi adicionada!");
      return;
    }

    if (words.length >= 10) {
      toast.error("Máximo de 10 palavras!");
      return;
    }

    const updatedWords = [...words, wordUpper];
    setWords(updatedWords);
    localStorage.setItem("wordSearchWords", JSON.stringify(updatedWords));
    setNewWord("");
    toast.success(`Palavra "${wordUpper}" adicionada!`);
  };

  const removeWord = (index: number) => {
    const wordToRemove = words[index];
    const updatedWords = words.filter((_, i) => i !== index);
    setWords(updatedWords);
    localStorage.setItem("wordSearchWords", JSON.stringify(updatedWords));
    toast.success(`Palavra "${wordToRemove}" removida!`);
  };

  const generatePreview = () => {
    if (words.length === 0) {
      toast.error("Adicione pelo menos uma palavra!");
      return;
    }

    const { board } = generateBoard(words);
    setPreview(board);
    toast.success("Preview gerado!");
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      addWord();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-background p-4 md:p-8">
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <Button variant="outline" onClick={() => navigate("/")}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Voltar
          </Button>
          <h1 className="text-3xl font-bold text-foreground">Gerenciar Palavras</h1>
          <div className="w-24"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <Card className="p-6 space-y-6">
            <div>
              <h2 className="text-xl font-semibold mb-4 text-foreground">Adicionar Palavra</h2>
              <div className="flex gap-2">
                <Input
                  placeholder="Digite uma palavra..."
                  value={newWord}
                  onChange={(e) => setNewWord(e.target.value.toUpperCase())}
                  onKeyPress={handleKeyPress}
                  maxLength={15}
                  className="flex-1"
                />
                <Button onClick={addWord} size="icon">
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
              <p className="text-sm text-muted-foreground mt-2">
                Máximo 15 caracteres • {words.length}/10 palavras
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold mb-4 text-foreground">Palavras Adicionadas</h2>
              {words.length === 0 ? (
                <p className="text-muted-foreground text-center py-8">
                  Nenhuma palavra adicionada ainda
                </p>
              ) : (
                <div className="space-y-2">
                  {words.map((word, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 bg-muted rounded-lg hover:bg-muted/70 transition-colors"
                    >
                      <span className="font-medium text-foreground">{word}</span>
                      <Button
                        variant="destructive"
                        size="icon"
                        onClick={() => removeWord(index)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <Button onClick={generatePreview} className="w-full" size="lg">
              <Eye className="mr-2 h-4 w-4" />
              Gerar Preview
            </Button>
          </Card>

          <Card className="p-6">
            <h2 className="text-xl font-semibold mb-4 text-foreground">Preview do Tabuleiro</h2>
            {preview ? (
              <div className="overflow-auto">
                <div
                  className="grid gap-1 mx-auto"
                  style={{
                    gridTemplateColumns: `repeat(${preview[0].length}, minmax(0, 1fr))`,
                    maxWidth: "600px",
                  }}
                >
                  {preview.map((row, i) =>
                    row.map((cell, j) => (
                      <div
                        key={`${i}-${j}`}
                        className="aspect-square flex items-center justify-center bg-muted text-foreground font-semibold text-sm md:text-base rounded border border-border"
                      >
                        {cell}
                      </div>
                    ))
                  )}
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-center h-64 text-muted-foreground">
                Clique em "Gerar Preview" para ver o tabuleiro
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Admin;

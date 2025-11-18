import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import { Search, Settings } from "lucide-react";

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-background flex items-center justify-center p-4">
      <div className="w-full max-w-2xl space-y-8 text-center">
        <div className="space-y-4">
          <h1 className="text-6xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
            Caça-Palavras
          </h1>
          <p className="text-xl text-muted-foreground">
            Encontre as palavras escondidas no tabuleiro!
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mt-12">
          <Card className="p-8 hover:shadow-[var(--shadow-hover)] transition-all duration-300 cursor-pointer group" onClick={() => navigate('/game')}>
            <div className="space-y-4">
              <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-primary to-success flex items-center justify-center group-hover:scale-110 transition-transform">
                <Search className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-foreground">Jogar</h2>
              <p className="text-muted-foreground">
                Comece a caçar palavras no tabuleiro interativo
              </p>
              <Button className="w-full" size="lg">
                Iniciar Jogo
              </Button>
            </div>
          </Card>

          <Card className="p-8 hover:shadow-[var(--shadow-hover)] transition-all duration-300 cursor-pointer group" onClick={() => navigate('/admin')}>
            <div className="space-y-4">
              <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-secondary to-warning flex items-center justify-center group-hover:scale-110 transition-transform">
                <Settings className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-foreground">Criar Palavras</h2>
              <p className="text-muted-foreground">
                Configure as palavras do jogo de forma visual
              </p>
              <Button variant="secondary" className="w-full" size="lg">
                Gerenciar
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Index;

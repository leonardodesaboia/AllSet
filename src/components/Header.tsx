import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Menu, User, Briefcase } from "lucide-react";
import { useState } from "react";

export const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-background border-b border-border">
      <nav className="container mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center">
          <a href="/" className="text-2xl font-bold text-foreground">
            <div className="flex items-center gap-4">
              <img src="/logo.png" alt="Logo AllSet" className="h-12" />
              <img src="/All Set.png" alt="Logo AllSet" className="h-10" />
            </div>
          </a>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <a href="/como-funciona" className="text-foreground hover:text-primary transition-colors">
            Como Funciona
          </a>
          <a href="/profissionais" className="text-foreground hover:text-primary transition-colors">
            Profissionais
          </a>
          <a href="/servicos" className="text-foreground hover:text-primary transition-colors">
            Serviços
          </a>
          <a href="/ajuda" className="text-foreground hover:text-primary transition-colors">
            Ajuda
          </a>
        </div>

        {/* CTA Buttons */}
        <div className="hidden md:flex items-center gap-4">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm">
                Acessar Área Logada
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem asChild>
                <a href="/app/cliente/pedidos" className="flex items-center gap-2 cursor-pointer">
                  <User className="h-4 w-4" />
                  Área do Cliente
                </a>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <a href="/app/profissional/pedidos" className="flex items-center gap-2 cursor-pointer">
                  <Briefcase className="h-4 w-4" />
                  Área do Profissional
                </a>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <Button variant="text" size="sm" asChild>
            <a href="/login">Login</a>
          </Button>
          <Button size="sm" asChild>
            <a href="/cadastro">Cadastre-se</a>
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <Menu className="h-6 w-6" />
        </button>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-background border-t border-border">
          <div className="container mx-auto px-4 py-4 flex flex-col gap-4">
            <a href="/como-funciona" className="text-foreground hover:text-primary transition-colors py-2">
              Como Funciona
            </a>
            <a href="/profissionais" className="text-foreground hover:text-primary transition-colors py-2">
              Profissionais
            </a>
            <a href="/servicos" className="text-foreground hover:text-primary transition-colors py-2">
              Serviços
            </a>
            <a href="/ajuda" className="text-foreground hover:text-primary transition-colors py-2">
              Ajuda
            </a>
            <div className="flex flex-col gap-2 pt-4 border-t border-border">
              <Button variant="outline" size="sm" asChild className="w-full">
                <a href="/app/cliente/pedidos" className="flex items-center justify-center gap-2">
                  <User className="h-4 w-4" />
                  Área do Cliente
                </a>
              </Button>
              <Button variant="outline" size="sm" asChild className="w-full">
                <a href="/app/profissional/pedidos" className="flex items-center justify-center gap-2">
                  <Briefcase className="h-4 w-4" />
                  Área do Profissional
                </a>
              </Button>
              <div className="pt-2 border-t border-border mt-2">
                <Button variant="text" size="sm" asChild className="w-full">
                  <a href="/login">Login</a>
                </Button>
                <Button size="sm" asChild className="w-full mt-2">
                  <a href="/cadastro">Cadastre-se</a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

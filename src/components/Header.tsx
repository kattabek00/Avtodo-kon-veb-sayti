import { useState } from "react";
import { Button } from "@/components/ui/button";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMenuOpen(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setIsMenuOpen(false);
  };

  return (
    <header className="w-full bg-card/95 backdrop-blur-sm shadow-lg fixed top-0 left-0 right-0 z-50 border-b border-border">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <button
          onClick={scrollToTop}
          className="text-3xl font-bold text-secondary hover:opacity-80 transition-opacity"
        >
          Branda
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-8">
          <button
            onClick={() => scrollToSection("bosh-sahifa")}
            className="text-secondary font-medium border-b-2 border-secondary"
          >
            Bosh sahifa
          </button>
          <button
            onClick={() => scrollToSection("biz-haqimizda")}
            className="text-foreground hover:text-secondary transition-colors"
          >
            Biz haqimizda
          </button>
          <button
            onClick={() => scrollToSection("xizmatlar")}
            className="text-foreground hover:text-secondary transition-colors"
          >
            Xizmatlar
          </button>
          <button
            onClick={() => scrollToSection("portfolio")}
            className="text-foreground hover:text-secondary transition-colors"
          >
            Portfolio
          </button>
          <button
            onClick={() => scrollToSection("blog")}
            className="text-foreground hover:text-secondary transition-colors"
          >
            Blog
          </button>
          <button
            onClick={() => scrollToSection("aloqa")}
            className="text-foreground hover:text-secondary transition-colors"
          >
            Aloqa
          </button>
        </nav>

        <Button
          onClick={() => scrollToSection("aloqa")}
          className="hidden lg:block"
        >
          Konsultatsiya oling
        </Button>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="lg:hidden w-10 h-10 flex items-center justify-center text-secondary"
        >
          <i className={`ri-${isMenuOpen ? "close" : "menu"}-line ri-lg`}></i>
        </button>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <nav className="lg:hidden flex flex-col bg-card p-4 border-t border-border">
          <button
            onClick={() => scrollToSection("bosh-sahifa")}
            className="py-3 text-left text-secondary font-medium"
          >
            Bosh sahifa
          </button>
          <button
            onClick={() => scrollToSection("biz-haqimizda")}
            className="py-3 text-left text-foreground hover:text-secondary"
          >
            Biz haqimizda
          </button>
          <button
            onClick={() => scrollToSection("xizmatlar")}
            className="py-3 text-left text-foreground hover:text-secondary"
          >
            Xizmatlar
          </button>
          <button
            onClick={() => scrollToSection("portfolio")}
            className="py-3 text-left text-foreground hover:text-secondary"
          >
            Portfolio
          </button>
          <button
            onClick={() => scrollToSection("blog")}
            className="py-3 text-left text-foreground hover:text-secondary"
          >
            Blog
          </button>
          <button
            onClick={() => scrollToSection("aloqa")}
            className="py-3 text-left text-foreground hover:text-secondary"
          >
            Aloqa
          </button>
          <Button onClick={() => scrollToSection("aloqa")} className="mt-4">
            Konsultatsiya oling
          </Button>
        </nav>
      )}
    </header>
  );
};

export default Header;

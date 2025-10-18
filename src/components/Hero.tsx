import { Button } from "@/components/ui/button";

const Hero = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="bosh-sahifa"
      className="pt-24 relative overflow-hidden hero-gradient min-h-[600px] flex items-center"
    >
      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="flex flex-col lg:flex-row items-center">
          <div className="w-full lg:w-full text-center mb-10 lg:mb-0">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6">
              Biznesingizni yangi bosqichga olib chiqamiz
            </h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-3xl mx-auto">
              Branda Marketing Agency - bu zamonaviy marketing strategiyalari va
              raqamli yechimlar orqali biznesingizni rivojlantirishga yordam
              beradigan professional jamoa.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button onClick={() => scrollToSection("aloqa")} size="lg">
                Biz bilan bog'laning
              </Button>
              <Button
                onClick={() => scrollToSection("xizmatlar")}
                variant="outline"
                size="lg"
              >
                Xizmatlarni ko'rish
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

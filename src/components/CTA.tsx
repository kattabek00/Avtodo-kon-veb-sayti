import { Button } from "@/components/ui/button";

const CTA = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="py-20 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center justify-between">
          <div className="w-full lg:w-2/3 mb-8 lg:mb-0">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              Biznesingizni rivojlantirish vaqti keldi
            </h2>
            <p className="text-primary/90 max-w-xl">
              Biz bilan bog'laning va biznesingizni yangi bosqichga olib chiqish
              uchun professional marketing xizmatlarimizdan foydalaning.
            </p>
          </div>
          <div className="w-full lg:w-1/3 flex justify-center lg:justify-end">
            <Button
              onClick={() => scrollToSection("aloqa")}
              variant="default"
              size="lg"
              className="bg-primary text-foreground hover:bg-primary/90"
            >
              Bepul konsultatsiya olish
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;

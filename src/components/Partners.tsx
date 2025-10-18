import { Button } from "@/components/ui/button";

const Partners = () => {
  const partners = [
    { name: "UzBank", icon: "ri-bank-fill" },
    { name: "UzMall", icon: "ri-shopping-bag-fill" },
    { name: "TechnoSoft", icon: "ri-building-4-fill" },
    { name: "Grand Hotel", icon: "ri-hotel-fill" },
    { name: "UzAuto", icon: "ri-car-fill" },
    { name: "Food Express", icon: "ri-restaurant-fill" },
    { name: "EduCenter", icon: "ri-book-fill" },
    { name: "UzbekTour", icon: "ri-flight-takeoff-fill" },
    { name: "FashionUz", icon: "ri-shirt-fill" },
    { name: "MedService", icon: "ri-hospital-fill" },
  ];

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Bizning hamkorlarimiz
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Biz bilan hamkorlik qilayotgan kompaniyalar
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 mb-12">
          {partners.map((partner, index) => (
            <div
              key={index}
              className="bg-card p-6 rounded-lg shadow-sm hover:shadow-md transition-all flex flex-col items-center justify-center group border border-border"
            >
              <div className="w-16 h-16 flex items-center justify-center mb-4">
                <i
                  className={`${partner.icon} ri-3x text-secondary group-hover:text-accent transition-colors`}
                ></i>
              </div>
              <h4 className="font-semibold text-center">{partner.name}</h4>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Button onClick={() => scrollToSection("aloqa")} size="lg">
            Hamkor bo'ling
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Partners;

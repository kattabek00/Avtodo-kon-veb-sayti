const Services = () => {
  const services = [
    {
      icon: "ri-line-chart-line",
      title: "Raqamli marketing",
      description:
        "Ijtimoiy tarmoqlar, SEO, kontekst reklama va boshqa raqamli kanallar orqali biznesingizni rivojlantirish.",
    },
    {
      icon: "ri-layout-4-line",
      title: "Veb-dizayn va ishlab chiqish",
      description:
        "Zamonaviy va foydalanuvchilarga qulay veb-saytlar yaratish, mavjud saytlarni optimizatsiya qilish.",
    },
    {
      icon: "ri-megaphone-line",
      title: "Brend strategiyasi",
      description:
        "Brendingizni yaratish, rivojlantirish va bozorda o'ziga xos o'rin egallashiga yordam berish.",
    },
    {
      icon: "ri-camera-line",
      title: "Kontent yaratish",
      description:
        "Sifatli va jalb qiluvchi kontent yaratish - matnlar, foto va video materiallar, infografika.",
    },
    {
      icon: "ri-mail-send-line",
      title: "Email marketing",
      description:
        "Samarali email kampaniyalarini ishlab chiqish va amalga oshirish, mijozlar bazasini rivojlantirish.",
    },
    {
      icon: "ri-bar-chart-grouped-line",
      title: "Analitika va hisobotlar",
      description:
        "Marketing faoliyatingiz natijalarini tahlil qilish, samaradorlikni oshirish bo'yicha tavsiyalar berish.",
    },
  ];

  return (
    <section id="xizmatlar" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Bizning xizmatlarimiz
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Biznesingizni rivojlantirish uchun professional marketing
            xizmatlarimiz
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-card p-8 rounded-lg shadow-md service-card border border-border"
            >
              <div className="w-16 h-16 flex items-center justify-center bg-secondary/20 rounded-full mb-6">
                <i className={`${service.icon} ri-xl text-secondary`}></i>
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-4">
                {service.title}
              </h3>
              <p className="text-muted-foreground mb-6">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;

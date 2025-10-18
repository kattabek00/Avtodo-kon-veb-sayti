const Portfolio = () => {
  const projects = [
    {
      title: "Barno Dilshodovna",
      description: "Ayollar va bolalar stomatologiya markazi",
      image: "https://i.imgur.com/NKHeH8r.jpeg",
      link: "https://www.instagram.com/doctor_barno_dilshodovna?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==",
    },
    {
      title: "Lazizbek Aybekovich",
      description: '"Implant Zone" klinikasi Ortodont stomatolog',
      image: "https://i.imgur.com/h5TWYaE.jpeg",
      link: "https://www.instagram.com/dr__lazizbek?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==",
    },
    {
      title: "Uzdent Stomatologiya klinikasi",
      description: "Uzdent - birgalikda sog'lom tabassum sari",
      image: "https://i.imgur.com/1gCKJ1l.jpeg",
      link: "https://www.instagram.com/uzdent.uz?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==",
    },
    {
      title: "Gulshan Maksudova",
      description:
        "Mazali hayotning sirli ta'mlari! 15+ yillik oshxona tajribasi. FOOD Blogger",
      image: "https://i.imgur.com/Fc0cUbc.jpeg",
      link: "https://www.instagram.com/gulshanskitchen_?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==",
    },
    {
      title: "Shaxzod Ortiqboyev",
      description:
        "• Yangi texnologiyalar bilan implantatsiya • Navigatsion jarroh • @implantguideacademy asoschisi",
      image: "https://i.imgur.com/ljFrWDL.jpeg",
      link: "https://www.instagram.com/dr.shahzod_?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==",
    },
    {
      title: "Muhriddin Bakhriddinov",
      description:
        "STOMATOLOG | IMPLANTOLOG • Premium implantlar va murakkab tish olish operatsiyalari • Breket qoʻyish (ortodontiya) • Sirkon, vinir qoʻyish va davolash",
      image: "https://i.imgur.com/v1TkvOF.jpeg",
      link: "https://www.instagram.com/muhriddin_bakhriddinov?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==",
    },
  ];

  return (
    <section id="portfolio" className="py-20 bg-card/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Bizning ishlarimiz
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Muvaffaqiyatli loyihalarimiz va mijozlarimiz bilan tanishing
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-card rounded-lg overflow-hidden shadow-md group border border-border"
            >
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-primary/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-secondary text-primary px-6 py-2.5 rounded font-medium whitespace-nowrap transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300"
                  >
                    Batafsil ko'rish
                  </a>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  {project.title}
                </h3>
                <p className="text-muted-foreground mb-4">
                  {project.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;

const About = () => {
  const features = [
    { title: "Professional jamoa", subtitle: "Tajribali mutaxassislar" },
    { title: "Individual yondashuv", subtitle: "Har bir mijoz uchun" },
    { title: "Innovatsion yechimlar", subtitle: "Zamonaviy texnologiyalar" },
    { title: "Natijaga yo'naltirilgan", subtitle: "Aniq o'lchanadigan natijalar" },
  ];

  return (
    <section id="biz-haqimizda" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="w-full lg:w-1/2">
            <div className="relative rounded-lg shadow-lg overflow-hidden group aspect-video">
              <iframe
                className="absolute top-0 left-0 w-full h-full"
                src="https://www.youtube.com/embed/PqOXLb0sSDk?enablejsapi=1"
                title="Bizning jamoamiz"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </div>
          <div className="w-full lg:w-1/2">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              Biz haqimizda
            </h2>
            <p className="text-muted-foreground mb-6">
              Branda Marketing Agency 2023 yilda tashkil etilgan bo'lib, o'tgan
              yillar davomida O'zbekistondagi eng ishonchli va professional
              marketing agentliklaridan biriga aylandi.
            </p>
            <p className="text-muted-foreground mb-6">
              Bizning jamoamiz marketing sohasida katta tajribaga ega
              mutaxassislardan iborat. Biz har bir mijoz bilan individual
              yondashuvda ishlaymiz va biznesingiz uchun eng samarali marketing
              strategiyalarini ishlab chiqamiz.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start">
                  <div className="w-10 h-10 flex items-center justify-center bg-secondary/20 rounded-full mr-4 flex-shrink-0">
                    <i className="ri-check-line ri-lg text-secondary"></i>
                  </div>
                  <div>
                    <h4 className="font-semibold text-card-foreground mb-1">
                      {feature.title}
                    </h4>
                    <p className="text-muted-foreground text-sm">
                      {feature.subtitle}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

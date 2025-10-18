const Team = () => {
  const team = [
    {
      name: "Zarina Jaylovova",
      role: "SMM mutaxassisi",
      image: "https://i.imgur.com/Jhz5T2J.jpeg",
      description:
        "1 yillik marketing sohasidagi tajribaga ega. Raqamli marketing strategiyalari bo'yicha ekspert. Farobiy IT Academy markazi bitiruvchisi. TATU 4-kurs talabasi",
    },
    {
      name: "Ra'no Xusniddinova",
      role: "Reels maker",
      image: "https://i.imgur.com/7FQ8nAe.jpeg",
      description:
        "6 yillik marketing sohasidagi tajriba. Kontent marketing bo'yicha ekspert. Farobiy IT Academy bitiruvchisi. TATU 4-kurs talabasi",
    },
    {
      name: "Jahongir Tursunov",
      role: "Kreativ direktor",
      image:
        "https://readdy.ai/api/search-image?query=professional%2520uzbek%2520businessman%252C%252035%2520years%2520old%252C%2520confident%2520creative%2520director%252C%2520modern%2520casual%2520business%2520attire%252C%2520professional%2520corporate%2520portrait%252C%2520neutral%2520background%252C%2520high-quality%2520professional%2520headshot&width=400&height=400&seq=5&orientation=squarish",
      description:
        "10 yillik dizayn va kreativ sohadagi tajriba. UI/UX dizayni va brending bo'yicha ekspert. Parsons School of Design bitiruvchisi.",
    },
  ];

  return (
    <section id="team" className="py-20 bg-card/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Bizning jamoa
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Branda Marketing Agency jamoasining professional mutaxassislari
            bilan tanishing
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {team.map((member, index) => (
            <div
              key={index}
              className="bg-card rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-all group"
            >
              <div className="relative overflow-hidden">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-80 object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-1">{member.name}</h3>
                <p className="text-secondary font-medium mb-3">{member.role}</p>
                <p className="text-muted-foreground mb-4">
                  {member.description}
                </p>
                <div className="flex space-x-3">
                  <a
                    href="#"
                    className="w-8 h-8 flex items-center justify-center bg-secondary/20 rounded-full hover:bg-secondary hover:text-primary transition-all"
                  >
                    <i className="ri-linkedin-fill"></i>
                  </a>
                  <a
                    href="#"
                    className="w-8 h-8 flex items-center justify-center bg-secondary/20 rounded-full hover:bg-secondary hover:text-primary transition-all"
                  >
                    <i className="ri-twitter-fill"></i>
                  </a>
                  <a
                    href="#"
                    className="w-8 h-8 flex items-center justify-center bg-secondary/20 rounded-full hover:bg-secondary hover:text-primary transition-all"
                  >
                    <i className="ri-mail-fill"></i>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;

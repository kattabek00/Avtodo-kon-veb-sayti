const Testimonials = () => {
  const testimonials = [
    {
      name: "Barno Dilshodovna",
      role: "Ayollar va bolalar stomatologiya klinikasi asoschisi",
      image: "https://i.imgur.com/HT5u2nZ.jpeg",
      rating: 5,
      text: "Branda Marketing Agency bilan hamkorlik qilish juda yaxshi tajriba bo'ldi. Ular bizning brend strategiyamizni ishlab chiqishda professional yondashuvni ko'rsatishdi va natijalar kutganimizdan ham yaxshiroq bo'ldi.",
    },
    {
      name: "Uzdent",
      role: "Stomatologiya klinikasi",
      image: "https://i.imgur.com/bQGvqN2.jpeg",
      rating: 5,
      text: "Ijtimoiy tarmoqlardagi marketing kampaniyamiz Branda agentligi yordamida juda muvaffaqiyatli bo'ldi. Bizning mijozlar soni sezilarli darajada oshdi.",
    },
    {
      name: "Lazizbek Aybekovich",
      role: "Ortodont stomatolog",
      image: "https://i.imgur.com/uih1Gml.jpeg",
      rating: 4.5,
      text: "Veb-saytimizni qayta ishlab chiqish va SEO optimizatsiyasi bo'yicha Branda bilan hamkorlik qildik. Natijada organik trafik 200% ga oshdi va konversiya darajasi sezilarli darajada yaxshilandi.",
    },
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Mijozlar fikrlari
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Bizning mijozlarimiz biz haqimizda nima deyishadi
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-card p-8 rounded-lg shadow-md border border-border hover:shadow-lg transition-shadow"
            >
              <div className="flex items-center mb-6">
                <div className="text-secondary">
                  {[...Array(Math.floor(testimonial.rating))].map((_, i) => (
                    <i key={i} className="ri-star-fill ri-lg"></i>
                  ))}
                  {testimonial.rating % 1 !== 0 && (
                    <i className="ri-star-half-fill ri-lg"></i>
                  )}
                </div>
              </div>
              <p className="text-muted-foreground mb-6 italic">
                "{testimonial.text}"
              </p>
              <div className="flex items-center">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover mr-4"
                />
                <div>
                  <h4 className="font-semibold text-card-foreground">
                    {testimonial.name}
                  </h4>
                  <p className="text-muted-foreground text-sm">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

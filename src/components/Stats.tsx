const Stats = () => {
  const stats = [
    { value: "10+", label: "Muvaffaqiyatli loyihalar" },
    { value: "95%", label: "Mijozlar mamnuniyati" },
    { value: "4+", label: "Yillik tajriba" },
    { value: "8+", label: "Professional xodimlar" },
  ];

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-card p-8 rounded shadow-lg text-center hover:shadow-xl transition-shadow border border-border"
            >
              <h3 className="text-4xl font-bold text-secondary mb-2">
                {stat.value}
              </h3>
              <p className="text-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;

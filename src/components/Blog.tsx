import { Button } from "@/components/ui/button";

const Blog = () => {
  const posts = [
    {
      title: "2025 yilda raqamli marketing: asosiy trendlar",
      description:
        "2025 yilda raqamli marketing sohasida qanday o'zgarishlar kutilmoqda? Qaysi trendlarga e'tibor qaratish kerak?",
      date: "10 Mart, 2025",
      author: "Aziz Axtamov",
      videoId: "PqOXLb0sSDk",
    },
    {
      title: "Ijtimoiy tarmoqlar uchun samarali kontent yaratish",
      description:
        "Ijtimoiy tarmoqlarda auditoriyangizni jalb qiladigan va brend obro'sini oshiradigan kontent yaratish bo'yicha maslahatlar.",
      date: "5 Aprel, 2025",
      author: "Sadriddin Abdurahimov",
      videoId: "PqOXLb0sSDk",
    },
    {
      title: "SEO optimizatsiyasi: asosiy strategiyalar",
      description:
        "Veb-saytingizni qidiruv tizimlarida yuqori o'rinlarga chiqarish uchun samarali SEO strategiyalari va usullari.",
      date: "28 Mart, 2025",
      author: "Kordinatoff",
      videoId: "PqOXLb0sSDk",
    },
  ];

  return (
    <section id="blog" className="py-20 bg-card/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Blog
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Marketing sohasidagi so'nggi yangiliklar va foydali ma'lumotlar
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post, index) => (
            <div key={index} className="bg-card rounded-lg overflow-hidden shadow-md">
              <div className="relative w-full h-56">
                <iframe
                  className="w-full h-full object-cover"
                  src={`https://www.youtube.com/embed/${post.videoId}`}
                  title={post.title}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
              <div className="p-6">
                <div className="flex items-center text-muted-foreground text-sm mb-3">
                  <span className="flex items-center mr-4">
                    <i className="ri-calendar-line ri-sm mr-1"></i>
                    {post.date}
                  </span>
                  <span className="flex items-center">
                    <i className="ri-user-line ri-sm mr-1"></i>
                    {post.author}
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  {post.title}
                </h3>
                <p className="text-muted-foreground mb-4">{post.description}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-12">
          <a
            href="https://youtu.be/iDucQliRjAo"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button variant="outline">Ko'proq qo'llanmalarni ko'rish</Button>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Blog;

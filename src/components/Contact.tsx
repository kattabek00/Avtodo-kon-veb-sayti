import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const text = `
📩 *Yangi murojaat!*

👤 *Ism:* ${formData.name}
📧 *Email:* ${formData.email}
📱 *Telefon:* ${formData.phone}
💼 *Xizmat:* ${formData.service}
📝 *Xabar:* ${formData.message}
    `;

    const token = "7759226554:AAH9nC6ZdreBe9vVQNo1p20VcrW5tWuaw0c";
    const chatId = "5326188803";
    const url = `https://api.telegram.org/bot${token}/sendMessage`;

    try {
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          chat_id: chatId,
          text: text,
          parse_mode: "Markdown",
        }),
      });

      const data = await response.json();

      if (data.ok) {
        toast({
          title: "Muvaffaqiyat!",
          description: "Xabaringiz muvaffaqiyatli yuborildi!",
        });
        setFormData({
          name: "",
          email: "",
          phone: "",
          service: "",
          message: "",
        });
      } else {
        throw new Error("Failed to send message");
      }
    } catch (error) {
      toast({
        title: "Xatolik",
        description: "Xabar yuborishda xatolik yuz berdi. Qayta urinib ko'ring.",
        variant: "destructive",
      });
    }
  };

  return (
    <section id="aloqa" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Biz bilan bog'laning
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Savollaringiz bormi? Biz bilan bog'laning va biz sizga yordam beramiz
          </p>
        </div>
        <div className="flex flex-col lg:flex-row gap-12">
          <div className="w-full lg:w-1/2">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="name">Ismingiz</Label>
                  <Input
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    placeholder="Ismingizni kiriting"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    placeholder="Email manzilingizni kiriting"
                    required
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="phone">Telefon raqamingiz</Label>
                <Input
                  type="tel"
                  id="phone"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  placeholder="Telefon raqamingizni kiriting"
                  required
                />
              </div>
              <div>
                <Label htmlFor="service">Qiziqtirgan xizmat</Label>
                <Select
                  value={formData.service}
                  onValueChange={(value) =>
                    setFormData({ ...formData, service: value })
                  }
                  required
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Xizmat turini tanlang" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="digital">Raqamli marketing</SelectItem>
                    <SelectItem value="web">
                      Veb-dizayn va ishlab chiqish
                    </SelectItem>
                    <SelectItem value="brand">Brend strategiyasi</SelectItem>
                    <SelectItem value="content">Kontent yaratish</SelectItem>
                    <SelectItem value="email">Email marketing</SelectItem>
                    <SelectItem value="analytics">
                      Analitika va hisobotlar
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="message">Xabaringiz</Label>
                <Textarea
                  id="message"
                  rows={5}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  placeholder="Xabaringizni kiriting"
                  required
                />
              </div>
              <Button type="submit" className="w-full" size="lg">
                Yuborish
              </Button>
            </form>
          </div>
          <div className="w-full lg:w-1/2">
            <div className="bg-card p-8 rounded-lg h-full border border-border">
              <h3 className="text-2xl font-semibold text-foreground mb-6">
                Aloqa ma'lumotlari
              </h3>
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="w-12 h-12 flex items-center justify-center bg-secondary/20 rounded-full mr-4 flex-shrink-0">
                    <i className="ri-map-pin-line ri-lg text-secondary"></i>
                  </div>
                  <div>
                    <h4 className="font-semibold text-card-foreground mb-1">
                      Manzil
                    </h4>
                    <p className="text-muted-foreground">
                      Toshkent shahri, Yunusobod tumani, Amir Temur ko'chasi
                      102-uy
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-12 h-12 flex items-center justify-center bg-secondary/20 rounded-full mr-4 flex-shrink-0">
                    <i className="ri-phone-line ri-lg text-secondary"></i>
                  </div>
                  <div>
                    <h4 className="font-semibold text-card-foreground mb-1">
                      Telefon
                    </h4>
                    <p className="text-muted-foreground">+998 93 204 48 01</p>
                    <p className="text-muted-foreground">+998 94 894 14 42</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-12 h-12 flex items-center justify-center bg-secondary/20 rounded-full mr-4 flex-shrink-0">
                    <i className="ri-mail-line ri-lg text-secondary"></i>
                  </div>
                  <div>
                    <h4 className="font-semibold text-card-foreground mb-1">
                      Email
                    </h4>
                    <p className="text-muted-foreground">
                      info@brandaagency.uz
                    </p>
                    <p className="text-muted-foreground">
                      support@brandaagency.uz
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-12 h-12 flex items-center justify-center bg-secondary/20 rounded-full mr-4 flex-shrink-0">
                    <i className="ri-time-line ri-lg text-secondary"></i>
                  </div>
                  <div>
                    <h4 className="font-semibold text-card-foreground mb-1">
                      Ish vaqti
                    </h4>
                    <p className="text-muted-foreground">
                      Dushanba - Juma: 9:00 - 18:00
                    </p>
                    <p className="text-muted-foreground">Shanba: 10:00 - 15:00</p>
                  </div>
                </div>
              </div>
              <div className="mt-8">
                <h4 className="font-semibold text-card-foreground mb-4">
                  Ijtimoiy tarmoqlar
                </h4>
                <div className="flex space-x-4">
                  <a
                    href="https://www.facebook.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 flex items-center justify-center bg-secondary/20 rounded-full text-secondary hover:bg-secondary hover:text-primary transition-colors"
                  >
                    <i className="ri-facebook-fill ri-lg"></i>
                  </a>
                  <a
                    href="https://www.instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 flex items-center justify-center bg-secondary/20 rounded-full text-secondary hover:bg-secondary hover:text-primary transition-colors"
                  >
                    <i className="ri-instagram-fill ri-lg"></i>
                  </a>
                  <a
                    href="https://t.me/brandamarketing"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 flex items-center justify-center bg-secondary/20 rounded-full text-secondary hover:bg-secondary hover:text-primary transition-colors"
                  >
                    <i className="ri-telegram-fill ri-lg"></i>
                  </a>
                  <a
                    href="https://twitter.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 flex items-center justify-center bg-secondary/20 rounded-full text-secondary hover:bg-secondary hover:text-primary transition-colors"
                  >
                    <i className="ri-twitter-x-line ri-lg"></i>
                  </a>
                  <a
                    href="mailto:info@brandaagency.uz"
                    className="w-10 h-10 flex items-center justify-center bg-secondary/20 rounded-full text-secondary hover:bg-secondary hover:text-primary transition-colors"
                  >
                    <i className="ri-mail-line ri-lg"></i>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

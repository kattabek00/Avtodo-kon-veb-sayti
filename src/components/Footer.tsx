const Footer = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div>
            <button
              onClick={scrollToTop}
              className="text-4xl font-bold text-white mb-6 inline-block hover:opacity-80 transition-opacity"
            >
              Branda
            </button>
            <p className="text-gray-400 mb-6">
              Professional marketing xizmatlari orqali biznesingizni yangi
              bosqichga olib chiqamiz. 2023 yildan beri O'zbekiston bozorida
              faoliyat yuritib kelmoqdamiz.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://www.facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center bg-white/10 rounded-full text-white hover:bg-secondary hover:text-primary transition-colors"
              >
                <i className="ri-facebook-fill ri-lg"></i>
              </a>
              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center bg-white/10 rounded-full text-white hover:bg-secondary hover:text-primary transition-colors"
              >
                <i className="ri-instagram-fill ri-lg"></i>
              </a>
              <a
                href="https://t.me/brandamarketing"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center bg-white/10 rounded-full text-white hover:bg-secondary hover:text-primary transition-colors"
              >
                <i className="ri-telegram-fill ri-lg"></i>
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center bg-white/10 rounded-full text-white hover:bg-secondary hover:text-primary transition-colors"
              >
                <i className="ri-twitter-x-line ri-lg"></i>
              </a>
              <a
                href="mailto:info@brandaagency.uz"
                className="w-10 h-10 flex items-center justify-center bg-white/10 rounded-full text-white hover:bg-secondary hover:text-primary transition-colors"
              >
                <i className="ri-mail-line ri-lg"></i>
              </a>
            </div>
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-6">Tez havolalar</h3>
            <ul className="space-y-3">
              <li>
                <button
                  onClick={() => scrollToSection("bosh-sahifa")}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Bosh sahifa
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("biz-haqimizda")}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Biz haqimizda
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("xizmatlar")}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Xizmatlar
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("portfolio")}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Portfolio
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("blog")}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Blog
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("aloqa")}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Aloqa
                </button>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-6">Xizmatlar</h3>
            <ul className="space-y-3">
              <li>
                <button
                  onClick={() => scrollToSection("xizmatlar")}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Raqamli marketing
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("xizmatlar")}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Veb-dizayn va ishlab chiqish
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("xizmatlar")}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Brend strategiyasi
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("xizmatlar")}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Kontent yaratish
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("xizmatlar")}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Email marketing
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("xizmatlar")}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Analitika va hisobotlar
                </button>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-6">Aloqa</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <i className="ri-map-pin-line ri-lg mr-3 mt-1 text-secondary"></i>
                <span className="text-gray-400">
                  Toshkent shahri, Yunusobod tumani, Amir Temur ko'chasi 102-uy
                </span>
              </li>
              <li className="flex items-center">
                <i className="ri-phone-line ri-lg mr-3 text-secondary"></i>
                <span className="text-gray-400">+998 93 204 48 01</span>
              </li>
              <li className="flex items-center">
                <i className="ri-mail-line ri-lg mr-3 text-secondary"></i>
                <span className="text-gray-400">info@brandaagency.uz</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 mb-4 md:mb-0">
              © 2025 Branda Marketing Agency. Barcha huquqlar himoyalangan.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors"
              >
                Maxfiylik siyosati
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors"
              >
                Foydalanish shartlari
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

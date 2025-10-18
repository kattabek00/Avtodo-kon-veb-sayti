import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Services from "@/components/Services";
import About from "@/components/About";
import Team from "@/components/Team";
import Partners from "@/components/Partners";
import Portfolio from "@/components/Portfolio";
import Testimonials from "@/components/Testimonials";
import Blog from "@/components/Blog";
import CTA from "@/components/CTA";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <Stats />
      <Services />
      <About />
      <Team />
      <Partners />
      <Portfolio />
      <Testimonials />
      <Blog />
      <CTA />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;

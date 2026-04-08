import heroImg from "@/assets/gym-hero.jpg";
import logo from "@/assets/logo.png";
import { Instagram, MapPin } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <img
        src={heroImg}
        alt="Magno Gym interior"
        className="absolute inset-0 w-full h-full object-cover"
        width={1920}
        height={1080}
      />
      <div className="absolute inset-0 gradient-overlay" />

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-wider text-foreground mb-4 fade-in">
          MAGNO<span className="text-primary text-glow"> GYM</span>
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground font-body mb-8 tracking-widest uppercase">
          Cumple sus sueños quien resiste 💪
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href="https://www.instagram.com/magnogymrosario"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 font-heading text-lg uppercase tracking-wider hover:brightness-110 transition-all rounded-sm font-bold"
          >
            <Instagram size={22} />
            Seguinos en Instagram
          </a>
          <a
            href="#contacto"
            className="inline-flex items-center gap-2 border border-accent text-foreground px-8 py-4 font-heading text-lg uppercase tracking-wider hover:border-primary hover:text-primary transition-all rounded-sm"
          >
            <MapPin size={22} />
            Contactanos
          </a>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-accent/50 rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-primary rounded-full" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

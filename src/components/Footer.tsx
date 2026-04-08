import logo from "@/assets/logo.png";
import { Instagram, MapPin } from "lucide-react";

const Footer = () => (
  <footer className="bg-card border-t border-border py-12 px-4">
    <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
      <div className="flex items-center gap-2">
        <img src={logo} alt="Magno Gym" className="w-8 h-8 object-contain" />
        <span className="font-heading text-2xl font-bold tracking-wider">
          MAGNO<span className="text-primary"> GYM</span>
        </span>
      </div>
      <div className="flex items-center gap-2 text-muted-foreground text-sm">
        <MapPin size={16} className="text-primary" />
        Gschwind 1335, Rosario
      </div>
      <a
        href="https://www.instagram.com/magnogymrosario"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
      >
        <Instagram size={20} />
        @magnogymrosario
      </a>
    </div>
    <p className="text-center text-muted-foreground/50 text-xs mt-8">
      © {new Date().getFullYear()} Magno Gym. Todos los derechos reservados.
    </p>
  </footer>
);

export default Footer;

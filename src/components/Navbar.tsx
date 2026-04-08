import logo from "@/assets/logo.png";
import { Instagram, Menu, X } from "lucide-react";
import { useState } from "react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
      <div className="max-w-6xl mx-auto px-4 flex items-center justify-between h-16">
        <a href="#" className="flex items-center gap-2">
          <img src={logo} alt="Magno Gym" className="w-10 h-10 object-contain" />
          <span className="font-heading text-xl font-bold tracking-wider">
            MAGNO<span className="text-primary"> GYM</span>
          </span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          <a href="#espacio" className="font-heading text-sm uppercase tracking-wider text-muted-foreground hover:text-primary transition-colors">
            Espacio
          </a>
          <a href="#precios" className="font-heading text-sm uppercase tracking-wider text-muted-foreground hover:text-primary transition-colors">
            Precios
          </a>
          <a href="#galeria" className="font-heading text-sm uppercase tracking-wider text-muted-foreground hover:text-primary transition-colors">
            Fotos
          </a>
          <a href="#contacto" className="font-heading text-sm uppercase tracking-wider text-muted-foreground hover:text-primary transition-colors">
            Contacto
          </a>
          <a
            href="https://www.instagram.com/magnogymrosario"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:brightness-125 transition-all"
          >
            <Instagram size={22} />
          </a>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-foreground"
          aria-label="Menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-background border-b border-border px-4 pb-4 space-y-3">
          <a href="#espacio" onClick={() => setOpen(false)} className="block font-heading uppercase tracking-wider text-muted-foreground hover:text-primary transition-colors">
            Espacio
          </a>
          <a href="#precios" onClick={() => setOpen(false)} className="block font-heading uppercase tracking-wider text-muted-foreground hover:text-primary transition-colors">
            Precios
          </a>
          <a href="#galeria" onClick={() => setOpen(false)} className="block font-heading uppercase tracking-wider text-muted-foreground hover:text-primary transition-colors">
            Fotos
          </a>
          <a href="#contacto" onClick={() => setOpen(false)} className="block font-heading uppercase tracking-wider text-muted-foreground hover:text-primary transition-colors">
            Contacto
          </a>
          <a
            href="https://www.instagram.com/magnogymrosario"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-primary"
          >
            <Instagram size={20} /> @magnogymrosario
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

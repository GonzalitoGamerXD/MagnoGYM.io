import { Instagram } from "lucide-react";
import igImg from "@/assets/gym-instagram.jpg";

const InstagramSection = () => {
  return (
    <section className="py-24 px-4 bg-card border-y border-border">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <Instagram className="mx-auto text-primary mb-6" size={48} />
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Seguinos en <span className="text-primary">Instagram</span>
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Enterate de las novedades, rutinas, tips y todo lo que pasa en Magno Gym.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="rounded-lg overflow-hidden border border-border aspect-[3/4] max-h-[500px]">
            <img
              src={igImg}
              alt="Magno Gym en Instagram"
              className="w-full h-full object-cover object-top"
              loading="lazy"
            />
          </div>
          <div className="flex flex-col items-center md:items-start gap-6">
            <p className="text-2xl md:text-3xl font-heading font-bold">
              "Cumple sus sueños quien resiste" 💪
            </p>
            <p className="text-muted-foreground">
              Sumate a la comunidad de Magno Gym. Compartimos entrenamientos, logros y la mejor energía de Rosario.
            </p>
            <a
              href="https://www.instagram.com/magnogymrosario"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-primary text-primary-foreground px-10 py-5 font-heading text-xl uppercase tracking-wider hover:brightness-110 transition-all rounded-sm font-bold"
            >
              <Instagram size={24} />
              @magnogymrosario
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InstagramSection;

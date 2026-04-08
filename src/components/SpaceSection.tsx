import spaceImg from "@/assets/gym-space.jpg";
import { Dumbbell, Users, Clock, Zap } from "lucide-react";

const features = [
  { icon: Dumbbell, title: "Equipamiento completo", desc: "Máquinas y peso libre para todos los niveles" },
  { icon: Users, title: "Staff profesional", desc: "Entrenadores que te acompañan en cada paso" },
  { icon: Clock, title: "Amplio horario", desc: "Entrenamos cuando vos puedas" },
  { icon: Zap, title: "Energía pura", desc: "Ambiente motivador para dar tu mejor versión" },
];

const SpaceSection = () => {
  return (
    <section className="py-24 px-4" id="espacio">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-6xl font-bold text-center mb-4 fade-in">
          Nuestro <span className="text-primary">Espacio</span>
        </h2>
        <p className="text-muted-foreground text-center mb-16 max-w-2xl mx-auto">
          Un lugar pensado para que entrenes cómodo, seguro y con todo lo que necesitás.
        </p>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div className="rounded-lg overflow-hidden border border-border aspect-[3/4] md:aspect-auto">
            <img
              src={spaceImg}
              alt="Interior de Magno Gym con equipamiento y staff"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {features.map((f) => (
              <div
                key={f.title}
                className="bg-card border border-border rounded-lg p-6 hover:border-primary/50 transition-colors"
              >
                <f.icon className="text-primary mb-3" size={28} />
                <h3 className="text-lg font-bold mb-1">{f.title}</h3>
                <p className="text-muted-foreground text-sm">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SpaceSection;

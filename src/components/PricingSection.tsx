import { Check } from "lucide-react";

const PricingSection = () => {
  return (
    <section className="py-24 px-4" id="precios">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-6xl font-bold mb-4">
          Una única cuota <span className="text-primary">mensual</span>
        </h2>
        <p className="text-muted-foreground mb-16">
          La cuota se actualiza mes a mes, con una propuesta dinámica pensada para la comunidad de Magno Gym.
        </p>

        <div className="bg-card border border-border rounded-3xl p-10 shadow-lg">
          <p className="text-sm uppercase tracking-widest text-muted-foreground mb-6">
            Plan mensual
          </p>
          <h3 className="text-3xl md:text-4xl font-bold mb-4">Un solo plan, toda la experiencia</h3>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-10">
            Acceso al gym, apoyo del staff y un ambiente motivador que evoluciona cada mes.
          </p>
          <ul className="grid gap-4 text-left md:grid-cols-2 mb-10">
            {[
              "Espacio moderno y bien equipado",
              "Comunidad que se apoya y crece junta",
              "Entrenamientos flexibles para tu ritmo",
              "Novedades y actividades cada mes",
            ].map((feature, index) => (
              <li key={index} className="flex items-start gap-3">
                <Check className="text-primary mt-1" size={18} />
                <span className="text-sm text-foreground">{feature}</span>
              </li>
            ))}
          </ul>
          <a
            href="#contacto"
            className="inline-flex items-center justify-center aling-center rounded-full bg-primary px-10 py-4 text-lg font-bold uppercase tracking-widest text-primary-foreground hover:brightness-110 transition-all"
          >
            Anotarme ya!
          </a>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
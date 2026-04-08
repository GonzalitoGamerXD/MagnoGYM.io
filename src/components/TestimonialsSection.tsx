import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Gonzalo Villafañez",
    text: "El mejor gym de Rosario. El staff es increíble y el ambiente motiva a dar lo mejor cada día.",
    rating: 5,
  },
  {
    name: "Carlos Rodríguez",
    text: "Equipamiento de primera calidad y horarios flexibles. Perfecto para mi rutina.",
    rating: 5,
  },
  {
    name: "Ana López",
    text: "Desde que entreno aquí, mi energía cambió completamente. ¡Gracias Magno Gym!",
    rating: 5,
  },
];

const TestimonialsSection = () => {
  return (
    <section className="py-24 px-4 bg-card border-y border-border">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-6xl font-bold text-center mb-4">
          Lo que dicen nuestros <span className="text-primary">Socios</span>
        </h2>
        <p className="text-muted-foreground text-center mb-16 max-w-2xl mx-auto">
          La satisfacción de nuestros miembros es nuestro mayor logro.
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-background border border-border rounded-lg p-6 hover:border-primary/50 transition-colors"
            >
              <Quote className="text-primary mb-4" size={32} />
              <p className="text-muted-foreground mb-4 italic">"{testimonial.text}"</p>
              <div className="flex items-center justify-between">
                <span className="font-heading font-bold">{testimonial.name}</span>
                <div className="flex">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="text-primary fill-current" size={16} />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;